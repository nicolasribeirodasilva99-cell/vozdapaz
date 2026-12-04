import { useEffect, useState } from 'react';
import {
  ChevronLeft, Play, Pause, Heart, CheckCircle2, BookOpen, Timer, X, ChevronDown,
} from 'lucide-react';
import type { Track } from '@/data/tracks';
import { usePlayer, type TimerMinutos } from '@/hooks/usePlayer';
import { formatarDuracao, formatarTempo, formatarTimer, CATEGORIAS } from '@/lib/utils';
import type { Progresso } from '@/hooks/useProgresso';

type Props = {
  track: Track;
  progresso: Progresso;
  aoAlternarFavorito: (id: number) => void;
  aoMarcarConcluida: (id: number) => void;
  aoVoltar: () => void;
};

const TIMERS: TimerMinutos[] = [5, 10, 15];

export function Player({
  track,
  progresso,
  aoAlternarFavorito,
  aoMarcarConcluida,
  aoVoltar,
}: Props) {
  const [modoLeitura, setModoLeitura] = useState(false);
  const [mostrarTimer, setMostrarTimer] = useState(false);
  const favorita = progresso.favoritos.includes(track.id);
  const concluida = progresso.concluidas.includes(track.id);

  const {
    tocando, tempoAtual, duracaoTotal, timerMin, tempoRestanteTimer, usaAudio,
    alternar, buscar, definirTimer,
  } = usePlayer(track, () => aoMarcarConcluida(track.id));

  // Reinicia o modo leitura ao trocar de faixa
  useEffect(() => {
    setModoLeitura(false);
  }, [track.id]);

  const progresso_ = duracaoTotal > 0 ? (tempoAtual / duracaoTotal) * 100 : 0;
  const rotuloCategoria = CATEGORIAS.find((c) => c.id === track.categoria)?.rotulo ?? '';

  return (
    <div className="relative flex min-h-dvh flex-col">
      {/* Topo fixo */}
      <header className="fixed inset-x-0 top-0 z-30 border-b border-cream/[0.06] bg-night/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[430px] items-center justify-between px-4 py-3">
          <button
            onClick={aoVoltar}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/10 bg-cream/[0.04] text-cream/70 transition-colors active:scale-95 active:border-gold/30 active:text-gold"
            aria-label="Voltar"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <p className="text-[11px] uppercase tracking-[0.25em] text-cream/40">{rotuloCategoria}</p>
          <button
            onClick={() => aoAlternarFavorito(track.id)}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors active:scale-95 ${
              favorita
                ? 'border-gold/40 bg-gold/10 text-gold'
                : 'border-cream/10 bg-cream/[0.04] text-cream/70 active:border-gold/30 active:text-gold'
            }`}
            aria-label="Favoritar"
          >
            <Heart className={`h-5 w-5 ${favorita ? 'fill-gold' : ''}`} />
          </button>
        </div>
      </header>

      {/* Conteúdo rolável */}
      <main className="flex-1 pb-56 pt-[calc(env(safe-area-inset-top)+84px)]">
        <div className="mx-auto w-full max-w-[430px] px-5">
          <div className="flex flex-col items-center pb-8 pt-2 text-center">
            <div
              className={`relative flex h-40 w-40 items-center justify-center rounded-full border border-gold/20 bg-gradient-to-b from-gold/10 to-transparent transition-shadow duration-1000 ${
                tocando ? 'shadow-[0_0_80px_rgba(212,180,131,0.12)]' : ''
              }`}
            >
              {tocando && (
                <>
                  <span className="absolute inset-0 animate-ping rounded-full border border-gold/10 [animation-duration:3s]" />
                  <span className="absolute inset-4 animate-ping rounded-full border border-gold/[0.07] [animation-duration:4s]" />
                </>
              )}
              <span className="font-display text-6xl font-light text-gold/90">{track.id}</span>
            </div>

            <h1 className="mt-6 font-display text-2xl font-medium leading-snug text-cream">
              {track.titulo}
            </h1>
            <p className="mt-2 px-4 text-sm italic leading-relaxed text-cream/50">
              “{track.versiculo}”
            </p>
            <p className="mt-1 text-xs text-cream/40">{track.referencia}</p>
            {!usaAudio && (
              <p className="mt-3 rounded-full border border-cream/10 px-3 py-1 text-[10px] uppercase tracking-wider text-cream/35">
                Narração pela voz do dispositivo
              </p>
            )}
          </div>

          {/* Modo leitura */}
          <div
            className={`overflow-hidden transition-[max-height,opacity] duration-500 ease-in-out ${
              modoLeitura ? 'max-h-[4000px] opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="rounded-2xl border border-cream/[0.07] bg-cream/[0.03] p-5">
              <h2 className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold/70">
                <BookOpen className="h-3.5 w-3.5" /> Oração completa
              </h2>
              <div className="space-y-4">
                {track.texto.map((par, i) => (
                  <p key={i} className="text-[15px] leading-[1.8] text-cream/75">
                    {par}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={() => setModoLeitura((m) => !m)}
            className="mx-auto mt-4 flex items-center gap-1 text-xs text-cream/40 transition-colors active:text-gold/70"
          >
            <ChevronDown className={`h-4 w-4 transition-transform ${modoLeitura ? 'rotate-180' : ''}`} />
            {modoLeitura ? 'Ocultar oração' : 'Ler a oração completa'}
          </button>
        </div>
      </main>

      {/* Base fixa: progresso + controles */}
      <footer className="fixed inset-x-0 bottom-0 z-30 border-t border-cream/[0.06] bg-night/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
        <div className="mx-auto w-full max-w-[430px] px-5 pb-4 pt-3">
          {/* Barra de progresso */}
          <div className="pb-4">
            <div
              role="slider"
              aria-label="Progresso da oração"
              aria-valuenow={Math.round(progresso_)}
              aria-valuemin={0}
              aria-valuemax={100}
              tabIndex={usaAudio ? 0 : -1}
              onClick={(e) => {
                if (!usaAudio || duracaoTotal <= 0) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
                buscar(pct * duracaoTotal);
              }}
              className={`relative h-1.5 w-full overflow-hidden rounded-full bg-cream/10 ${
                usaAudio ? 'cursor-pointer' : ''
              }`}
            >
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-gold/60 to-gold transition-[width] duration-300"
                style={{ width: `${progresso_}%` }}
              />
            </div>
            <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-cream/40">
              <span>{formatarTempo(tempoAtual)}</span>
              <span>{formatarDuracao(duracaoTotal)}</span>
            </div>
          </div>

          {/* Controles */}
          <div className="flex items-center justify-center gap-8">
            <button
              onClick={() => setModoLeitura((m) => !m)}
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors active:scale-95 ${
                modoLeitura
                  ? 'border-gold/40 bg-gold/10 text-gold'
                  : 'border-cream/10 bg-cream/[0.04] text-cream/60 active:border-gold/30 active:text-gold'
              }`}
              aria-label="Modo leitura"
              title="Modo leitura"
            >
              <BookOpen className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <button
              onClick={alternar}
              className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-gradient-to-b from-gold to-gold-dark text-night shadow-[0_8px_30px_rgba(212,180,131,0.25)] transition-transform active:scale-95"
              aria-label={tocando ? 'Pausar' : 'Reproduzir'}
            >
              {tocando ? (
                <Pause className="h-8 w-8 fill-night" />
              ) : (
                <Play className="ml-1 h-8 w-8 fill-night" />
              )}
            </button>

            <div className="relative">
              <button
                onClick={() => setMostrarTimer((m) => !m)}
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors active:scale-95 ${
                  timerMin !== 0
                    ? 'border-gold/40 bg-gold/10 text-gold'
                    : 'border-cream/10 bg-cream/[0.04] text-cream/60 active:border-gold/30 active:text-gold'
                }`}
                aria-label="Timer de desligamento"
                title="Timer de desligamento"
              >
                <Timer className="h-5 w-5" strokeWidth={1.5} />
              </button>
              {timerMin !== 0 && (
                <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-gold px-1.5 text-[10px] font-semibold tabular-nums text-night">
                  {formatarTimer(tempoRestanteTimer)}
                </span>
              )}

              {mostrarTimer && (
                <div className="absolute bottom-14 right-0 z-20 w-48 rounded-2xl border border-cream/10 bg-night-light/95 p-2 shadow-2xl backdrop-blur">
                  <div className="flex items-center justify-between px-2 py-1.5">
                    <p className="text-[11px] uppercase tracking-wider text-cream/50">Desligar em</p>
                    <button onClick={() => setMostrarTimer(false)} aria-label="Fechar">
                      <X className="h-3.5 w-3.5 text-cream/40" />
                    </button>
                  </div>
                  {[0, ...TIMERS].map((min) => (
                    <button
                      key={min}
                      onClick={() => {
                        definirTimer(min as TimerMinutos);
                        setMostrarTimer(false);
                      }}
                      className={`w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                        timerMin === min
                          ? 'bg-gold/15 text-gold'
                          : 'text-cream/70 active:bg-cream/[0.06]'
                      }`}
                    >
                      {min === 0 ? 'Desativado' : `${min} minutos`}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Ação de concluída */}
          <button
            onClick={() => aoMarcarConcluida(track.id)}
            className={`mx-auto mt-4 flex items-center gap-2 rounded-full border px-5 py-2 text-xs font-medium tracking-wide transition-colors active:scale-[0.98] ${
              concluida
                ? 'border-sage/40 bg-sage/15 text-sage'
                : 'border-cream/15 text-cream/60 active:border-sage/40 active:text-sage'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {concluida ? 'Oração concluída' : 'Marcar como concluída'}
          </button>
        </div>
      </footer>
    </div>
  );
}
