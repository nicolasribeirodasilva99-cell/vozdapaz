import { useState } from 'react';
import { Home } from '@/components/Home';
import { Player } from '@/components/Player';
import { useProgresso } from '@/hooks/useProgresso';
import { TRACKS, type Track } from '@/data/tracks';

export default function App() {
  const [faixaAtiva, setFaixaAtiva] = useState<Track | null>(null);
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
        <Home progresso={progresso} aoAbrirFaixa={setFaixaAtiva} />
      )}
    </div>
  );
}
