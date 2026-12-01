import LinkApi from "../navegacao/LinkApi.jsx";
import { useNavegarComApi } from "../../hooks/useNavegacaoComApi.js";
import { useSessao } from "../../context/SessaoContext.jsx";

/** Cabeçalho da AV1 com o menu condicionado ao login. */
export default function Header() {
  const { logado, sair } = useSessao();
  const navigate = useNavegarComApi();

  function handleSair() {
    sair();
    navigate("/login");
  }

  return (
    <header className="cabecalho-topo main-header">
      <div className="cabecalho-conteudo">
        <LinkApi to="/" className="marca" aria-label="TechServices — página inicial">
          Tech<span>Services</span>
        </LinkApi>
        <nav className="menu-principal" aria-label="Navegação principal">
          <ul>
            <li><LinkApi to="/">Início</LinkApi></li>
            {logado ? (
              <>
                <li><LinkApi to="/servicos">Serviços</LinkApi></li>
                <li><LinkApi to="/servicos/novo">Novo serviço</LinkApi></li>
                <li><a href="#sair" className="link-botao" onClick={(e) => { e.preventDefault(); handleSair(); }}>Sair</a></li>
              </>
            ) : (
              <>
                <li><LinkApi to="/login">Entrar</LinkApi></li>
                <li><LinkApi to="/cadastro">Cadastrar</LinkApi></li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
