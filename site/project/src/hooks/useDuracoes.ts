import { useEffect, useState } from 'react';
import { TRACKS } from '@/data/tracks';
import { lerDuracao } from '@/lib/utils';

export function useDuracoes() {
  const [duracoes, setDuracoes] = useState<Partial<Record<number, number>>>({});

  useEffect(() => {
    const limpezas = TRACKS.filter((track) => track.mp3.trim()).map((track) => {
      const audio = new Audio();
      audio.preload = 'metadata';
      const aoMeta = () => {
        const duracao = lerDuracao(audio);
        setDuracoes((atuais) => atuais[track.id] === duracao
          ? atuais
          : { ...atuais, [track.id]: duracao });
      };
      audio.addEventListener('loadedmetadata', aoMeta);
      audio.addEventListener('durationchange', aoMeta);
      audio.src = track.mp3;

      return () => {
        audio.removeEventListener('loadedmetadata', aoMeta);
        audio.removeEventListener('durationchange', aoMeta);
        audio.removeAttribute('src');
        audio.load();
      };
    });

    return () => limpezas.forEach((limpar) => limpar());
  }, []);

  return duracoes;
}
