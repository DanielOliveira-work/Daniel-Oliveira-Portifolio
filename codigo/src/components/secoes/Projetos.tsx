import Image from 'next/image';
import { agenteDeVoz, notaProjetos, projetos } from '@/conteudo';

export function Projetos() {
  return (
    <section className="meus" id="projetos">
      <h2 data-revela>Projetos que eu desenvolvi</h2>
      <div className="gr">
        {projetos.map((p, i) => (
          <a className="pj" key={p.nome} href={p.url} target="_blank" rel="noopener" data-revela={i}>
            <div className="im">
              <Image
                src={p.foto.src}
                alt={p.foto.alt}
                width={p.foto.largura}
                height={p.foto.altura}
                sizes="(max-width: 820px) 100vw, 60vw"
              />
            </div>
            <p className="nota">{notaProjetos}</p>
            <h3>{p.nome}</h3>
            <p>{p.texto}</p>
          </a>
        ))}
      </div>
      <div className="voz" data-revela>
        <h3>{agenteDeVoz.titulo}</h3>
        <p>{agenteDeVoz.texto}</p>
      </div>
    </section>
  );
}
