# Portfólio — Victor Muniz

Site de portfólio pessoal minimalista em React + Vite para divulgação de serviços freelance de criação de landing pages.

## Como rodar localmente

```bash
npm install
npm run dev
```

Para gerar a build de produção:

```bash
npm run build
```

## Como editar o conteúdo

- **Dados de contato (nome, WhatsApp, e-mail, GitHub):** edite `src/config.js`.
- **Projetos do portfólio:** edite o array `projects` em `src/data/projects.js` (os 3 itens iniciais estão marcados com `isPlaceholder: true` e usam imagens em `public/images/`).
- **Textos das seções (Hero, Serviços, Processo, Sobre, Contato):** edite `src/data/content.js`.
- **Cores, fontes e espaçamentos:** edite as variáveis em `:root` no arquivo `src/styles/global.css`.
