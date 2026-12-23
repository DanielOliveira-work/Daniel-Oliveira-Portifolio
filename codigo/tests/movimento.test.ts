import { expect, test } from 'vitest';
import { deslocaColuna, deslocaFaixa, deslocaFatia, progressoPintura } from '@/movimento';

test('palavra se pinta entre 90% e 40% da tela', () => {
  expect(progressoPintura(900, 1000)).toBe(0);
  expect(progressoPintura(650, 1000)).toBe(0.5);
  expect(progressoPintura(100, 1000)).toBe(1);
});

test('coluna anda menos no celular e tem limite', () => {
  expect(deslocaColuna(1000, 1000, 110, 1440)).toBe(55);
  expect(deslocaColuna(9000, 1000, 110, 1440)).toBe(110);
  expect(deslocaColuna(9000, 1000, 100, 375)).toBe(35);
});

test('fatias só se separam em tela larga', () => {
  expect(deslocaFatia(100, 1440)).toBe(18);
  expect(deslocaFatia(4000, 375)).toBe(0);
});

test('faixa anda enquanto está inteira na tela', () => {
  // Tela de 1000, faixa de 500: começa com o topo em 500 e termina no menu, em 64.
  expect(deslocaFaixa(700, 500, 1000, 800)).toBeCloseTo(0);
  expect(deslocaFaixa(282, 500, 1000, 800)).toBe(-400);
  expect(deslocaFaixa(64, 500, 1000, 800)).toBe(-800);
  expect(deslocaFaixa(-300, 500, 1000, 800)).toBe(-800);
});

test('faixa que cabe na tela não anda, e celular deitado não quebra a conta', () => {
  expect(deslocaFaixa(64, 500, 1000, -50)).toBeCloseTo(0);
  expect(deslocaFaixa(300, 320, 375, 800)).toBeCloseTo(0);
  expect(deslocaFaixa(64, 320, 375, 800)).toBe(-800);
});
