'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { ArteCase } from '@/components/ArteCase';
import type { Case } from '@/conteudo';

const semAssinatura = () => () => {};

const DURACAO = 800;

/** Mantém o título parado na tela enquanto o case de cima fecha. */
function segura(titulo: HTMLElement) {
  const topo = titulo.getBoundingClientRect().top;
  const fim = performance.now() + DURACAO;
  const controle = new AbortController();
  const solta = () => controle.abort();
  for (const evento of ['wheel', 'touchmove', 'keydown', 'pointerdown'])
    window.addEventListener(evento, solta, { passive: true, signal: controle.signal });

  const ajusta = () => {
    if (controle.signal.aborted) return;
    window.scrollBy({ top: titulo.getBoundingClientRect().top - topo, behavior: 'instant' });
    if (performance.now() < fim) requestAnimationFrame(ajusta);
    else solta();
  };
  requestAnimationFrame(ajusta);
}

/**
 * Fechar os cases na carga encurta a página; quem chegou por um link (#sobre) precisa voltar ao alvo.
 * Repete quando fontes e imagens terminam de carregar, a menos que a pessoa já tenha mexido na página.
 */
function voltaAoAlvo(): (() => void) | undefined {
  const [carga] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  const alvo = document.getElementById(location.hash.slice(1));
  if (carga?.type !== 'navigate' || !alvo) return;

  const controle = new AbortController();
  const { signal } = controle;
  const solta = () => controle.abort();
  const volta = () => {
    if (!signal.aborted) alvo.scrollIntoView({ behavior: 'instant' });
  };
  for (const evento of ['wheel', 'touchmove', 'keydown', 'pointerdown'])
    window.addEventListener(evento, solta, { passive: true, signal });
  volta();
  document.fonts.ready.then(volta);
  if (document.readyState !== 'complete') window.addEventListener('load', volta, { signal });
  return solta;
}

/** O servidor entrega todos os cases abertos, para a página funcionar sem JavaScript. */
export function Acordeao({ lista }: { lista: Case[] }) {
  const pronto = useSyncExternalStore(semAssinatura, () => true, () => false);
  const [aberto, setAberto] = useState<string | null>(lista[0]?.id ?? null);
  const [usado, setUsado] = useState(false);

  useEffect(() => {
    if (pronto) return voltaAoAlvo();
  }, [pronto]);

  const alterna = (id: string, titulo: HTMLElement) => {
    segura(titulo);
    setUsado(true);
    setAberto(aberto === id ? null : id);
  };

  return (
    <div data-pronto={pronto ? (usado ? 'usado' : '') : undefined}>
      {lista.map((c) => {
        const estaAberto = !pronto || aberto === c.id;
        return (
          <div className={estaAberto ? 'ln open' : 'ln'} key={c.id}>
            <h3>
              <button
                type="button"
                id={`titulo-${c.id}`}
                aria-expanded={estaAberto}
                aria-controls={`case-${c.id}`}
                onClick={(e) => alterna(c.id, e.currentTarget)}
              >
                {c.titulo}
              </button>
            </h3>
            <div className="cx" id={`case-${c.id}`} role="region" aria-labelledby={`titulo-${c.id}`}>
              <div>
                <div className="det">
                  <dl>
                    <dt>Desafio</dt>
                    <dd>{c.desafio}</dd>
                    <dt>Meu papel</dt>
                    <dd>{c.papel}</dd>
                    <dt>Entrega</dt>
                    <dd>{c.entrega}</dd>
                    <dt>Onde chegou</dt>
                    <dd>{c.resultado}</dd>
                  </dl>
                  <ArteCase tipo={c.arte} />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
