/** Largura até a qual vale o desenho de celular e tela média. */
const LARGURA_ESTREITA = 820;

const limita = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** 0 quando a palavra entra na tela, 1 quando chega ao meio. */
export function progressoPintura(topo: number, altura: number): number {
  return limita((altura * 0.9 - topo) / (altura * 0.5), 0, 1);
}

/** `centro` é a distância entre o meio do mural e o topo da tela. */
export function deslocaColuna(centro: number, altura: number, velocidade: number, largura: number): number {
  const posicao = limita((centro - altura / 2) / altura, -1, 1);
  return posicao * velocidade * (largura > LARGURA_ESTREITA ? 1 : 0.35);
}

export function deslocaFatia(rolagem: number, largura: number): number {
  return largura > LARGURA_ESTREITA ? rolagem * 0.18 : 0;
}

/** Altura do menu fixo, igual ao scroll-padding-top do CSS. */
const MENU = 64;

/** Quanto a faixa anda para a esquerda, de 0 até `sobra`, enquanto está inteira na tela. */
export function deslocaFaixa(topo: number, alturaFaixa: number, altura: number, sobra: number): number {
  // Em tela baixa a faixa mal cabe inteira; aí ela usa pelo menos 30% da altura para andar.
  const percurso = Math.max(altura - alturaFaixa - MENU, altura * 0.3);
  const progresso = limita(1 - (topo - MENU) / percurso, 0, 1);
  return -progresso * Math.max(0, sobra);
}
