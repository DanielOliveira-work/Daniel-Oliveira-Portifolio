import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('acessibilidade', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

for (const largura of [320, 375, 720, 1440])
  test(`sem sobra lateral em ${largura}`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 });
    await page.goto('/');
    // `overflow-x: clip` no body esconde a sobra da página, então confere cada bloco de texto e botão.
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(largura);
    const vazando = await page.evaluate(() =>
      [...document.querySelectorAll('h1 em, h2, h3, p, a, button, li, dd')]
        .filter((e) => {
          const r = e.getBoundingClientRect();
          return r.width > 0 && (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline' || r.right > document.documentElement.clientWidth + 1 || r.left < -1);
        })
        .map((e) => e.textContent),
    );
    expect(vazando).toEqual([]);
  });

test('metadados', async ({ page, request }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Daniel Oliveira · Gestor de projetos de tecnologia');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  expect((await request.get('/sitemap.xml')).ok()).toBe(true);
  expect(await (await request.get('/robots.txt')).text()).toContain('sitemap.xml');
});
