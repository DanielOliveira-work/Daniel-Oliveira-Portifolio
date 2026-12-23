'use client';

import { useEffect } from 'react';
import { deslocaColuna, deslocaFaixa, deslocaFatia, progressoPintura } from '@/movimento';

const todos = (seletor: string) => [...document.querySelectorAll<HTMLElement>(seletor)];

function liga(): () => void {
  const raiz = document.documentElement;
  const fatias = todos('[data-fatias]');
  const palavras = todos('[data-pinta]');
  const colunas = todos('[data-coluna]');
  const faixas = todos('[data-faixa]');
  let quadro = 0;

  raiz.dataset.movimento = '';

  const desenha = () => {
    quadro = 0;
    const { innerHeight: altura } = window;
    const largura = raiz.clientWidth;
    // Lê tudo antes de escrever, para o navegador calcular o layout uma vez só.
    const pinturas = palavras.map((e) => progressoPintura(e.getBoundingClientRect().top, altura));
    const deslocamentos = colunas.map((e) => {
      const mural = e.parentElement!.getBoundingClientRect();
      return deslocaColuna(mural.top + mural.height / 2, altura, Number(e.dataset.coluna), largura);
    });
    const andadas = faixas.map((e) => {
      const { top, height } = e.getBoundingClientRect();
      return deslocaFaixa(top, height, altura, e.scrollWidth - largura);
    });

    palavras.forEach((e, i) => e.style.setProperty('--p', String(pinturas[i])));
    colunas.forEach((e, i) => e.style.setProperty('--y', `${deslocamentos[i]}px`));
    faixas.forEach((e, i) => (e.style.transform = `translateX(${andadas[i]}px)`));
    fatias.forEach((e) => e.style.setProperty('--sx', `${deslocaFatia(window.scrollY, largura)}px`));
  };
  const agenda = () => {
    quadro ||= requestAnimationFrame(desenha);
  };

  const revela = new IntersectionObserver(
    (entradas) =>
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('visto');
        revela.unobserve(e.target);
      }),
    { threshold: 0.1 },
  );
  todos('[data-revela]').forEach((e) => revela.observe(e));

  // Imagens que terminam de carregar mudam a altura da página.
  const tamanho = new ResizeObserver(agenda);
  tamanho.observe(document.body);
  window.addEventListener('scroll', agenda, { passive: true });
  window.addEventListener('resize', agenda);
  desenha();

  return () => {
    cancelAnimationFrame(quadro);
    revela.disconnect();
    tamanho.disconnect();
    window.removeEventListener('scroll', agenda);
    window.removeEventListener('resize', agenda);
    delete raiz.dataset.movimento;
    palavras.forEach((e) => e.style.removeProperty('--p'));
    colunas.forEach((e) => e.style.removeProperty('--y'));
    faixas.forEach((e) => e.style.removeProperty('transform'));
    fatias.forEach((e) => e.style.removeProperty('--sx'));
  };
}

export function Movimento() {
  useEffect(() => {
    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)');
    let desliga: (() => void) | undefined;
    const atualiza = () => {
      desliga?.();
      desliga = reduzido.matches ? undefined : liga();
    };
    atualiza();
    reduzido.addEventListener('change', atualiza);
    return () => {
      reduzido.removeEventListener('change', atualiza);
      desliga?.();
    };
  }, []);
  return null;
}
