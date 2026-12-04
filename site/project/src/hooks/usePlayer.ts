import { useCallback, useEffect, useRef, useState } from 'react';
import type { Track } from '@/data/tracks';
import { lerDuracao } from '@/lib/utils';

export type TimerMinutos = 0 | 5 | 10 | 15;

/** Vozes conhecidas em pt-BR que soam femininas e naturais, em ordem de preferência. */
const NOMES_FEMININOS = [
  'luciana', 'francisca', 'maria', 'joana', 'mônica', 'monica', 'fernanda',
  'camila', 'helena', 'alice', 'beatriz', 'vitória', 'vitoria', 'google português',
  'google brasil', 'female', 'feminina',
];
const NOMES_MASCULINOS = ['ricardo', 'felipe', 'daniel', 'antonio', 'male', 'masculina'];

function escolherVoz(vozes: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const ptBr = vozes.filter((v) => v.lang.toLowerCase() === 'pt-br');
  const pt = vozes.filter((v) => v.lang.toLowerCase().startsWith('pt'));
  const pool = ptBr.length > 0 ? ptBr : pt;
  const ehFeminina = (v: SpeechSynthesisVoice) => {
    const nome = v.name.toLowerCase();
    return NOMES_FEMININOS.some((n) => nome.includes(n)) && !NOMES_MASCULINOS.some((n) => nome.includes(n));
  };
  const naoMasculina = (v: SpeechSynthesisVoice) => {
    const nome = v.name.toLowerCase();
    return !NOMES_MASCULINOS.some((n) => nome.includes(n));
  };
  return pool.find(ehFeminina) ?? pool.find(naoMasculina) ?? pool[0];
}

/**
 * Motor de reprodução: toca o MP3 da faixa quando `track.mp3` está preenchido;
 * caso contrário, usa a síntese de voz do navegador (pt-BR) como fallback.
 */
