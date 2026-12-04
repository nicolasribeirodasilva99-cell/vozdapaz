import { useState } from 'react';
import { Home } from '@/components/Home';
import { Player } from '@/components/Player';
import { useDuracoes } from '@/hooks/useDuracoes';
import { useProgresso } from '@/hooks/useProgresso';
import { TRACKS, type Track } from '@/data/tracks';

export default function App() {
  const [faixaAtiva, setFaixaAtiva] = useState<Track | null>(null);
  const duracoes = useDuracoes();
  const { progresso, alternarFavorito, marcarConcluida } = useProgresso();

  const fecharPlayer = () => {
    window.speechSynthesis?.cancel();
    setFaixaAtiva(null);
  };

  return (
    <div className="min-h-dvh bg-night bg-stars font-body text-cream antialiased">
      {faixaAtiva ? (
        <Player
          key={faixaAtiva.id}
          track={TRACKS.find((t) => t.id === faixaAtiva.id) ?? faixaAtiva}
          progresso={progresso}
          aoAlternarFavorito={alternarFavorito}
          aoMarcarConcluida={marcarConcluida}
          aoVoltar={fecharPlayer}
        />
      ) : (
        <Home duracoes={duracoes} progresso={progresso} aoAbrirFaixa={setFaixaAtiva} />
      )}
    </div>
  );
}
