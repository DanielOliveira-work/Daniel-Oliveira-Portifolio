import type { CSSProperties } from 'react';
import Image from 'next/image';
import { descricao, linkWhatsApp } from '@/conteudo';

const linhas = ['Do papel', 'até a equipe', 'usar'];

export function Abertura({ temCases }: { temCases: boolean }) {
  return (
    <section className="hero" id="topo">
      <div
        className="fig"
        data-fatias
        role="img"
        aria-label="Ilustração em vermelho e preto de um homem de jaqueta, com a mão tatuada à frente"
      >
        {[0, 1, 2, 3].map((k) => (
          <Image
            key={k}
            src="/img/ilustracao.webp"
            alt=""
            width={2000}
            height={2372}
            sizes="(max-width: 520px) 75vw, 50vw"
            preload={k === 0}
            loading={k === 0 ? undefined : 'eager'}
            style={{ '--k': k, '--s': k % 2 ? -1 : 1, '--x': k % 2 ? '-70%' : '70%' } as CSSProperties}
          />
        ))}
      </div>
      <div>
        <p className="quem">Gestor de projetos de tecnologia</p>
        <h1>
          {linhas.map((linha, n) => (
            <span key={linha}>
              <em style={{ '--n': n } as CSSProperties}>{linha}</em>{' '}
            </span>
          ))}
        </h1>
      </div>
      <div className="baixo">
        <p>{descricao}</p>
        <div className="acts">
          <a className="btn p" href={linkWhatsApp()} target="_blank" rel="noopener">
            Conversar sobre um projeto
          </a>
          {temCases && (
            <a className="btn" href="#cases">
              Ver cases
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
