/**
 * Efeito "scroll reveal" da AV1, agora 100% em CSS (classe `revelar--css` em app.css):
 * o elemento surge ao entrar na tela usando scroll-driven animations, sem
 * nenhum observador de rolagem nem acesso ao DOM pelo JavaScript.
 * Em navegadores sem suporte, o conteúdo aparece normalmente, sem animação.
 */
export default function Revelar({ as: Tag = "section", className = "", children, ...resto }) {
  return (
    <Tag className={`${className} revelar revelar--css`.trim()} {...resto}>
      {children}
    </Tag>
  );
}
