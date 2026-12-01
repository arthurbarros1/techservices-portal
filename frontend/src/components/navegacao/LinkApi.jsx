import { Link } from "react-router-dom";
import { useComApi } from "../../hooks/useNavegacaoComApi.js";

/** <Link> do React Router que preserva o ?api= (backend escolhido) no destino. */
export default function LinkApi({ to, ...resto }) {
  const comApi = useComApi();
  return <Link to={comApi(to)} {...resto} />;
}
