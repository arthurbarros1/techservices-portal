import { useEffect } from "react";
import { useNavegarComApi } from "./useNavegacaoComApi.js";

/** Navega para `destino` após `atraso` ms quando `ativo` for verdadeiro (com limpeza do timer). */
export default function useRedirecionarApos(ativo, destino, atraso = 1200) {
  const navigate = useNavegarComApi();

  useEffect(() => {
    if (!ativo) return undefined;
    const timer = setTimeout(() => navigate(destino), atraso);
    return () => clearTimeout(timer);
  }, [ativo, destino, atraso, navigate]);
}
