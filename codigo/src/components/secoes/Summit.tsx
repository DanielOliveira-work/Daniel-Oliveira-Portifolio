import type { CSSProperties } from 'react';
import Image from 'next/image';
import { fotosSummit } from '@/conteudo';

export function Summit() {
  return (
    <section className="summit" id="summit">
      <h2 data-revela>No Web Summit Rio, apresentando o Notion</h2>
      <div className="fita" data-faixa>
        {fotosSummit.map((f) => (
          <Image
            key={f.src}
            className={f.espelhada ? 'flip' : undefined}
            src={f.src}
            alt={f.alt}
            width={f.largura}
            height={f.altura}
            style={{ '--r': f.largura / f.altura } as CSSProperties}
            sizes="(max-width: 820px) 430px, 720px"
          />
        ))}
      </div>
    </section>
  );
}
