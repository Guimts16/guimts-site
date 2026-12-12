# Guimts — Site de vendas

Site estático (HTML + CSS + JS puro, sem build) para vender **bots para Discord**
(sob medida e pré-prontos) e **sites/landing pages para pequenos negócios**.

## Arquivos

| Arquivo      | O que é                                            |
|--------------|----------------------------------------------------|
| `index.html` | Página única com todas as seções                   |
| `styles.css` | Estilos (tema escuro + verde, responsivo)          |
| `script.js`  | Menu mobile, FAQ acordeão e animação de entrada    |
| `logo.png`   | Logo GT (também usado como favicon e imagem OG)    |
| `vercel.json`| Configuração mínima da Vercel                      |

## Antes de publicar — troque os placeholders

1. **Convite do Discord**: procure por `discord.gg/SEU-CONVITE` no `index.html`
   (são 3 lugares: topo, hero e CTA final) e troque pelo convite real do servidor.
2. **URL nas meta tags OG** (opcional): depois do deploy, ajuste `og:image`
   para a URL completa do domínio final, se quiser prévia perfeita ao compartilhar.

## Deploy na Vercel a partir do GitHub

1. Crie um repositório no GitHub (ex.: `guimts-site`) e suba estes arquivos:
   ```bash
   git init
   git add .
   git commit -m "Site Guimts"
   git branch -M main
   git remote add origin https://github.com/Guimts16/guimts-site.git
   git push -u origin main
   ```
2. Acesse [vercel.com](https://vercel.com), faça login com o GitHub e clique em
   **Add New → Project**.
3. Importe o repositório `guimts-site`.
4. Não precisa configurar nada: **Framework Preset = Other**, sem build command
   e sem output directory (é site estático puro).
5. Clique em **Deploy**. Em menos de um minuto o site estará no ar numa URL
   `*.vercel.app`.
6. (Opcional) Em **Settings → Domains**, conecte um domínio próprio.
   A partir daí, cada `git push` na branch `main` republica o site sozinho.

## Rodar localmente

É só abrir o `index.html` no navegador, ou servir a pasta:

```bash
npx serve .
```
