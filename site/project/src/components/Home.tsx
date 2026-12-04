import { useMemo, useState } from 'react';
import { Moon, Sunrise, Sun, CloudMoon, Heart, CheckCircle2, ChevronRight, Play, Clock } from 'lucide-react';
import { TRACKS, type Track } from '@/data/tracks';
import { CATEGORIAS, formatarDuracao, getSaudacao, type Categoria } from '@/lib/utils';
import type { Progresso } from '@/hooks/useProgresso';

type Props = {
  duracoes: Partial<Record<number, number>>;
  progresso: Progresso;
  aoAbrirFaixa: (track: Track) => void;
};

const ICONE_CATEGORIA: Record<Categoria, typeof Moon> = {
  dormir: Moon,
  ansiedade: CloudMoon,
  dia: Sunrise,
};

export function Home({ duracoes, progresso, aoAbrirFaixa }: Props) {
  const [filtro, setFiltro] = useState<Categoria | 'todas'>('todas');
  const saudacao = getSaudacao();

  const faixas = useMemo(
    () => (filtro === 'todas' ? TRACKS : TRACKS.filter((t) => t.categoria === filtro)),
    [filtro]
  );

  const IconeSaudacao = saudacao.titulo === 'Bom dia' ? Sun : saudacao.titulo === 'Boa tarde' ? Sunrise : Moon;

  return (
    <div className="mx-auto w-full max-w-[430px] px-5 pb-16 pt-[calc(env(safe-area-inset-top)+20px)]">
      <header className="pt-12 pb-8 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 bg-gold/10">
          <IconeSaudacao className="h-7 w-7 text-gold" strokeWidth={1.5} />
        </div>
        <p className="text-xs uppercase tracking-[0.3em] text-gold/80">Voz da Paz</p>
        <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-cream">
          {saudacao.titulo}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-cream/60">{saudacao.subtitulo}</p>
        <p className="mt-1 text-sm text-cream/40">15 orações para ansiedade e sono</p>
      </header>

      <div className="mb-8 flex flex-wrap justify-center gap-2 pb-1">
        {CATEGORIAS.map((c) => (
          <button
            key={c.id}
            onClick={() => setFiltro(c.id)}
            aria-pressed={filtro === c.id}
            className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-medium tracking-wide transition-all duration-200 active:scale-95 ${
              filtro === c.id
                ? 'border-gold/60 bg-gold/15 text-gold shadow-[0_0_16px_rgba(212,180,131,0.15)]'
                : 'border-cream/10 bg-cream/[0.04] text-cream/60 hover:border-cream/20 hover:text-cream/80'
            }`}
          >
            {c.rotulo}
          </button>
        ))}
      </div>

      <ul className="space-y-2.5">
        {faixas.map((track, i) => {
          const favorita = progresso.favoritos.includes(track.id);
          const concluida = progresso.concluidas.includes(track.id);
          const Icone = ICONE_CATEGORIA[track.categoria];
          return (
            <li key={track.id}>
              <button
                onClick={() => aoAbrirFaixa(track)}
                className="group w-full rounded-2xl border border-cream/[0.07] bg-cream/[0.04] p-4 text-left transition-all duration-200 active:scale-[0.99] active:border-gold/25 active:bg-cream/[0.07]"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      concluida
                        ? 'border-sage/40 bg-sage/15'
                        : 'border-cream/10 bg-night-light group-hover:border-gold/30'
                    }`}
                  >
                    {concluida ? (
                      <CheckCircle2 className="h-5 w-5 text-sage" strokeWidth={1.5} />
                    ) : (
                      <span className="font-display text-lg text-gold/80">{track.id}</span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[15px] font-medium leading-snug text-cream">
                        {track.titulo}
                      </h3>
                      {favorita && (
                        <Heart className="mt-0.5 h-4 w-4 shrink-0 fill-gold text-gold" />
                      )}
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-cream/50 italic">
                      “{track.versiculo}” — {track.referencia}
                    </p>
                    <div className="mt-2.5 flex items-center gap-3 text-[11px] text-cream/40">
                      <span className="inline-flex items-center gap-1">
                        <Icone className="h-3 w-3" /> {rotuloCategoria(track.categoria)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {formatarDuracao(duracoes[track.id])}
                      </span>
                      <span className="inline-flex items-center gap-1 text-gold/50">
                        <Play className="h-3 w-3" /> Ouvir
                      </span>
                    </div>
                  </div>

                  <ChevronRight className="mt-3 h-4 w-4 shrink-0 text-cream/20 transition-transform group-hover:translate-x-0.5 group-hover:text-gold/50" />
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <p className="mt-10 text-center text-[11px] leading-relaxed text-cream/30">
        “Lançai sobre ele toda a vossa ansiedade,
        <br />porque ele tem cuidado de vós.” — 1 Pedro 5:7
      </p>
    </div>
  );
}

function rotuloCategoria(c: Categoria): string {
  switch (c) {
    case 'dormir':
      return 'Dormir';
    case 'ansiedade':
      return 'Ansiedade';
    case 'dia':
      return 'O dia';
  }
}
