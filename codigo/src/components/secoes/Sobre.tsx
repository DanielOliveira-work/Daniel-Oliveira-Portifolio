import Image from 'next/image';
import { sobre, trajetoria } from '@/conteudo';

export function Sobre() {
  return (
    <section className="sobre" id="sobre">
      <div className="gr">
        <div className="ret" data-revela>
          <Image
            className="flip"
            src="/img/retrato.webp"
            alt="Daniel Oliveira sorrindo, de boné e fones de ouvido"
            width={1280}
            height={1229}
            sizes="(max-width: 520px) 100vw, 45vw"
          />
        </div>
        <div className="tx" data-revela="1">
          <h2>Prazer, Daniel</h2>
          {sobre.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul className="traj">
            {trajetoria.map((t) => (
              <li key={t.periodo}>
                <b>{t.periodo}</b>
                <span>{t.texto}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
