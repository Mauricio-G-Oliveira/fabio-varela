/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL — SITE OFICIAL FABIO VARELA (TOUR 2K27)
 * ============================================================================
 * Links oficiais do artista integrados. Para atualizar datas de shows ou
 * adicionar o PDF do Press Kit, basta editar este arquivo.
 */

const OFFICIAL_LINKS = {
  whatsappBooking:
    "https://wa.me/5548996345060?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20or%C3%A7amento%20para%20show%20do%20Fabio%20Varela.",
  instagram:
    "https://www.instagram.com/fabiovarelaoficial?hvrq=MWV0ZGIwbXVzeDZ3MA%3D%3D&utm_source=qr",
  tiktok:
    "https://www.tiktok.com/@fabiovarelaoficial?_r=1&_t=ZS-9BJftGsAzBc",
  youtubeChannel:
    "https://youtube.com/@fabiovarela-oficial?si=YwqU4LW_Mb4TBELm",
  spotifyArtist:
    "https://open.spotify.com/artist/25B5GoSAcFVkjBPK8WlnI3?si=iPk6-ugiT6eWDIZsHMKVgw&utm_source=copy-link",
  appleMusicArtist: "https://music.apple.com/",
  deezerArtist: "https://www.deezer.com/",
  pressKitPdf:
    "https://wa.me/5548996345060?text=Ol%C3%A1!%20Gostaria%20de%20receber%20o%20Press%20Kit%202K27%20do%20Fabio%20Varela.",
};

window.SITE_CONFIG = {
  artist: {
    name: "Fabio Varela",
    monogram: "FV",
    tagline: "O novo nome do sertanejo",
    location: "Tubarão • Santa Catarina",
    careerYears: "15+",
    tourLabel: "TOUR 2K27 • MÍDIA KIT OFICIAL",
  },

  links: OFFICIAL_LINKS,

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
      spotifyUrl: OFFICIAL_LINKS.spotifyArtist,
      youtubeUrl: OFFICIAL_LINKS.youtubeChannel,
      appleUrl: OFFICIAL_LINKS.appleMusicArtist,
      deezerUrl: OFFICIAL_LINKS.deezerArtist,
    },
    {
      id: "fusca-do-meu-vo",
      number: "02",
      title: "Fusca do Meu Vô",
      subtitle: "Sucesso • Versão Remix",
      category: "sucessos",
      year: "Sucesso",
      cover: "assets/images/cover-fusca.jpg",
      spotifyUrl: OFFICIAL_LINKS.spotifyArtist,
      youtubeUrl: OFFICIAL_LINKS.youtubeChannel,
      appleUrl: OFFICIAL_LINKS.appleMusicArtist,
      deezerUrl: OFFICIAL_LINKS.deezerArtist,
    },
    {
      id: "queijo-curado",
      number: "03",
      title: "Queijo Curado",
      subtitle: "Single • Lançamento 2026",
      category: "lancamentos",
      year: "2026",
      cover: "assets/images/cover-queijo-curado.jpg",
      spotifyUrl: OFFICIAL_LINKS.spotifyArtist,
      youtubeUrl: OFFICIAL_LINKS.youtubeChannel,
      appleUrl: OFFICIAL_LINKS.appleMusicArtist,
      deezerUrl: OFFICIAL_LINKS.deezerArtist,
    },
    {
      id: "adeus-bye-bye",
      number: "04",
      title: "Adeus, Bye Bye",
      subtitle: "Single • Lançamento 2026",
      category: "lancamentos",
      year: "2026",
      cover: "assets/images/cover-adeus-bye-bye.jpg",
      spotifyUrl: OFFICIAL_LINKS.spotifyArtist,
      youtubeUrl: OFFICIAL_LINKS.youtubeChannel,
      appleUrl: OFFICIAL_LINKS.appleMusicArtist,
      deezerUrl: OFFICIAL_LINKS.deezerArtist,
    },
    {
      id: "quem-nao-quer-sou-eu",
      number: "05",
      title: "Quem Não Quer Sou Eu",
      subtitle: "Single • Lançamento 2026",
      category: "lancamentos",
      year: "2026",
      cover: "assets/images/cover-quem-nao-quer.jpg",
      spotifyUrl: OFFICIAL_LINKS.spotifyArtist,
      youtubeUrl: OFFICIAL_LINKS.youtubeChannel,
      appleUrl: OFFICIAL_LINKS.appleMusicArtist,
      deezerUrl: OFFICIAL_LINKS.deezerArtist,
    },
    {
      id: "paixao-bonita",
      number: "06",
      title: "Paixão Bonita",
      subtitle: "Single • Lançamento 2026",
      category: "lancamentos",
      year: "2026",
      cover: "assets/images/cover-paixao-bonita.jpg",
      spotifyUrl: OFFICIAL_LINKS.spotifyArtist,
      youtubeUrl: OFFICIAL_LINKS.youtubeChannel,
      appleUrl: OFFICIAL_LINKS.appleMusicArtist,
      deezerUrl: OFFICIAL_LINKS.deezerArtist,
    },
  ],

  // Vídeos em Destaque no YouTube (@fabiovarela-oficial)
  videos: [
    {
      id: "pra-que-brigar",
      title: "Pra Que Brigar / Fazer Amor Beijando",
      tag: "DVD 10 Anos",
      duration: "Ao Vivo",
      thumbnail: "assets/images/fabio-bio.png",
      youtubeEmbedId: "",
      youtubeUrl: OFFICIAL_LINKS.youtubeChannel,
    },
    {
      id: "fusca-remix",
      title: "Fusca do Meu Vô (Remix)",
      tag: "Clipe Oficial",
      duration: "Remix",
      thumbnail: "assets/images/fabio-contratante.png",
      youtubeEmbedId: "",
      youtubeUrl: OFFICIAL_LINKS.youtubeChannel,
    },
    {
      id: "pode-ir-dvd",
      title: "Pode Ir (DVD 10 Anos)",
      tag: "DVD 10 Anos",
      duration: "Ao Vivo",
      thumbnail: "assets/images/fabio-hero.png",
      youtubeEmbedId: "",
      youtubeUrl: OFFICIAL_LINKS.youtubeChannel,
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
