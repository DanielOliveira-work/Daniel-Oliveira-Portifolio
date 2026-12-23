import { expect, test } from 'vitest';
import { calculaEndereco } from '@/site';

test('endereço usa o configurado, depois o da Vercel, depois o local', () => {
  expect(calculaEndereco({ NEXT_PUBLIC_SITE_URL: 'https://a.com/', VERCEL_PROJECT_PRODUCTION_URL: 'b.vercel.app' })).toBe('https://a.com');
  expect(calculaEndereco({ VERCEL_PROJECT_PRODUCTION_URL: 'b.vercel.app' })).toBe('https://b.vercel.app');
  expect(calculaEndereco({})).toBe('http://localhost:3000');
});
