import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test, vi } from 'vitest';
import Pagina from '@/app/page';
import { notaCases } from '@/conteudo';

vi.mock('@/conteudo', async (original) => {
  const real = await original<typeof import('@/conteudo')>();
  return { ...real, casesPublicados: vi.fn(real.casesPublicados) };
});

test('página mostra os cases com a nota', () => {
  const html = renderToStaticMarkup(<Pagina />);
  expect(html).toContain('href="#cases"');
  expect(html).toContain(notaCases);
});

test('página sem cases publicados não os menciona', async () => {
  const { casesPublicados } = await import('@/conteudo');
  vi.mocked(casesPublicados).mockReturnValueOnce([]);
  const html = renderToStaticMarkup(<Pagina />);
  expect(html).not.toContain('#cases');
  expect(html).not.toContain(notaCases);
});
