export function Menu({ temCases }: { temCases: boolean }) {
  return (
    <header className="menu">
      <a href="#topo">Daniel Oliveira</a>
      <nav aria-label="Principal">
        <a href="#servicos">Serviços</a>
        {temCases && <a href="#cases">Cases</a>}
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  );
}
