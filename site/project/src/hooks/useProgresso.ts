import { useCallback, useEffect, useState } from 'react';

export type Progresso = {
  favoritos: number[];
  concluidas: number[];
};

const CHAVE = 'voz-da-paz:progresso';

function carregar(): Progresso {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (!bruto) return { favoritos: [], concluidas: [] };
    const dado = JSON.parse(bruto);
    return {
      favoritos: Array.isArray(dado.favoritos) ? dado.favoritos : [],
      concluidas: Array.isArray(dado.concluidas) ? dado.concluidas : [],
    };
  } catch {
    return { favoritos: [], concluidas: [] };
  }
}

export function useProgresso() {
  const [progresso, setProgresso] = useState<Progresso>(carregar);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(progresso));
    } catch {
      // armazenamento indisponível
    }
  }, [progresso]);

  const alternarFavorito = useCallback((id: number) => {
    setProgresso((p) => ({
      ...p,
      favoritos: p.favoritos.includes(id)
        ? p.favoritos.filter((f) => f !== id)
        : [...p.favoritos, id],
    }));
  }, []);

  const marcarConcluida = useCallback((id: number) => {
    setProgresso((p) => ({
      ...p,
      concluidas: p.concluidas.includes(id)
        ? p.concluidas.filter((c) => c !== id)
        : [...p.concluidas, id],
    }));
  }, []);

  return { progresso, alternarFavorito, marcarConcluida };
}
