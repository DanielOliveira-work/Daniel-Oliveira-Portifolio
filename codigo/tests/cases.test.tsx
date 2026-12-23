import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { Abertura } from '@/components/secoes/Abertura';
import { Cases } from '@/components/secoes/Cases';
import { Menu } from '@/components/secoes/Menu';

test('sem cases, somem a seção e os links', () => {
  expect(renderToStaticMarkup(<Cases lista={[]} />)).toBe('');
  expect(renderToStaticMarkup(<Menu temCases={false} />)).not.toContain('#cases');
  expect(renderToStaticMarkup(<Abertura temCases={false} />)).not.toContain('#cases');
});
