# 🎸 Fabio Varela — Site Oficial (Tour 2K27)

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-d98a2b?style=for-the-badge&logo=github)](https://mauricio-g-oliveira.github.io/fabio-varela/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

Site oficial desenvolvido para o cantor e compositor sertanejo **Fabio Varela** (Tubarão/SC — 15 anos de carreira), reunindo discografia, lançamentos 2026, vídeos do YouTube, agenda de shows e **Área do Contratante** com redirecionamento direto para WhatsApp e redes sociais.

🌐 **Acesse online:** [https://mauricio-g-oliveira.github.io/fabio-varela/](https://mauricio-g-oliveira.github.io/fabio-varela/)

---

## ✨ Funcionalidades

- **Hero Cinematográfico** com logo oficial e fotografia recortada em alta qualidade sobre iluminação de palco.
- **Músicas em Destaque** com grid de 6 faixas (*Pode Ir*, *Fusca do Meu Vô*, *Queijo Curado*, *Adeus, Bye Bye*, *Quem Não Quer Sou Eu* e *Paixão Bonita*), filtro por categoria (`Todas`, `Sucessos`, `Lançamentos 2026`) e **modal de streaming**.
- **Biografia** baseada no Mídia Kit 2K27 e trajetória do **DVD 10 Anos**.
- **YouTube Oficial (`@fabiovarela-oficial`)** com cards dos principais vídeos e modal de reprodução.
- **Agenda & Área do Contratante** sem formulário de contato — atendimento direto via **WhatsApp**, **Instagram**, **TikTok**, **YouTube** e **Press Kit**.
- **Design Responsivo** otimizado para desktop, tablet e mobile.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** semântico e SEO/Open Graph
- **Tailwind CSS** (via CDN com tema customizado)
- **CSS3** (Glassmorphism, gradientes de palco, textura grain e animações)
- **JavaScript (ES6+)** modular com renderização dinâmica via configuração central
- **Google Fonts** (`Cinzel`, `Playfair Display`, `Plus Jakarta Sans`) & **Lucide Icons**

---

## 📁 Estrutura do Projeto

```text
fabio-varela/
├── index.html              # Estrutura principal e seções da página
├── css/
│   └── styles.css          # Estilos customizados e animações
├── js/
│   ├── config.js           # Configuração central (links, músicas, vídeos e agenda)
│   └── main.js             # Lógica de renderização, filtros e modais
├── assets/
│   └── images/             # Logo oficial, fotos do artista e capas das músicas
├── .nojekyll               # Desabilita processamento Jekyll no GitHub Pages
└── README.md
```

---

## ⚙️ Como Atualizar Links, Contatos ou Agenda

Toda a configuração de links e conteúdo fica centralizada em `js/config.js`:

- `OFFICIAL_LINKS.whatsappBooking` — Número oficial de shows e eventos.
- `OFFICIAL_LINKS.instagram`, `tiktok`, `youtubeChannel`, `spotifyArtist` — Perfis oficiais.
- `OFFICIAL_LINKS.pressKitPdf` — Link direto para download do Press Kit em PDF.
- `tourDates` — Datas, cidades e locais dos próximos shows.

---

## 📄 Licença

Projeto desenvolvido sob medida para **Fabio Varela**. Todos os direitos das imagens, músicas e marca pertencem ao artista.
