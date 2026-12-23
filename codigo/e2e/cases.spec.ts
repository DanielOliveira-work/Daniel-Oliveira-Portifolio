import { expect, test } from '@playwright/test';

test('abre um por vez, também pelo teclado', async ({ page }) => {
  await page.goto('/');
  const b = page.locator('#cases button');
  await expect(b.nth(0)).toHaveAttribute('aria-expanded', 'true');
  await b.nth(1).focus();
  await page.keyboard.press('Enter');
  await expect(b.nth(1)).toHaveAttribute('aria-expanded', 'true');
  await expect(b.nth(0)).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByText('Migração de Supabase para Neon')).toBeVisible();
  await expect(page.getByText('Diagnóstico e piloto em Notion')).toBeHidden();
});

test('clicar no case aberto fecha', async ({ page }) => {
  await page.goto('/');
  const b = page.locator('#cases button').first();
  await expect(b).toHaveAttribute('aria-expanded', 'true');
  await b.click();
  await expect(b).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByText('Diagnóstico e piloto em Notion')).toBeHidden();
});

test('o título clicado continua no lugar', async ({ page }) => {
  await page.goto('/');
  const b = page.locator('#cases button').nth(2);
  await expect(page.locator('#cases button').first()).toHaveAttribute('aria-expanded', 'true');
  await b.evaluate((e) => scrollTo({ top: scrollY + e.getBoundingClientRect().top - 400, behavior: 'instant' }));
  await b.click();
  await expect(b).toHaveAttribute('aria-expanded', 'true');
  await page.waitForTimeout(1000);
  const topo = await b.evaluate((e) => e.getBoundingClientRect().top);
  expect(Math.abs(topo - 400)).toBeLessThan(5);
});

for (const id of ['como', 'sobre', 'certificacoes'])
  test(`link direto para #${id} abre no lugar certo`, async ({ page }) => {
    await page.goto(`/#${id}`);
    await page.waitForTimeout(1200);
    const topo = await page.locator(`#${id}`).evaluate((e) => e.getBoundingClientRect().top);
    expect(Math.abs(topo - 64)).toBeLessThan(5);
  });

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('todos os cases e textos aparecem', async ({ page }) => {
    await page.goto('/');
    for (const t of [
      'Diagnóstico e piloto em Notion',
      'Migração de Supabase para Neon',
      'Pipeline, migração da base',
      'Vamos tirar seu projeto do papel?',
    ])
      await expect(page.getByText(t)).toBeVisible();
    // toBeVisible ignora transparência.
    const apagados = await page.locator('[data-revela]').evaluateAll((l) => l.filter((e) => getComputedStyle(e).opacity !== '1').length);
    expect(apagados).toBe(0);
  });
});
