# Fabio Varela — Site Oficial (Tour 2K27)

Site oficial do cantor e compositor sertanejo **Fabio Varela**, desenvolvido em **HTML5, Tailwind CSS, CSS3 e JavaScript** (100% estático, pronto para **GitHub Pages**).

## Estrutura do Projeto

- `index.html` — Página principal responsiva com Hero, Músicas em Destaque, Biografia, YouTube Oficial, Agenda e Área do Contratante (sem formulário de contato).
- `css/styles.css` — Estilos customizados, tipografia editorial (`Cinzel`, `Playfair Display`, `Plus Jakarta Sans`), efeitos de iluminação e animações.
- `js/config.js` — **Arquivo central de configuração**: edite aqui todos os links (WhatsApp, Instagram, TikTok, YouTube, Spotify, Press Kit PDF), IDs dos vídeos e datas da agenda.
- `js/main.js` — Renderização dinâmica, filtros de músicas, modais interativos e animações de scroll.
- `assets/images/` — Imagens de palco, retrato e capas das músicas.

## Como atualizar os contatos e links

Abra o arquivo `js/config.js` e preencha:
1. `links.whatsappBooking` com o número oficial de contratação.
2. `links.instagram`, `links.tiktok`, `links.youtubeChannel` e links de streaming.
3. `links.pressKitPdf` com o link do PDF do Press Kit (ou arquivo na pasta `assets/`).
4. `tourDates` com as datas reais dos próximos shows.

## Como publicar no GitHub Pages

```bash
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git branch -M main
git push -u origin main
```

Depois, no GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/ (root)`)**.
