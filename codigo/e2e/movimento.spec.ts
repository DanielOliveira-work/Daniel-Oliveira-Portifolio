import { expect, test } from '@playwright/test';

test('ilustração continua visível após virar celular', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 860 });
  await page.goto('/');
  await page.locator('#sobre').scrollIntoViewIfNeeded();
  await page.setViewportSize({ width: 375, height: 812 });
  // Antes de rolar: o ajuste tem que vir da mudança de tamanho.
  await expect.poll(() => page.locator('[data-fatias]').evaluate((e) => e.style.getPropertyValue('--sx'))).toBe('0px');
  await page.evaluate(() => scrollTo(0, 0));
  await expect(page.locator('[data-fatias] img').first()).toBeInViewport();
});

test('a rolagem pinta as palavras e revela os títulos', async ({ page }) => {
  await page.goto('/');
  const palavra = page.locator('[data-pinta]').first();
  const progresso = () => palavra.evaluate((e) => e.style.getPropertyValue('--p'));
  await expect.poll(progresso).toBe('0');
  const titulo = page.locator('#como h2');
  await expect(titulo).toHaveCSS('opacity', '0');
  await page.evaluate(() => document.querySelector('#projetos')!.scrollIntoView({ behavior: 'instant' }));
  await expect.poll(progresso).toBe('1');
  await page.evaluate(() => document.querySelector('#como')!.scrollIntoView({ behavior: 'instant' }));
  await expect(titulo).toHaveCSS('opacity', '1');
});

test('movimento reduzido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await expect(page.locator('#contato h2')).toHaveCSS('opacity', '1');
});

test('fotos do Web Summit sem distorção com movimento reduzido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const desvios = await page.locator('#summit img').evaluateAll((l) =>
    (l as HTMLImageElement[]).map((i) => Math.abs(i.clientWidth / i.clientHeight - Number(i.getAttribute('width')) / Number(i.getAttribute('height')))),
  );
  expect(Math.max(...desvios)).toBeLessThan(0.02);
});

test('a última foto do Web Summit aparece com a faixa inteira na tela', async ({ page }) => {
  await page.goto('/');
  const faixa = page.locator('[data-faixa]');
  await faixa.evaluate((e) => scrollTo({ top: scrollY + e.getBoundingClientRect().top - 70, behavior: 'instant' }));
  await expect(faixa.locator('img').last()).toBeInViewport({ ratio: 0.9 });
});
