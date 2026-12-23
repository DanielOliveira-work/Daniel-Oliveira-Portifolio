import { links, linkWhatsApp } from '@/conteudo';

export function Contato() {
  return (
    <section className="fim" id="contato">
      <h2 data-revela>Vamos tirar seu projeto do papel?</h2>
      <div>
        <a className="btn" href={linkWhatsApp()} target="_blank" rel="noopener">
          Chamar no WhatsApp
        </a>
        <div className="rod">
          <a href={links.linkedin} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <a href={links.github} target="_blank" rel="noopener">
            GitHub
          </a>
          <a href={links.fotografia} target="_blank" rel="noopener">
            Fotografia
          </a>
          <span>São Paulo, Brasil</span>
        </div>
      </div>
    </section>
  );
}
