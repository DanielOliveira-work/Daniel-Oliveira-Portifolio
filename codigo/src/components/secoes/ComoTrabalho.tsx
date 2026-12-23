import { passos } from '@/conteudo';

export function ComoTrabalho() {
  return (
    <section id="como">
      <h2 data-revela>Como eu trabalho</h2>
      {passos.map((p) => (
        <div className="passo" key={p.verbo}>
          <h3 className="g" data-pinta>
            {p.verbo}
          </h3>
          <p>{p.texto}</p>
        </div>
      ))}
    </section>
  );
}
