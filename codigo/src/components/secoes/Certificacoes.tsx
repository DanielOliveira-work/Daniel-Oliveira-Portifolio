import { certificacoes } from '@/conteudo';

export function Certificacoes() {
  return (
    <section className="cred" id="certificacoes">
      <h2 data-revela>Certificações</h2>
      <div className="gr">
        {certificacoes.map((c, i) => (
          <div key={c.emissor} data-revela={i}>
            <h3>{c.emissor}</h3>
            <ul>
              {c.itens.map((item) => (
                <li key={item.nome}>
                  {item.nome}
                  <span>{item.data}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
