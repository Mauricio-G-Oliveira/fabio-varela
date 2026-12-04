/**
 * ============================================================================
 * FABIO VARELA — Main Application Script
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const config = window.SITE_CONFIG;
  if (!config) return;

  initNavbar();
  initMobileMenu();
  hydrateStaticLinks(config.links);
  renderTracks(config.tracks, "all");
  initTrackFilters(config.tracks);
  renderVideos(config.videos);
  renderTourDates(config.tourDates, config.links.whatsappBooking);
  initModals(config);
  initScrollReveal();

  if (window.lucide) {
    window.lucide.createIcons();
  }
});

/* --------------------------------------------------------------------------
   Navbar Scroll Effect
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 36) {
      navbar.classList.add("nav-scrolled");
    } else {
      navbar.classList.remove("nav-scrolled");
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   Mobile Menu Drawer
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (!toggleBtn || !mobileMenu) return;

  const closeMenu = () => {
    mobileMenu.classList.add("hidden");
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  toggleBtn.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.contains("hidden");
    mobileMenu.classList.toggle("hidden");
    toggleBtn.setAttribute("aria-expanded", String(isHidden));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

/* --------------------------------------------------------------------------
   Hydrate External Links from SITE_CONFIG.links
   -------------------------------------------------------------------------- */
function hydrateStaticLinks(links) {
  document.querySelectorAll("[data-config-link]").forEach((el) => {
    const key = el.getAttribute("data-config-link");
    if (key && links[key]) {
      el.setAttribute("href", links[key]);
      if (links[key].startsWith("http")) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    }
  });
}

/* --------------------------------------------------------------------------
   Render Featured Tracks Grid
   -------------------------------------------------------------------------- */
function renderTracks(tracks, filter = "all") {
  const grid = document.getElementById("tracks-grid");
  if (!grid) return;

  const filtered =
    filter === "all"
      ? tracks
      : tracks.filter((track) => track.category === filter);

  grid.innerHTML = filtered
    .map(
      (track, idx) => `
      <article
        class="track-card glass-panel rounded-2xl p-3.5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-amber-900/20 group"
        style="animation-delay: ${idx * 60}ms"
      >
        <div>
          <div class="relative aspect-square rounded-xl overflow-hidden bg-stone-900 mb-3.5">
            <img
              src="${track.cover}"
              alt="Capa da música ${track.title} — Fabio Varela"
              loading="lazy"
              class="track-cover w-full h-full object-cover transition-transform duration-500 ease-out"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"></div>
            <span class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-black/70 text-amber-300 border border-amber-500/30 backdrop-blur-sm">
              ${track.year}
            </span>
            <span class="absolute bottom-2.5 left-3 font-display text-2xl font-bold text-white/90 drop-shadow">
              ${track.number}.
            </span>
          </div>

          <h3 class="font-semibold text-base text-stone-100 leading-snug mb-1 group-hover:text-amber-300 transition-colors">
            ${track.title}
          </h3>
          <p class="text-xs text-stone-400 mb-4">${track.subtitle}</p>
        </div>

        <button
          type="button"
          data-track-id="${track.id}"
          class="open-track-modal w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-950/40 cursor-pointer"
        >
          <span class="w-4 h-4 rounded-full bg-stone-950 text-amber-400 flex items-center justify-center">
            <svg class="w-2.5 h-2.5 fill-current ml-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </span>
          Ouvir
        </button>
      </article>
    `
    )
    .join("");
}

/* --------------------------------------------------------------------------
   Track Category Filter Tabs
   -------------------------------------------------------------------------- */
function initTrackFilters(tracks) {
  const buttons = document.querySelectorAll(".track-filter-btn");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";

      buttons.forEach((b) => {
        b.classList.remove("bg-amber-500", "text-stone-950", "font-semibold");
        b.classList.add("text-stone-300", "hover:text-white", "bg-stone-900/70");
      });

      btn.classList.remove("text-stone-300", "hover:text-white", "bg-stone-900/70");
      btn.classList.add("bg-amber-500", "text-stone-950", "font-semibold");

      renderTracks(tracks, filter);
    });
  });
}

