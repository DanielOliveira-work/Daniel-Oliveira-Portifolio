import { expect, test } from '@playwright/test';
import { termosProibidos } from '../tests/termos';

test('seções na ordem', async ({ page }) => {
  await page.goto('/');
  expect(await page.locator('main > section').evaluateAll((s) => s.map((x) => x.id))).toEqual([
    'topo', 'servicos', 'cases', 'como', 'projetos', 'sobre', 'rua', 'summit', 'certificacoes', 'contato',
  ]);
});

test('HTML sem termos proibidos', async ({ request }) => {
  expect(await (await request.get('/')).text()).not.toMatch(termosProibidos);
});

test('imagens carregam e têm descrição', async ({ page }) => {
  await page.goto('/');
  const imagens = await page.locator('main img').all();
  expect(imagens.length).toBeGreaterThan(10);
  for (const img of imagens) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
    expect(await img.getAttribute('alt')).not.toBeNull();
  }
});

test('telas dos projetos avisam que os dados são de exemplo', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#projetos .pj .nota')).toHaveText([/dados de exemplo/, /dados de exemplo/]);
});
