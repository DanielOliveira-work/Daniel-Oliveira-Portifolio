# Site de Daniel Oliveira

Página única em Next.js. Todos os textos, links e fotos ficam em `src/conteudo.ts`.

- Ver no computador: `npm run dev` e abrir http://localhost:3000
- Tirar um case do ar: mudar `publicado` para `false` em `src/conteudo.ts`
- Testes: `npm test` (contas e textos) e `npm run e2e` (página no navegador)
- Endereço público: variável `NEXT_PUBLIC_SITE_URL`. Sem ela, usa o endereço da Vercel.
- Publicar no GitHub Pages: `npm run paginas` gera a pasta `publicar/`, que vai para a raiz do repositório
