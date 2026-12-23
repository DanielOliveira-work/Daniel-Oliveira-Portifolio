import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import * as conteudo from '@/conteudo';
import { cases, casesPublicados, linkWhatsApp } from '@/conteudo';
import { nomesProibidos, termosProibidos } from './termos';

test('link do WhatsApp', () => {
  const u = new URL(linkWhatsApp());
  expect(u.origin + u.pathname).toBe('https://wa.me/5511965746815');
  expect(u.searchParams.get('text')).toBe('Olá! Gostaria de falar sobre um projeto.');
});

test('case despublicado não aparece', () => {
  expect(cases).toHaveLength(3);
  expect(casesPublicados([{ ...cases[0], publicado: false }, cases[1]])).toEqual([cases[1]]);
});

test('conteúdo sem termos proibidos', () => {
  expect(JSON.stringify(conteudo)).not.toMatch(termosProibidos);
});

test('nenhum arquivo do repositório cita os nomes proibidos', () => {
  const arquivos = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { encoding: 'utf8' }).trim().split('\n');
  const comNome = arquivos.filter((a) => !/\.(webp|png)$/.test(a) && nomesProibidos.test(readFileSync(a, 'utf8')));
  expect(comNome).toEqual([]);
});
