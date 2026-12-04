export type Categoria = 'dormir' | 'ansiedade' | 'dia';

export const CATEGORIAS: { id: Categoria | 'todas'; rotulo: string }[] = [
  { id: 'todas', rotulo: 'Todas' },
  { id: 'dormir', rotulo: 'Dormir em Paz' },
  { id: 'ansiedade', rotulo: 'Crise de Ansiedade' },
  { id: 'dia', rotulo: 'Começar o Dia' },
];

export function getSaudacao(): { titulo: string; subtitulo: string } {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) {
    return { titulo: 'Bom dia', subtitulo: 'Comece o dia em paz com Deus.' };
  }
  if (h >= 12 && h < 18) {
    return { titulo: 'Boa tarde', subtitulo: 'Um momento de calma para o seu dia.' };
  }
  return { titulo: 'Boa noite', subtitulo: 'Entregue suas preocupações e descanse.' };
}

export function formatarTempo(segundos: number): string {
  if (!isFinite(segundos) || segundos < 0) return '0:00';
  const m = Math.floor(segundos / 60);
  const s = Math.floor(segundos % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function lerDuracao(audio: HTMLAudioElement): number | undefined {
  const duracao = audio.duration;
  return audio.readyState >= audio.HAVE_METADATA && Number.isFinite(duracao) && duracao > 0
    ? duracao
    : undefined;
}

export function formatarDuracao(segundos?: number): string {
  return segundos && Number.isFinite(segundos) && segundos > 0 ? formatarTempo(segundos) : '--:--';
}

/** Contagem regressiva do timer em segundos, exibindo os segundos restantes do minuto atual. */
export function formatarTimer(segundos: number): string {
  if (segundos <= 0) return '0:00';
  const m = Math.floor(segundos / 60);
  const s = segundos % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}