export function usePlayer(track: Track, aoTerminar: () => void) {
  const [tocando, setTocando] = useState(false);
  const [tempoAtual, setTempoAtual] = useState(0);
  const [duracaoTotal, setDuracaoTotal] = useState(0);
  const [timerMin, setTimerMin] = useState<TimerMinutos>(0);
  const [tempoRestanteTimer, setTempoRestanteTimer] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressoIntervalRef = useRef<number | null>(null);
  const timerIntervalRef = useRef<number | null>(null);
  const timerFimRef = useRef<number | null>(null);
  const duracaoTotalRef = useRef(0);
  const ativoRef = useRef(false);
  const aoTerminarRef = useRef(aoTerminar);
  aoTerminarRef.current = aoTerminar;

  const usaAudio = track.mp3.trim().length > 0;
  duracaoTotalRef.current = duracaoTotal;

  const pararVoz = useCallback(() => {
    window.speechSynthesis.cancel();
  }, []);

  const parar = useCallback(() => {
    setTocando(false);
    ativoRef.current = false;
    if (audioRef.current) {
      audioRef.current.pause();
    }
    pararVoz();
  }, [pararVoz]);

  const falar = useCallback(() => {
    const synth = window.speechSynthesis;
    if (!synth) {
      aoTerminarRef.current();
      return;
    }
    ativoRef.current = true;
    synth.cancel();
    const frases = track.texto.flatMap((p) => dividirEmFrases(p));
    let indice = 0;

    const falarProxima = () => {
      if (indice >= frases.length) {
        ativoRef.current = false;
        setTocando(false);
        setTempoAtual(duracaoTotalRef.current);
        aoTerminarRef.current();
        return;
      }
      const frase = frases[indice];
      indice += 1;
      const enunciado = new SpeechSynthesisUtterance(frase);
      enunciado.lang = 'pt-BR';
      // Ritmo calmo e tom levemente mais agudo para soar natural e feminina.
      enunciado.rate = 0.82;
      enunciado.pitch = 1.08;
      const voz = escolherVoz(synth.getVoices());
      if (voz) {
        enunciado.voice = voz;
        enunciado.lang = voz.lang;
      }
      enunciado.onend = () => {
        if (!ativoRef.current) return;
        if (synth.speaking || synth.pending) return;
        falarProxima();
      };
      enunciado.onerror = () => {
        if (!ativoRef.current) return;
        falarProxima();
      };
      synth.speak(enunciado);
    };

    if (synth.getVoices().length === 0) {
      synth.addEventListener(
        'voiceschanged',
        () => falarProxima(),
        { once: true }
      );
      // Alguns navegadores nunca disparam o evento; garante o início.
      setTimeout(() => {
        if (!synth.speaking && !synth.pending && indice === 0) falarProxima();
      }, 400);
    } else {
      falarProxima();
    }
  }, [track.texto]);

  // Duração estimada exibida no player quando não há MP3 (~15 caracteres/segundo a rate 0.82)
  useEffect(() => {
    if (!usaAudio) {
      const caracteres = track.texto.join(' ').length;
      setDuracaoTotal(Math.round(caracteres / 15));
      setTempoAtual(0);
    }
  }, [usaAudio, track.texto]);

  // A Web Speech API não fornece tempo decorrido; este contador mantém a barra sincronizada.
  useEffect(() => {
    if (progressoIntervalRef.current) {
      window.clearInterval(progressoIntervalRef.current);
      progressoIntervalRef.current = null;
    }
    if (!tocando || usaAudio) return;

    progressoIntervalRef.current = window.setInterval(() => {
      setTempoAtual((atual) => Math.min(atual + 1, duracaoTotal));
    }, 1000);

    return () => {
      if (progressoIntervalRef.current) {
        window.clearInterval(progressoIntervalRef.current);
        progressoIntervalRef.current = null;
      }
    };
  }, [tocando, usaAudio, duracaoTotal]);

  // Contagem regressiva do timer de desligamento
  useEffect(() => {
    if (timerIntervalRef.current) {
      window.clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    if (timerMin === 0 || !tocando) {
      if (timerMin === 0) {
        timerFimRef.current = null;
        setTempoRestanteTimer(0);
      }
      return;
    }
    if (timerFimRef.current === null) {
      timerFimRef.current = Date.now() + timerMin * 60_000;
    }
    setTempoRestanteTimer(Math.max(0, Math.round((timerFimRef.current - Date.now()) / 1000)));
    timerIntervalRef.current = window.setInterval(() => {
      const restante = Math.max(0, Math.round(((timerFimRef.current ?? 0) - Date.now()) / 1000));
      setTempoRestanteTimer(restante);
      if (restante <= 0) {
        timerFimRef.current = null;
        setTimerMin(0);
        parar();
      }
    }, 1000);
    return () => {
      if (timerIntervalRef.current) {
        window.clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    };
  }, [timerMin, tocando, parar]);

  const definirTimer = useCallback((min: TimerMinutos) => {
    setTimerMin((atual) => {
      if (atual === min) {
        timerFimRef.current = null;
        return 0;
      }
      timerFimRef.current = min === 0 ? null : Date.now() + min * 60_000;
      return min;
    });
  }, []);

  const alternar = useCallback(() => {
    if (tocando) {
      parar();
      return;
    }
    setTocando(true);
    if (usaAudio) {
      const audio = audioRef.current;
      if (audio) {
        audio.play().catch(() => setTocando(false));
      }
    } else {
      setTempoAtual(0);
      falar();
    }
  }, [tocando, parar, usaAudio, falar]);

  const buscar = useCallback(
    (segundos: number) => {
      if (usaAudio && audioRef.current) {
        audioRef.current.currentTime = segundos;
        setTempoAtual(segundos);
      }
    },
    [usaAudio]
  );

  // Elemento de áudio quando existe MP3
  useEffect(() => {
    if (!usaAudio) return;
    const audio = new Audio();
    audio.preload = 'metadata';
    audioRef.current = audio;
    const aoTempo = () => setTempoAtual(audio.currentTime);
    const aoMeta = () => setDuracaoTotal(lerDuracao(audio) ?? 0);
    const aoFim = () => {
      setTocando(false);
      aoTerminarRef.current();
    };
    audio.addEventListener('timeupdate', aoTempo);
    audio.addEventListener('loadedmetadata', aoMeta);
    audio.addEventListener('durationchange', aoMeta);
    audio.addEventListener('ended', aoFim);
    audio.src = track.mp3;
    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', aoTempo);
      audio.removeEventListener('loadedmetadata', aoMeta);
      audio.removeEventListener('durationchange', aoMeta);
      audio.removeEventListener('ended', aoFim);
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
    };
  }, [usaAudio, track.mp3]);

  // Limpa a voz ao desmontar
  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
      if (progressoIntervalRef.current) {
        window.clearInterval(progressoIntervalRef.current);
      }
      if (timerIntervalRef.current) {
        window.clearInterval(timerIntervalRef.current);
      }
    };
  }, []);

  return {
    tocando,
    tempoAtual,
    duracaoTotal,
    timerMin,
    tempoRestanteTimer,
    usaAudio,
    alternar,
    buscar,
    definirTimer,
  };
}

function dividirEmFrases(paragrafo: string): string[] {
  return paragrafo
    .split(/(?<=[.!?…])\s+/)
    .map((f) => f.trim())
    .filter(Boolean);
}
