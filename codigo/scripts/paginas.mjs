// Gera o site estático do GitHub Pages em `publicar/`.
import { execSync } from 'node:child_process';
import { cpSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const saida = 'publicar';
const larguras = [320, 640, 1080, 1600];

rmSync(saida, { recursive: true, force: true });
execSync('npx next build', {
  stdio: 'inherit',
  env: {
    ...process.env,
    PAGINAS: '1',
    NEXT_PUBLIC_SITE_URL: 'https://danieloliveira-work.github.io/Daniel-Oliveira-Portifolio',
  },
});
cpSync('.next-paginas', saida, { recursive: true });
rmSync('.next-paginas', { recursive: true, force: true });

const pasta = `${saida}/img`;
for (const foto of readdirSync(pasta)) {
  for (const largura of larguras)
    await sharp(`${pasta}/${foto}`)
      .resize({ width: largura, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(`${pasta}/${foto.replace('.webp', `-${largura}.webp`)}`);
  rmSync(`${pasta}/${foto}`);
}
writeFileSync(`${saida}/.nojekyll`, '');