/* --------------------------------------------------------------------------
   Render YouTube Videos Section
   -------------------------------------------------------------------------- */
function renderVideos(videos) {
  const container = document.getElementById("youtube-grid");
  if (!container) return;

  container.innerHTML = videos
    .map(
      (video) => `
      <article class="glass-panel rounded-2xl overflow-hidden group transition-all duration-300 hover:-translate-y-1">
        <button
          type="button"
          data-video-id="${video.id}"
          class="open-video-modal relative block w-full aspect-video overflow-hidden bg-stone-950 text-left cursor-pointer"
        >
          <img
            src="assets/images/hero-stage.jpg"
            alt=""
            loading="lazy"
            class="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-amber-950/30"></div>
          <img
            src="${video.thumbnail}"
            alt="${video.title}"
            loading="lazy"
            class="relative z-10 w-full h-full object-contain object-top pt-2 transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)]"
          />
          <div class="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

          <!-- Play Button -->
          <div class="absolute inset-0 z-20 flex items-center justify-center">
            <div class="w-14 h-14 rounded-full bg-amber-500/95 text-stone-950 flex items-center justify-center shadow-2xl shadow-amber-500/30 transition-transform duration-300 group-hover:scale-110">
              <svg class="w-6 h-6 fill-current ml-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
          </div>

          <div class="absolute top-3 left-3 z-20 flex items-center gap-2">
            <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-black/75 text-amber-300 border border-amber-500/30">
              ${video.tag}
            </span>
          </div>
          <span class="absolute bottom-3 right-3 z-20 px-2 py-0.5 rounded bg-black/80 text-[11px] font-medium text-stone-200">
            ${video.duration}
          </span>
        </button>

        <div class="p-4 flex items-center justify-between gap-3">
          <div>
            <h3 class="font-semibold text-sm sm:text-base text-stone-100 group-hover:text-amber-300 transition-colors line-clamp-1">
              ${video.title}
            </h3>
            <p class="text-xs text-stone-400 mt-0.5">Fabio Varela • Oficial</p>
          </div>
          <a
            href="${video.youtubeUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="shrink-0 text-xs font-semibold text-amber-400 hover:text-amber-300 uppercase tracking-wider"
          >
            YouTube →
          </a>
        </div>
      </article>
    `
    )
    .join("");
}

/* --------------------------------------------------------------------------
   Render Tour Dates
   -------------------------------------------------------------------------- */
function renderTourDates(dates, whatsappUrl) {
  const list = document.getElementById("tour-dates-list");
  if (!list) return;

  list.innerHTML = dates
    .map(
      (show) => `
      <div class="flex items-center justify-between gap-4 py-3.5 border-b border-stone-800/80 last:border-b-0">
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-xl bg-amber-500/10 border border-amber-500/25 flex flex-col items-center justify-center shrink-0">
            <span class="text-xs font-bold text-amber-400 tracking-wider leading-none">${show.date.split(" ")[0]}</span>
            <span class="text-[10px] font-semibold text-stone-300 uppercase mt-1">${show.date.split(" ")[1] || ""}</span>
          </div>
          <div>
            <p class="font-semibold text-sm sm:text-base text-stone-100">${show.city}</p>
            <p class="text-xs text-stone-400 mt-0.5">${show.venue}</p>
          </div>
        </div>

        <a
          href="${whatsappUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="shrink-0 px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase border border-amber-500/30 text-amber-300 hover:bg-amber-500 hover:text-stone-950 transition-colors"
        >
          ${show.status}
        </a>
      </div>
    `
    )
    .join("");
}

