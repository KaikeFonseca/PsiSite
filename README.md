# PsiSite

Site público em Next.js. O conteúdo fica no próprio repositório, em `content/`, e é editado pelo painel em `/admin` (Sveltia CMS).

## Desenvolvimento

```bash
npm install
npm run dev
```

O site fica em `http://localhost:3000`.

## Conteúdo

- `content/home.json`: textos e fotos da página inicial
- `content/services.json`: serviços
- `content/posts/*.json`: posts do blog (`draft: true` esconde o post)
- `public/uploads/`: imagens enviadas pelo painel

Cada alteração salva no painel vira um commit na branch `master`, e a Vercel publica o site sozinha (leva cerca de 1 minuto).

Para editar localmente sem login, abra `http://localhost:3000/admin` no Chrome ou Edge e escolha **Work with Local Repository**, selecionando a pasta do projeto.

## Login do painel em produção

O login usa o GitHub. Configuração feita uma única vez:

1. No GitHub, vá em **Settings > Developer settings > OAuth Apps > New OAuth App**.
   - Homepage URL: `https://www.gigliollapsi.com`
   - Authorization callback URL: `https://www.gigliollapsi.com/api/callback`
2. Copie o Client ID e gere um Client Secret.
3. Na Vercel, configure as variáveis `GITHUB_CLIENT_ID` e `GITHUB_CLIENT_SECRET` e faça um novo deploy.
4. Quem for editar precisa de uma conta no GitHub com permissão de escrita no repositório.

## Validação

```bash
npm run build
```
