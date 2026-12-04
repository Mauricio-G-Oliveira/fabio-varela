/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL — SITE OFICIAL FABIO VARELA (TOUR 2K27)
 * ============================================================================
 * Edite apenas este arquivo quando receber os links oficiais, telefone de
 * contratação, PDF do Press Kit e datas atualizadas da agenda.
 */

window.SITE_CONFIG = {
  artist: {
    name: "Fabio Varela",
    monogram: "FV",
    tagline: "O novo nome do sertanejo",
    location: "Tubarão • Santa Catarina",
    careerYears: "15+",
    tourLabel: "TOUR 2K27 • MÍDIA KIT OFICIAL",
  },

  // Links de Contato e Redes Sociais (Área do Contratante)
  links: {
    whatsappBooking:
      "https://wa.me/5548999999999?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20or%C3%A7amento%20para%20show%20do%20Fabio%20Varela.",
    instagram: "https://instagram.com/fabiovarelaoficial",
    tiktok: "https://tiktok.com/@fabiovarelaoficial",
    youtubeChannel: "https://youtube.com/@fabiovarela-oficial",
    spotifyArtist: "https://open.spotify.com/",
    appleMusicArtist: "https://music.apple.com/",
    deezerArtist: "https://www.deezer.com/",
    pressKitPdf: "#press-kit-indisponivel-ainda", // Substituir pelo link do Google Drive ou PDF em assets/
  },

  // Músicas em Destaque (Baseado no Mídia Kit 2K27)
  tracks: [
    {
      id: "pode-ir",
      number: "01",
      title: "Pode Ir",
      subtitle: "DVD 10 Anos • Sucesso",
      category: "sucessos",
      year: "DVD 10 Anos",
      cover: "assets/images/cover-pode-ir.jpg",
      spotifyUrl: "https://open.spotify.com/",
      youtubeUrl: "https://youtube.com/@fabiovarela-oficial",
      appleUrl: "https://music.apple.com/",
      deezerUrl: "https://www.deezer.com/",
    },
    {
      id: "fusca-do-meu-vo",
      number: "02",
      title: "Fusca do Meu Vô",
      subtitle: "Sucesso • Versão Remix",
      category: "sucessos",
      year: "Sucesso",
      cover: "assets/images/cover-fusca.jpg",
      spotifyUrl: "https://open.spotify.com/",
      youtubeUrl: "https://youtube.com/@fabiovarela-oficial",
      appleUrl: "https://music.apple.com/",
      deezerUrl: "https://www.deezer.com/",
    },
    {
      id: "queijo-curado",
      number: "03",
      title: "Queijo Curado",
      subtitle: "Single • Lançamento 2026",
      category: "lancamentos",
      year: "2026",
      cover: "assets/images/cover-queijo-curado.jpg",
      spotifyUrl: "https://open.spotify.com/",
      youtubeUrl: "https://youtube.com/@fabiovarela-oficial",
      appleUrl: "https://music.apple.com/",
      deezerUrl: "https://www.deezer.com/",
    },
    {
      id: "adeus-bye-bye",
      number: "04",
      title: "Adeus, Bye Bye",
      subtitle: "Single • Lançamento 2026",
      category: "lancamentos",
      year: "2026",
      cover: "assets/images/cover-adeus-bye-bye.jpg",
      spotifyUrl: "https://open.spotify.com/",
      youtubeUrl: "https://youtube.com/@fabiovarela-oficial",
      appleUrl: "https://music.apple.com/",
      deezerUrl: "https://www.deezer.com/",
    },
    {
      id: "quem-nao-quer-sou-eu",
      number: "05",
      title: "Quem Não Quer Sou Eu",
      subtitle: "Single • Lançamento 2026",
      category: "lancamentos",
      year: "2026",
      cover: "assets/images/cover-quem-nao-quer.jpg",
      spotifyUrl: "https://open.spotify.com/",
      youtubeUrl: "https://youtube.com/@fabiovarela-oficial",
      appleUrl: "https://music.apple.com/",
      deezerUrl: "https://www.deezer.com/",
    },
    {
      id: "paixao-bonita",
      number: "06",
      title: "Paixão Bonita",
      subtitle: "Single • Lançamento 2026",
      category: "lancamentos",
      year: "2026",
      cover: "assets/images/cover-paixao-bonita.jpg",
      spotifyUrl: "https://open.spotify.com/",
      youtubeUrl: "https://youtube.com/@fabiovarela-oficial",
      appleUrl: "https://music.apple.com/",
      deezerUrl: "https://www.deezer.com/",
    },
  ],

  // Vídeos em Destaque no YouTube (@fabiovarela-oficial)
  videos: [
    {
      id: "pra-que-brigar",
      title: "Pra Que Brigar / Fazer Amor Beijando",
      tag: "DVD 10 Anos",
      duration: "Ao Vivo",
      thumbnail: "assets/images/hero-stage.jpg",
      youtubeEmbedId: "", // Ex: "dQw4w9WgXcQ" (quando tiver o ID real do vídeo)
      youtubeUrl: "https://youtube.com/@fabiovarela-oficial",
    },
    {
      id: "fusca-remix",
      title: "Fusca do Meu Vô (Remix)",
      tag: "Clipe Oficial",
      duration: "Remix",
      thumbnail: "assets/images/cover-fusca.jpg",
      youtubeEmbedId: "",
      youtubeUrl: "https://youtube.com/@fabiovarela-oficial",
    },
    {
      id: "pode-ir-dvd",
      title: "Pode Ir (DVD 10 Anos)",
      tag: "DVD 10 Anos",
      duration: "Ao Vivo",
      thumbnail: "assets/images/cover-pode-ir.jpg",
      youtubeEmbedId: "",
      youtubeUrl: "https://youtube.com/@fabiovarela-oficial",
    },
  ],

  // Agenda de Shows (Exemplo editável — substitua pelas datas oficiais)
  tourDates: [
    {
      date: "12 DEZ",
      city: "Tubarão / SC",
      venue: "Arena Sul Catarinense • Especial 15 Anos",
      status: "Confirmado",
    },
    {
      date: "19 DEZ",
      city: "Florianópolis / SC",
      venue: "Pub & Lounge Beira-Mar",
      status: "Últimos Ingressos",
    },
    {
      date: "27 DEZ",
      city: "Criciúma / SC",
      venue: "Festival Verão Sertanejo",
      status: "Confirmado",
    },
    {
      date: "09 JAN",
      city: "São Paulo / SP",
      venue: "Villa Country Showcase 2K27",
      status: "Em Breve",
    },
  ],
};