/* --------------------------------------------------------------------------
   Interactive Modals (Track Streaming & YouTube Preview)
   -------------------------------------------------------------------------- */
function initModals(config) {
  const trackModal = document.getElementById("track-modal");
  const videoModal = document.getElementById("video-modal");

  // Track Modal Elements
  const modalCover = document.getElementById("modal-track-cover");
  const modalTitle = document.getElementById("modal-track-title");
  const modalSubtitle = document.getElementById("modal-track-subtitle");
  const modalSpotify = document.getElementById("modal-link-spotify");
  const modalYoutube = document.getElementById("modal-link-youtube");
  const modalApple = document.getElementById("modal-link-apple");
  const modalDeezer = document.getElementById("modal-link-deezer");

  // Video Modal Elements
  const modalVideoTitle = document.getElementById("modal-video-title");
  const modalVideoContainer = document.getElementById("modal-video-container");

  const openTrackModal = (track) => {
    if (!trackModal || !track) return;
    modalCover.src = track.cover;
    modalCover.alt = track.title;
    modalTitle.textContent = track.title;
    modalSubtitle.textContent = track.subtitle;
    modalSpotify.href = track.spotifyUrl;
    modalYoutube.href = track.youtubeUrl;
    modalApple.href = track.appleUrl;
    modalDeezer.href = track.deezerUrl;

    trackModal.classList.remove("hidden");
    trackModal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
  };

  const openVideoModal = (video) => {
    if (!videoModal || !video) return;
    modalVideoTitle.textContent = video.title;

    if (video.youtubeEmbedId) {
      modalVideoContainer.innerHTML = `
        <iframe
          class="w-full h-full"
          src="https://www.youtube.com/embed/${video.youtubeEmbedId}?autoplay=1"
          title="${video.title}"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      `;
    } else {
      modalVideoContainer.innerHTML = `
        <div class="relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-stone-950">
          <img src="${video.thumbnail}" alt="${video.title}" class="absolute inset-0 w-full h-full object-cover opacity-25" />
          <div class="relative z-10 max-w-md">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-3">
              Canal Oficial @fabiovarela-oficial
            </span>
            <h4 class="font-display text-xl sm:text-2xl font-bold text-white mb-2">${video.title}</h4>
            <p class="text-sm text-stone-300 mb-5">
              Espaço reservado para o player oficial do YouTube. Assim que o link do vídeo for adicionado, ele tocará diretamente aqui.
            </p>
            <a
              href="${video.youtubeUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Assistir no YouTube
            </a>
          </div>
        </div>
      `;
    }

    videoModal.classList.remove("hidden");
    videoModal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
  };

  const closeAllModals = () => {
    [trackModal, videoModal].forEach((modal) => {
      if (!modal) return;
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    });
    if (modalVideoContainer) modalVideoContainer.innerHTML = "";
    document.body.classList.remove("overflow-hidden");
  };

  // Delegate clicks for dynamic track & video buttons
  document.addEventListener("click", (e) => {
    const trackBtn = e.target.closest(".open-track-modal");
    if (trackBtn) {
      const id = trackBtn.getAttribute("data-track-id");
      const found = config.tracks.find((t) => t.id === id) || config.tracks[0];
      openTrackModal(found);
      return;
    }

    const videoBtn = e.target.closest(".open-video-modal");
    if (videoBtn) {
      const id = videoBtn.getAttribute("data-video-id");
      const found = config.videos.find((v) => v.id === id) || config.videos[0];
      openVideoModal(found);
      return;
    }

    if (
      e.target.closest(".close-modal-btn") ||
      e.target.classList.contains("modal-backdrop")
    ) {
      closeAllModals();
    }
  });

  // Hero / Header "Ouça Agora" trigger
  document.querySelectorAll(".trigger-listen-now").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openTrackModal(config.tracks[0]);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });
}

/* --------------------------------------------------------------------------
   Intersection Observer Scroll Reveal
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}
