import { servicos } from '@/conteudo';

export function Servicos() {
  return (
    <section className="serv" id="servicos">
      <h2 data-revela>O que posso fazer por você</h2>
      <div className="gr">
        <div className="pr" data-revela>
          <h3>{servicos.principal.titulo}</h3>
          <p>{servicos.principal.texto}</p>
        </div>
        <div className="ap" data-revela="1">
          {servicos.apoio.map((s) => (
            <div key={s.titulo}>
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
