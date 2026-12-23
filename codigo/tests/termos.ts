import { readFileSync } from 'node:fs';

const arquivo = 'tests/termos-proibidos.local.txt';

function nomes(): string[] {
  try {
    return readFileSync(arquivo, 'utf8').split('\n').map((n) => n.trim()).filter(Boolean);
  } catch {
    throw new Error(`Crie ${arquivo} com um nome proibido por linha. Ele fica fora do repositório de propósito.`);
  }
}

export const nomesProibidos = new RegExp(nomes().join('|'), 'i');

/** Nomes e afirmações que não podem aparecer no site. */
export const termosProibidos = new RegExp(
  `${nomesProibidos.source}|mail\\.google|notion\\.com|24\\/7|45%|cinco dias|developer associate`,
  'i',
);
