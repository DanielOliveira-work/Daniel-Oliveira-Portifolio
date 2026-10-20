# Portfólio Daniel Oliveira

Portfólio estático em HTML, CSS e JavaScript, com versões em português e inglês.

## Páginas

- `index.html`: apresentação, tecnologias e acesso ao contato.
- `sobre.html`: biografia e galeria da experiência no Web Summit Rio 2026.
- `projetos.html`: galeria com três projetos e páginas de detalhes.
- `schedule.html`: contato pelo WhatsApp.

## Executar localmente

Na raiz do repositório:

```sh
python3 -m http.server 8000
```

Abra `http://localhost:8000`. Não há etapa de build nem dependências de JavaScript para instalar.

## Contato

O formulário valida o nome e abre uma conversa no WhatsApp com uma mensagem preenchida no idioma selecionado. A pessoa precisa enviar a mensagem no WhatsApp para concluir o contato. O site não confirma entrega e não armazena os dados do formulário nem usa EmailJS. Se o navegador bloquear a abertura, apresenta um link para continuar.

## Idiomas e temas

As traduções estão em `script.js`, associadas aos atributos `data-i18n`. Idioma e tema são salvos localmente no navegador; `preferences.js` aplica as preferências iniciais. O idioma também é restaurado ao retornar pelo histórico.

## Imagens e acessibilidade

As imagens usam WebP; os arquivos originais existentes são preservados. A galeria Web Summit tem fontes responsivas, dimensões explícitas, carregamento adiado e textos alternativos PT/EN. A foto exclusiva do painel possui uma derivada quadrada, separada da versão original.

A home ajusta tipografia e espaçamentos para mostrar seu conteúdo em desktops comuns. Janelas muito baixas, zoom e celulares pequenos podem rolar para manter a legibilidade. Animações e hover respeitam a preferência por movimento reduzido.

## Publicação

Publique a raiz do repositório como site estático. Não são necessárias chaves de API, variáveis de ambiente ou configuração de serviço de e-mail.

© 2026 Daniel Oliveira.
