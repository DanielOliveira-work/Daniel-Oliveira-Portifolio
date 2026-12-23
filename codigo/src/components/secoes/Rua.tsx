import Image from 'next/image';
import { fotosRua, links } from '@/conteudo';

export function Rua() {
  return (
    <section className="rua" id="rua">
      <div className="cab">
        <h2 data-revela>São Paulo pela minha câmera</h2>
        <a className="btn" href={links.fotografia} target="_blank" rel="noopener">
          Ver @refex.street
        </a>
      </div>
      <div className="mur">
        {fotosRua.map((coluna) => (
          <div key={coluna.velocidade} data-coluna={coluna.velocidade}>
            {coluna.fotos.map((f) => (
              <figure key={f.src}>
                <Image
                  src={f.src}
                  alt={f.alt}
                  width={f.largura}
                  height={f.altura}
                  sizes="(max-width: 820px) 50vw, 34vw"
                />
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
