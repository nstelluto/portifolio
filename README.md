# Portfólio — Stelluto Design

Portfólio de UI/UX Design e Programação. React + TypeScript + Vite, com animações em Framer Motion e rolagem suave com Lenis.

## Rodar localmente

```bash
npm install
npm run dev
```

## Editar o conteúdo

Todo o texto e os projetos ficam em [`src/data/content.ts`](src/data/content.ts):

- `profile`: nome, frase de apresentação, e-mail, links e habilidades (faixa animada).
- `designProjects`: projetos do Figma/Webflow. Para usar uma capa, coloque a imagem em `public/covers/` e preencha `cover: 'covers/nome.png'`. Sem capa, o card mostra um mockup com gradiente nas cores de `palette`.
- `codeProjects`: projetos de programação com link do repositório e, opcionalmente, `demo`.

## Publicar

O workflow em `.github/workflows/deploy.yml` publica no GitHub Pages a cada push na `main`.
Ative em **Settings → Pages → Source: GitHub Actions**. (GitHub Pages em repositório privado exige plano pago; torne o repo público ou use a Vercel/Netlify, que funcionam sem configuração extra.)
