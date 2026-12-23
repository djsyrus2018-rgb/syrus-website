/**
 * SYRUS AKA 1996 — Portfolio UI Controller
 * Handles bilingual EN/MY switching, SoundCloud/Beatport/Social hub,
 * 2-per-page paginated Visuals gallery + Lightbox, Ventures (LUMINA Tickets,
 * SYRUS TV YouTube Playlist, Mixing Academy, EMC), Business Contacts, and Forms.
 */

(function () {
  "use strict";

  const content = window.SYRUS && window.SYRUS.content;
  if (!content) return;

  const STORAGE_KEY = "syrus_lang";
  let currentLang = readSavedLang();
  let currentGalleryPage = "1"; // "1" | "2" | "3" | "4" | "all"
  let lightboxIndex = -1;
  let lastFocusedEl = null;

  // Cached DOM references
  const headerEl = document.getElementById("site-header");
  const menuToggleBtn = document.getElementById("menu-toggle");
  const mobileDrawerEl = document.getElementById("mobile-drawer");

  const musicGridEl = document.getElementById("music-platforms-grid");
  const youtubeFeaturedEl = document.getElementById("youtube-featured");
  const socialsStripEl = document.getElementById("socials-strip");
  const galleryPagerEl = document.getElementById("gallery-pager");
  const galleryGridEl = document.getElementById("gallery-grid");
  const venturesContainerEl = document.getElementById("ventures-container");
  const creditsGridEl = document.getElementById("credits-grid");
  const aboutSpecsEl = document.getElementById("about-specs");
  const presskitGridEl = document.getElementById("presskit-grid");
  const socialListEl = document.getElementById("social-list");
  const businessContactsGridEl = document.getElementById("business-contacts-grid");
  const pressKitLink = document.getElementById("presskit-link");

  const bookingPhoneLink = document.getElementById("booking-phone-link");
  const bookingEmailLink = document.getElementById("booking-email-link");
  const mobilePhoneLink = document.getElementById("mobile-phone-link");
  const mobileEmailLink = document.getElementById("mobile-email-link");

  // Lightbox elements
  const lightboxEl = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightbox-backdrop");
  const lightboxCloseBtn = document.getElementById("lightbox-close");
  const lightboxPrevBtn = document.getElementById("lightbox-prev");
  const lightboxNextBtn = document.getElementById("lightbox-next");
  const lightboxImgEl = document.getElementById("lightbox-img");
  const lightboxCounterEl = document.getElementById("lightbox-counter");

  // Booking form elements
  const bookingForm = document.getElementById("booking-form");
  const formSubmitBtn = document.getElementById("form-submit-btn");
  const formErrorEl = document.getElementById("form-error");
  const formSuccessEl = document.getElementById("form-success");
  const formSuccessTitleEl = document.getElementById("form-success-title");
  const formSuccessBodyEl = document.getElementById("form-success-body");
  const formMailtoLink = document.getElementById("form-mailto-link");
  const formResetBtn = document.getElementById("form-reset-btn");

  // Ticket modal elements
  const ticketModalEl = document.getElementById("ticket-modal");
  const ticketBackdrop = document.getElementById("ticket-backdrop");
  const ticketCloseBtn = document.getElementById("ticket-close");
  const ticketForm = document.getElementById("ticket-form");
  const ticketErrorEl = document.getElementById("ticket-error");
  const ticketSuccessEl = document.getElementById("ticket-success");
  const ticketMailtoLink = document.getElementById("ticket-mailto-link");

  function readSavedLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === "my" || saved === "en" ? saved : "en";
    } catch {
      return "en";
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }

  function t(key) {
    const dict = content.i18n[currentLang] || content.i18n.en;
    return dict[key] !== undefined ? dict[key] : content.i18n.en[key] || "";
  }

  function pick(val) {
    if (val && typeof val === "object") {
      return val[currentLang] || val.en || "";
    }
    return val || "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getSocialIcon(id) {
    if (id === "youtube") {
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>`;
    }
    if (id === "tiktok") {
      return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.6a2.9 2.9 0 1 1-2-2.7V9.4a6.4 6.4 0 1 0 5.5 6.3V9.1a8.2 8.2 0 0 0 4.7 1.5V7.2a4.8 4.8 0 0 1-1-.5z"/></svg>`;
    }
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.3c-1.2 0-1.6.8-1.6 1.5V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z"/></svg>`;
  }

  /* ------------------------------------------------------------------------
     Renderers
     ------------------------------------------------------------------------ */

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang;
    document.title = t("metaTitle");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = t(key);
      if (val) el.setAttribute("placeholder", val);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    lightboxPrevBtn.setAttribute("aria-label", t("lightboxPrev"));
    lightboxNextBtn.setAttribute("aria-label", t("lightboxNext"));
  }

  function renderMusicAndSocials() {
    if (musicGridEl && Array.isArray(content.musicPlatforms)) {
      musicGridEl.innerHTML = content.musicPlatforms
        .map((item) => {
          const embedHtml =
            item.embedUrl && item.embedUrl.trim() !== ""
              ? `<div class="music-embed-wrap"><iframe src="${escapeHtml(
                  item.embedUrl
                )}" loading="lazy" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" title="${escapeHtml(
                  pick(item.title)
                )}"></iframe></div>`
              : "";

          return `
            <article class="music-card" data-accent="${escapeHtml(item.accent || "sky")}">
              <div class="music-card-top">
                <span class="music-platform mono">${escapeHtml(item.platform)} · ${escapeHtml(
            item.artist
          )}</span>
                <span class="music-badge mono">${escapeHtml(pick(item.badge))}</span>
              </div>
              <h3 class="music-card-title">${escapeHtml(pick(item.title))}</h3>
              <p class="music-card-desc">${escapeHtml(pick(item.desc))}</p>
              ${embedHtml}
              <div class="music-card-footer">
                <a
                  href="${escapeHtml(item.url)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-primary music-card-btn"
                >
                  <span>${escapeHtml(pick(item.cta))}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>`;
        })
        .join("");
    }

    if (youtubeFeaturedEl && content.featuredYoutube) {
      const yt = content.featuredYoutube;
      youtubeFeaturedEl.innerHTML = `
        <article class="yt-featured-card">
          <div class="yt-featured-header">
            <div class="yt-featured-meta">
              <span class="social-card-icon yt-header-icon" data-social="youtube">${getSocialIcon(
                "youtube"
              )}</span>
              <div>
                <span class="yt-featured-tag mono">${escapeHtml(pick(yt.tag))}</span>
                <h4 class="yt-featured-title">${escapeHtml(yt.title)}</h4>
              </div>
            </div>
            <a
              href="${escapeHtml(yt.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-ghost yt-watch-btn"
            >
              <span>${escapeHtml(pick(yt.cta))}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div class="yt-featured-frame">
            <iframe
              src="${escapeHtml(yt.embedUrl)}"
              title="${escapeHtml(yt.title)}"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
          </div>
        </article>`;
    }

    if (socialsStripEl && Array.isArray(content.socialLinks)) {
      socialsStripEl.innerHTML = content.socialLinks
        .map(
          (item) => `
          <a
            href="${escapeHtml(item.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="social-card"
          >
            <span class="social-card-icon" data-social="${escapeHtml(item.id)}">${getSocialIcon(
            item.id
          )}</span>
            <span class="social-card-meta">
              <span class="social-card-name">${escapeHtml(item.platform)}</span>
              <span class="social-card-handle mono">${escapeHtml(item.handle)}</span>
              ${
                item.note
                  ? `<span class="social-card-note">${escapeHtml(pick(item.note))}</span>`
                  : ""
              }
            </span>
            <span class="social-card-arrow" aria-hidden="true">↗</span>
          </a>`
        )
        .join("");
    }
  }

  function renderGalleryPager() {
    if (!galleryPagerEl) return;
    const perPage = content.photosPerPage || 2;
    const totalPages = Math.max(1, Math.ceil(content.photos.length / perPage));

    const buttons = [];
    buttons.push(
      `<button type="button" class="pager-btn${
        currentGalleryPage === "all" ? " is-active" : ""
      }" role="tab" aria-selected="${
        currentGalleryPage === "all"
      }" data-gallery-page="all">${escapeHtml(t("filterAll"))}</button>`
    );

    for (let i = 1; i <= totalPages; i += 1) {
      const pageKey = String(i);
      buttons.push(
        `<button type="button" class="pager-btn mono${
          currentGalleryPage === pageKey ? " is-active" : ""
        }" role="tab" aria-selected="${
          currentGalleryPage === pageKey
        }" data-gallery-page="${pageKey}">${i}</button>`
      );
    }

    galleryPagerEl.innerHTML = buttons.join("");
  }

  function renderGallery() {
    if (!galleryGridEl) return;
    renderGalleryPager();

    const perPage = content.photosPerPage || 2;
    let sliceItems;
    if (currentGalleryPage === "all") {
      sliceItems = content.photos.map((photo, globalIdx) => ({ photo, globalIdx }));
    } else {
      const pageNum = Math.max(1, Number(currentGalleryPage) || 1);
      const start = (pageNum - 1) * perPage;
      sliceItems = content.photos
        .slice(start, start + perPage)
        .map((photo, offset) => ({ photo, globalIdx: start + offset }));
    }

    galleryGridEl.classList.toggle("is-paged", currentGalleryPage !== "all");

    galleryGridEl.innerHTML = sliceItems
      .map(({ photo, globalIdx }) => {
        const alt = photo.alt || `SYRUS visual ${globalIdx + 1}`;
        return `
          <figure class="photo-card reveal is-visible" data-layout="${escapeHtml(photo.layout)}">
            <button
              type="button"
              class="photo-trigger"
              data-photo-global-index="${globalIdx}"
              aria-label="${escapeHtml(alt)}"
            >
              <div class="photo-frame">
                <img
                  src="${escapeHtml(photo.src)}"
                  alt="${escapeHtml(alt)}"
                  class="photo-img"
                  loading="lazy"
                  decoding="async"
                >
              </div>
            </button>
          </figure>`;
      })
      .join("");
  }

  function renderVentures() {
    if (!venturesContainerEl || !content.ventures) return;
    const { lumina, syrusTv, subVentures } = content.ventures;

    let ticketCtaHtml;
    if (lumina.externalTicketUrl && lumina.externalTicketUrl.trim() !== "") {
      ticketCtaHtml = `<a href="${escapeHtml(
        lumina.externalTicketUrl
      )}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${escapeHtml(
        pick(lumina.ticketBtn)
      )} ↗</a>`;
    } else if (lumina.ticketEnabled) {
      const phoneHref =
        lumina.ticketPhoneHref || `tel:${String(lumina.ticketPhone || "").replace(/\s+/g, "")}`;
      ticketCtaHtml = `<a href="${escapeHtml(phoneHref)}" class="btn btn-primary">${escapeHtml(
        pick(lumina.ticketBtn)
      )}</a>`;
    } else {
      ticketCtaHtml = `<button type="button" class="btn btn-disabled" disabled aria-disabled="true">${escapeHtml(
        pick(lumina.ticketBtn)
      )}</button>`;
    }

    const tvMediaHtml =
      syrusTv.youtubePlaylistId && syrusTv.youtubePlaylistId.trim() !== ""
        ? `<div class="tv-embed-wrap">
            <iframe
              src="https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(
                syrusTv.youtubePlaylistId.trim()
              )}&rel=0"
              title="SYRUS TV Travel Vlog Playlist"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
          </div>`
        : `<a href="${escapeHtml(
            syrusTv.playlistUrl
          )}" target="_blank" rel="noopener noreferrer" class="tv-preview-box">
            <img src="${escapeHtml(syrusTv.logo)}" alt="SYRUS TV Logo" class="tv-preview-logo">
            <span class="tv-play-pill mono">▶ YouTube Playlist</span>
          </a>`;

    const subCardsHtml = (subVentures || [])
      .map(
        (v) => `
        <article class="sub-venture-card">
          <div class="sub-venture-logo-box">
            <img src="${escapeHtml(v.logo)}" alt="${escapeHtml(v.name)} logo" class="sub-venture-logo">
          </div>
          <div class="sub-venture-body">
            <span class="venture-tag mono">${escapeHtml(pick(v.tag))}</span>
            <h3 class="sub-venture-title">${escapeHtml(v.name)}</h3>
            <p class="venture-desc">${escapeHtml(pick(v.desc))}</p>
            <a href="${escapeHtml(v.linkUrl)}" class="venture-inline-link mono">
              <span>${escapeHtml(t("viewContactBtn"))}</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </article>`
      )
      .join("");

    venturesContainerEl.innerHTML = `
      <div class="ventures-featured-grid">
        <article class="venture-card venture-lumina">
          <div class="venture-header">
            <div class="venture-logo-pad">
              <img src="${escapeHtml(lumina.logo)}" alt="LUMINA logo" class="venture-logo">
            </div>
            <div class="venture-heading-meta">
              <span class="venture-tag mono">${escapeHtml(pick(lumina.tag))}</span>
              <h3 class="venture-title">${escapeHtml(lumina.name)}</h3>
              <span class="venture-genres mono">${escapeHtml(lumina.genres)}</span>
            </div>
          </div>
          <p class="venture-desc">${escapeHtml(pick(lumina.desc))}</p>
          <div class="venture-footer">
            ${ticketCtaHtml}
            <span class="venture-note mono">${escapeHtml(pick(lumina.ticketNote))}</span>
          </div>
        </article>

        <article class="venture-card venture-tv">
          <div class="venture-tv-top">
            <span class="venture-tag mono">${escapeHtml(pick(syrusTv.tag))}</span>
            <h3 class="venture-title">${escapeHtml(syrusTv.name)}</h3>
            <p class="venture-desc">${escapeHtml(pick(syrusTv.desc))}</p>
          </div>
          ${tvMediaHtml}
          <div class="venture-footer">
            <a
              href="${escapeHtml(syrusTv.playlistUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-ghost"
            >
              <span>${escapeHtml(pick(syrusTv.cta))}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </div>

      <div class="sub-ventures-grid">
        ${subCardsHtml}
      </div>`;
  }

  function renderCredits() {
    if (!creditsGridEl || !content.credits) return;
    const c = content.credits;

    const buildList = (items) =>
      items
        .map(
          (name, idx) => `
          <li class="credit-item">
            <span class="credit-idx mono">${String(idx + 1).padStart(2, "0")}</span>
            <span class="credit-name">${escapeHtml(name)}</span>
          </li>`
        )
        .join("");

    creditsGridEl.innerHTML = `
      <div class="credits-col">
        <h3 class="credits-heading mono">${escapeHtml(pick(c.venuesHeading))}</h3>
        <ul class="credits-list">${buildList(c.venues)}</ul>
        <p class="credit-note">${escapeHtml(pick(c.venuesNote))}</p>
      </div>
      <div class="credits-col">
        <h3 class="credits-heading mono">${escapeHtml(pick(c.festivalsHeading))}</h3>
        <ul class="credits-list">${buildList(c.festivals)}</ul>
        <p class="credit-note">${escapeHtml(pick(c.festivalsNote))}</p>
      </div>`;
  }

  function renderAboutSpecs() {
    if (!aboutSpecsEl) return;
    const specs = t("aboutSpecs");
    if (!Array.isArray(specs)) return;

    aboutSpecsEl.innerHTML = specs
      .map(
        (spec) => `
        <div class="spec-row">
          <dt class="spec-label mono">${escapeHtml(spec.label)}</dt>
          <dd class="spec-value">${escapeHtml(spec.value)}</dd>
        </div>`
      )
      .join("");
  }

  function renderContactsAndSocials() {
    if (bookingPhoneLink) {
      bookingPhoneLink.textContent = content.bookingPhone;
      bookingPhoneLink.href =
        content.bookingPhoneHref || `tel:${content.bookingPhone.replace(/\s+/g, "")}`;
    }
    if (mobilePhoneLink) {
      mobilePhoneLink.textContent = content.bookingPhone;
      mobilePhoneLink.href =
        content.bookingPhoneHref || `tel:${content.bookingPhone.replace(/\s+/g, "")}`;
    }
    if (bookingEmailLink) {
      bookingEmailLink.textContent = content.bookingEmail;
      bookingEmailLink.href = `mailto:${content.bookingEmail}`;
    }
    if (mobileEmailLink) {
      mobileEmailLink.textContent = content.bookingEmail;
      mobileEmailLink.href = `mailto:${content.bookingEmail}`;
    }
    if (pressKitLink && content.pressKitUrl) {
      pressKitLink.href = content.pressKitUrl;
    }

    if (socialListEl) {
      socialListEl.innerHTML = content.socials
        .map(
          (item) => `
          <li>
            <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="social-link">
              <span>${escapeHtml(item.label)}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>`
        )
        .join("");
    }
  }

  function renderBusinessContacts() {
    if (!businessContactsGridEl || !Array.isArray(content.businessContacts)) return;

    businessContactsGridEl.innerHTML = content.businessContacts
      .map((biz) => {
        const phonesHtml = biz.phones
          .map(
            (p) => `
            <div class="biz-phone-row">
              <span class="biz-phone-label mono">${escapeHtml(pick(p.label))}</span>
              <a href="${escapeHtml(p.href)}" class="biz-phone-number">${escapeHtml(p.number)}</a>
            </div>`
          )
          .join("");

        return `
          <div class="business-card" id="${escapeHtml(biz.id)}">
            <div class="business-logo-wrap">
              <img src="${escapeHtml(biz.logo)}" alt="${escapeHtml(biz.name)}" class="business-logo">
            </div>
            <div class="business-phones">
              ${phonesHtml}
            </div>
          </div>`;
      })
      .join("");
  }

  function renderPressKit() {
    if (!presskitGridEl || !Array.isArray(content.pressKitDownloads)) return;

    presskitGridEl.innerHTML = content.pressKitDownloads
      .map(
        (item) => `
        <article class="presskit-card" data-accent="${escapeHtml(item.accent || "sky")}">
          <div class="presskit-card-top">
            <span class="music-platform mono">GOOGLE DRIVE</span>
            <span class="music-badge mono">${escapeHtml(pick(item.badge))}</span>
          </div>
          <h3 class="presskit-title">${escapeHtml(item.title)}</h3>
          <p class="presskit-desc">${escapeHtml(pick(item.desc))}</p>
          <div class="presskit-card-footer">
            <a
              href="${escapeHtml(item.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary presskit-dl-btn"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              <span>${escapeHtml(pick(item.cta))}</span>
            </a>
          </div>
        </article>`
      )
      .join("");
  }

  function renderAllDynamic() {
    renderMusicAndSocials();
    renderGallery();
    renderVentures();
    renderCredits();
    renderAboutSpecs();
    renderPressKit();
    renderBusinessContacts();
    if (lightboxIndex >= 0) {
      updateLightboxView();
    }
  }

  /* ------------------------------------------------------------------------
     Language Switching
     ------------------------------------------------------------------------ */

  function setLanguage(lang) {
    if (lang !== "en" && lang !== "my") return;
    if (lang === currentLang) return;
    currentLang = lang;
    saveLang(lang);
    applyStaticTranslations();
    renderAllDynamic();
  }

  /* ------------------------------------------------------------------------
     Lightbox Controller (browses all 8 photos smoothly)
     ------------------------------------------------------------------------ */

  function openLightbox(globalIndex) {
    if (globalIndex < 0 || globalIndex >= content.photos.length) return;
    lastFocusedEl = document.activeElement;
    lightboxIndex = globalIndex;
    updateLightboxView();
    lightboxEl.hidden = false;
    lightboxEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (lightboxIndex < 0) return;
    lightboxIndex = -1;
    lightboxEl.hidden = true;
    lightboxEl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function stepLightbox(delta) {
    if (lightboxIndex < 0 || content.photos.length === 0) return;
    lightboxIndex = (lightboxIndex + delta + content.photos.length) % content.photos.length;
    updateLightboxView();
  }

  function updateLightboxView() {
    const photo = content.photos[lightboxIndex];
    if (!photo) return;
    lightboxImgEl.src = photo.src;
    lightboxImgEl.alt = photo.alt || `SYRUS visual ${lightboxIndex + 1}`;
    lightboxCounterEl.textContent = `${String(lightboxIndex + 1).padStart(2, "0")} / ${String(
      content.photos.length
    ).padStart(2, "0")}`;
  }

  /* ------------------------------------------------------------------------
     LUMINA Ticket Modal Controller
     ------------------------------------------------------------------------ */

  function openTicketModal() {
    if (!ticketModalEl) return;
    lastFocusedEl = document.activeElement;
    ticketErrorEl.hidden = true;
    ticketSuccessEl.hidden = true;
    ticketForm.hidden = false;
    ticketForm.reset();
    ticketModalEl.hidden = false;
    ticketModalEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    ticketCloseBtn.focus();
  }

  function closeTicketModal() {
    if (!ticketModalEl || ticketModalEl.hidden) return;
    ticketModalEl.hidden = true;
    ticketModalEl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Mobile Drawer
     ------------------------------------------------------------------------ */

  function setDrawerOpen(isOpen) {
    mobileDrawerEl.classList.toggle("is-open", isOpen);
    mobileDrawerEl.setAttribute("aria-hidden", String(!isOpen));
    menuToggleBtn.classList.toggle("is-open", isOpen);
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("no-scroll", isOpen);
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal & Sticky Header
     ------------------------------------------------------------------------ */

  function initScrollBehavior() {
    const onScroll = () => {
      headerEl.classList.toggle("is-scrolled", window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
      revealEls.forEach((el) => {
        if (!el.classList.contains("is-visible")) {
          io.observe(el);
        }
      });
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */

  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLanguage(btn.getAttribute("data-lang"));
      });
    });

    menuToggleBtn.addEventListener("click", () => {
      const isOpen = mobileDrawerEl.classList.contains("is-open");
      setDrawerOpen(!isOpen);
    });

    mobileDrawerEl.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    // Gallery pagination (All | 1 | 2 | 3 | 4)
    galleryPagerEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gallery-page]");
      if (!btn) return;
      const page = btn.getAttribute("data-gallery-page");
      if (!page || page === currentGalleryPage) return;
      currentGalleryPage = page;
      renderGallery();
    });

    // Gallery lightbox open delegation
    galleryGridEl.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-photo-global-index]");
      if (!trigger) return;
      const idx = Number(trigger.getAttribute("data-photo-global-index"));
      openLightbox(idx);
    });

    // Lightbox controls
    lightboxCloseBtn.addEventListener("click", closeLightbox);
    lightboxBackdrop.addEventListener("click", closeLightbox);
    lightboxPrevBtn.addEventListener("click", () => stepLightbox(-1));
    lightboxNextBtn.addEventListener("click", () => stepLightbox(1));

    // LUMINA Ticket modal trigger delegation
    venturesContainerEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-ticket]");
      if (!btn) return;
      openTicketModal();
    });

    ticketCloseBtn.addEventListener("click", closeTicketModal);
    ticketBackdrop.addEventListener("click", closeTicketModal);

    if (ticketForm) {
      ticketForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = ticketForm.elements.name.value.trim();
        const phone = ticketForm.elements.phone.value.trim();
        const tier = ticketForm.elements.tier.value;
        const qty = ticketForm.elements.qty.value;

        if (!name || !phone) {
          ticketErrorEl.textContent = t("ticketErrorRequired");
          ticketErrorEl.hidden = false;
          return;
        }

        ticketErrorEl.hidden = true;
        const subject = encodeURIComponent(`[LUMINA Ticket Request] ${tier} x${qty} — ${name}`);
        const body = encodeURIComponent(
          `Event: LUMINA (Naypyidaw)\nTicket Tier: ${tier}\nQuantity: ${qty}\nName: ${name}\nPhone: ${phone}`
        );
        ticketMailtoLink.href = `mailto:${content.bookingEmail}?subject=${subject}&body=${body}`;
        ticketForm.hidden = true;
        ticketSuccessEl.hidden = false;
      });
    }

    // Global keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (lightboxIndex >= 0) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeLightbox();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepLightbox(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepLightbox(1);
        }
        return;
      }

      if (ticketModalEl && !ticketModalEl.hidden && e.key === "Escape") {
        e.preventDefault();
        closeTicketModal();
        return;
      }

      if (e.key === "Escape" && mobileDrawerEl.classList.contains("is-open")) {
        setDrawerOpen(false);
      }
    });

    // Booking form submission (direct Gmail delivery via FormSubmit AJAX)
    if (bookingForm) {
      bookingForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (bookingForm.elements._honey && bookingForm.elements._honey.value) {
          return;
        }

        const name = bookingForm.elements.name.value.trim();
        const email = bookingForm.elements.email.value.trim();
        const typeSelect = bookingForm.elements.type;
        const typeText = typeSelect.options[typeSelect.selectedIndex].text;
        const dateCity = bookingForm.elements.datecity.value.trim();
        const message = bookingForm.elements.message.value.trim();

        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (!name || !emailValid || !message) {
          formErrorEl.textContent = t("formErrorRequired");
          formErrorEl.hidden = false;
          return;
        }

        formErrorEl.hidden = true;

        const subjectText = `[SYRUS AKA 1996 Inquiry] ${typeText} — ${name}`;
        const bodyLines = [
          `Name: ${name}`,
          `Email: ${email}`,
          `Type: ${typeText}`,
          dateCity ? `Date & City: ${dateCity}` : "",
          "",
          message
        ].filter((line, idx, arr) => line !== "" || (idx > 0 && arr[idx - 1] !== ""));

        formMailtoLink.href = `mailto:${content.bookingEmail}?subject=${encodeURIComponent(
          subjectText
        )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

        if (formSubmitBtn) {
          formSubmitBtn.disabled = true;
          formSubmitBtn.textContent = t("formSending");
        }

        try {
          const endpoint =
            content.formEndpoint || `https://formsubmit.co/ajax/${content.bookingEmail}`;
          const res = await fetch(endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({
              name,
              email,
              _replyto: email,
              _subject: subjectText,
              inquiry_type: typeText,
              date_and_city: dateCity || "Not specified",
              message,
              _template: "table",
              _captcha: "false"
            })
          });

          let data = {};
          try {
            data = await res.json();
          } catch {
            data = {};
          }

          const isSuccess = res.ok && (data.success === "true" || data.success === true);
          const needsActivation =
            typeof data.message === "string" && /activat/i.test(data.message);

          if (isSuccess) {
            if (formSuccessTitleEl) formSuccessTitleEl.textContent = t("formSuccessTitle");
            if (formSuccessBodyEl) formSuccessBodyEl.textContent = t("formSuccessBody");
            formMailtoLink.hidden = true;
            bookingForm.hidden = true;
            formSuccessEl.hidden = false;
          } else if (needsActivation) {
            if (formSuccessTitleEl) formSuccessTitleEl.textContent = t("formActivationTitle");
            if (formSuccessBodyEl) formSuccessBodyEl.textContent = t("formActivationBody");
            formMailtoLink.hidden = false;
            bookingForm.hidden = true;
            formSuccessEl.hidden = false;
          } else {
            formErrorEl.textContent = t("formNetworkError");
            formErrorEl.hidden = false;
          }
        } catch {
          formErrorEl.textContent = t("formNetworkError");
          formErrorEl.hidden = false;
        } finally {
          if (formSubmitBtn) {
            formSubmitBtn.disabled = false;
            formSubmitBtn.textContent = t("formSubmit");
          }
        }
      });
    }

    if (formResetBtn) {
      formResetBtn.addEventListener("click", () => {
        bookingForm.reset();
        formSuccessEl.hidden = true;
        formErrorEl.hidden = true;
        formMailtoLink.hidden = false;
        bookingForm.hidden = false;
      });
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  applyStaticTranslations();
  renderContactsAndSocials();
  renderAllDynamic();
  bindEvents();
  initScrollBehavior();
})();
