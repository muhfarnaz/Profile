/* ==========================================================================
   PORTFOLIO INTERACTIONS & RENDERING (js/main.js)
   ==========================================================================
   Reads PORTFOLIO_DATA from js/data.js and builds every section dynamically.
   No external libraries or build steps required.
   ========================================================================== */

(function () {
  "use strict";

  const data = typeof PORTFOLIO_DATA !== "undefined" ? PORTFOLIO_DATA : null;
  if (!data) return;

  /* === 1. SVG ICON LIBRARY === */
  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.84c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7"/><circle cx="8" cy="7.5" r="0.9" fill="currentColor" stroke="none"/><path d="M12 17v-7m0 2.5c0-1.5 1.2-2.5 2.7-2.5s2.3 1 2.3 2.7V17"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    brain:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.5a3 3 0 0 0-5.5 1.2A3 3 0 0 0 5 11.2 3 3 0 0 0 7.2 16a3 3 0 0 0 4.8 2V4.5Z"/><path d="M12 4.5a3 3 0 0 1 5.5 1.2A3 3 0 0 1 19 11.2a3 3 0 0 1-2.2 4.8 3 3 0 0 1-4.8 2"/><path d="M8.5 10h2M13.5 12h2M12 14v-3"/></svg>',
    python:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c-3.5 0-3 1.5-3 3v2h6v1H7.5C5.5 9 4 10.5 4 12.5S5.5 16 7.5 16H9v-2c0-1.5 1-2.5 2.5-2.5h4c1.5 0 2.5-1 2.5-2.5V6c0-1.5-.5-3-6-3Z"/><path d="M12 21c3.5 0 3-1.5 3-3v-2H9v-1h7.5c2 0 3.5-1.5 3.5-3.5S18.5 8 16.5 8H15v2c0 1.5-1 2.5-2.5 2.5h-4C7 12.5 6 13.5 6 15v3c0 1.5.5 3 6 3Z"/><circle cx="10.2" cy="5.8" r="0.7" fill="currentColor" stroke="none"/><circle cx="13.8" cy="18.2" r="0.7" fill="currentColor" stroke="none"/></svg>',
    code:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 9-4 3 4 3"/><path d="m16 9 4 3-4 3"/><path d="m14 6-4 12"/></svg>',
    design:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="9.5" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="14.5" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="14.5" r="1.2"/></svg>',
    terminal:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 4 4-4 4"/><path d="M12 16h7"/></svg>',
    react:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/></svg>',
    nextjs:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M9 16V8l7 9"/><path d="M15 8v5"/></svg>',
    tailwind:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 10c1.4-2.5 3.6-3.2 6-1.8 1.5.9 2.4 2.3 4.2 2.2 1.6-.1 2.8-.9 3.8-2.4"/><path d="M5 15c1.4-2.5 3.6-3.2 6-1.8 1.5.9 2.4 2.3 4.2 2.2 1.6-.1 2.8-.9 3.8-2.4"/></svg>',
    figma:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4H9a2.5 2.5 0 0 0 0 5h3V4Z"/><path d="M12 4h3a2.5 2.5 0 0 1 0 5h-3V4Z"/><path d="M12 9H9a2.5 2.5 0 0 0 0 5h3V9Z"/><circle cx="14.5" cy="11.5" r="2.5"/><path d="M12 14H9a2.5 2.5 0 1 0 3 2.4V14Z"/></svg>',
    git:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="12" r="2"/><path d="M6 8v8"/><path d="M8 6h3a3 3 0 0 1 3 3v1a2 2 0 0 0 2 2"/></svg>',
  };

  /* === 2. BUILT-IN DARK PROJECT ARTWORK (used when image is empty or fails to load) === */
  function getProjectArtwork(type) {
    switch (type) {
      case "eclipse":
        return `
          <svg viewBox="0 0 400 315" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <radialGradient id="ecBg" cx="56%" cy="38%" r="65%">
                <stop offset="0%" stop-color="#3c3a37"/>
                <stop offset="48%" stop-color="#171615"/>
                <stop offset="100%" stop-color="#070707"/>
              </radialGradient>
              <radialGradient id="ecSphere" cx="35%" cy="32%" r="72%">
                <stop offset="0%" stop-color="#2c2a27"/>
                <stop offset="58%" stop-color="#0a0a0a"/>
                <stop offset="100%" stop-color="#030303"/>
              </radialGradient>
              <linearGradient id="ecBeam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f2ede3" stop-opacity="0.9"/>
                <stop offset="62%" stop-color="#c9a36b" stop-opacity="0.5"/>
                <stop offset="100%" stop-color="#c9a36b" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <rect width="400" height="315" fill="url(#ecBg)"/>
            <rect x="0" y="242" width="400" height="73" fill="#080808"/>
            <line x1="0" y1="242" x2="400" y2="242" stroke="rgba(255,255,255,0.08)"/>
            <rect x="242" y="14" width="2" height="228" fill="url(#ecBeam)"/>
            <rect x="234" y="14" width="18" height="190" fill="url(#ecBeam)" opacity="0.14"/>
            <circle cx="196" cy="140" r="82" fill="url(#ecSphere)" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
            <path d="M126 178 C154 206, 210 218, 256 188" stroke="rgba(201,163,107,0.28)" stroke-width="1.2"/>
            <!-- Minimalist standing silhouette -->
            <circle cx="305" cy="196" r="7" fill="#060606"/>
            <path d="M294 206 L316 206 L320 258 L313 258 L311 292 L305 292 L303 252 L301 292 L295 292 L293 258 L289 258 Z" fill="#060606"/>
            <path d="M294 206 L316 206" stroke="rgba(255,255,255,0.24)" stroke-width="0.9"/>
          </svg>`;

      case "dashboard":
        return `
          <svg viewBox="0 0 400 315" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="400" height="315" fill="#0a0a0a"/>
            <g transform="translate(24, 34) rotate(-4 176 125)">
              <rect width="352" height="248" rx="12" fill="#121211" stroke="rgba(255,255,255,0.11)"/>
              <line x1="0" y1="34" x2="352" y2="34" stroke="rgba(255,255,255,0.06)"/>
              <circle cx="18" cy="17" r="3" fill="rgba(255,255,255,0.18)"/>
              <circle cx="30" cy="17" r="3" fill="rgba(255,255,255,0.12)"/>
              <rect x="20" y="54" width="72" height="44" rx="6" fill="#171715" stroke="rgba(255,255,255,0.07)"/>
              <rect x="104" y="54" width="72" height="44" rx="6" fill="#171715" stroke="rgba(255,255,255,0.07)"/>
              <rect x="188" y="54" width="72" height="44" rx="6" fill="#171715" stroke="rgba(201,163,107,0.28)"/>
              <rect x="272" y="54" width="60" height="44" rx="6" fill="#171715" stroke="rgba(255,255,255,0.07)"/>
              <circle cx="34" cy="70" r="6" fill="rgba(201,163,107,0.22)"/>
              <rect x="28" y="84" width="38" height="4" rx="2" fill="rgba(255,255,255,0.22)"/>
              <rect x="114" y="68" width="24" height="5" rx="2" fill="rgba(255,255,255,0.4)"/>
              <rect x="114" y="82" width="44" height="4" rx="2" fill="rgba(255,255,255,0.14)"/>
              <rect x="198" y="68" width="32" height="5" rx="2" fill="#c9a36b"/>
              <rect x="198" y="82" width="44" height="4" rx="2" fill="rgba(255,255,255,0.16)"/>
              <text x="20" y="130" fill="rgba(255,255,255,0.48)" font-family="DM Sans, sans-serif" font-size="11">Overview</text>
              <line x1="20" y1="214" x2="332" y2="214" stroke="rgba(255,255,255,0.06)"/>
              <rect x="24" y="186" width="16" height="28" rx="2" fill="rgba(255,255,255,0.12)"/>
              <rect x="52" y="170" width="16" height="44" rx="2" fill="rgba(255,255,255,0.18)"/>
              <rect x="80" y="178" width="16" height="36" rx="2" fill="rgba(255,255,255,0.13)"/>
              <rect x="108" y="156" width="16" height="58" rx="2" fill="rgba(201,163,107,0.45)"/>
              <rect x="136" y="164" width="16" height="50" rx="2" fill="rgba(255,255,255,0.2)"/>
              <rect x="164" y="148" width="16" height="66" rx="2" fill="rgba(201,163,107,0.68)"/>
              <rect x="192" y="160" width="16" height="54" rx="2" fill="rgba(255,255,255,0.18)"/>
              <rect x="220" y="140" width="16" height="74" rx="2" fill="rgba(201,163,107,0.85)"/>
              <path d="M24 184 C70 166, 120 156, 172 146 C220 138, 275 124, 330 116" stroke="rgba(201,163,107,0.55)" stroke-width="1.4" fill="none"/>
            </g>
          </svg>`;

      case "chat":
        return `
          <svg viewBox="0 0 400 315" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="400" height="315" fill="#090909"/>
            <!-- Left card -->
            <g transform="translate(18, 44) rotate(-5 95 110)">
              <rect width="186" height="222" rx="12" fill="#131312" stroke="rgba(255,255,255,0.09)"/>
              <text x="18" y="34" fill="rgba(255,255,255,0.38)" font-family="DM Sans, sans-serif" font-size="9" letter-spacing="1.4">CONVERSATION</text>
              <rect x="18" y="54" width="128" height="34" rx="7" fill="#1b1a18"/>
              <rect x="28" y="65" width="90" height="4" rx="2" fill="rgba(255,255,255,0.32)"/>
              <rect x="28" y="74" width="60" height="4" rx="2" fill="rgba(255,255,255,0.16)"/>
              <rect x="44" y="102" width="124" height="38" rx="7" fill="rgba(201,163,107,0.14)" stroke="rgba(201,163,107,0.28)"/>
              <rect x="56" y="114" width="92" height="4" rx="2" fill="rgba(201,163,107,0.7)"/>
              <rect x="56" y="124" width="68" height="4" rx="2" fill="rgba(255,255,255,0.24)"/>
              <rect x="18" y="156" width="136" height="26" rx="7" fill="#181817"/>
              <rect x="28" y="167" width="82" height="4" rx="2" fill="rgba(255,255,255,0.22)"/>
            </g>
            <!-- Right focal card -->
            <g transform="translate(194, 30) rotate(2 95 125)">
              <rect width="188" height="248" rx="12" fill="#141413" stroke="rgba(255,255,255,0.13)"/>
              <rect x="18" y="22" width="38" height="38" rx="10" fill="#1f1d1a" stroke="rgba(201,163,107,0.3)"/>
              <circle cx="37" cy="36" r="7" fill="rgba(255,255,255,0.28)"/>
              <path d="M26 52 C29 46, 45 46, 48 52" fill="rgba(255,255,255,0.24)"/>
              <text x="18" y="96" fill="rgba(255,255,255,0.38)" font-family="DM Sans, sans-serif" font-size="9" letter-spacing="1.2">DAILY SPEAKING</text>
              <text x="18" y="128" fill="#f3f0ea" font-family="Cormorant Garamond, serif" font-size="30">Practice</text>
              <line x1="18" y1="148" x2="170" y2="148" stroke="rgba(255,255,255,0.08)"/>
              <rect x="18" y="168" width="152" height="28" rx="6" fill="#1b1b19"/>
              <rect x="30" y="180" width="76" height="4" rx="2" fill="rgba(201,163,107,0.65)"/>
              <rect x="18" y="206" width="152" height="24" rx="6" fill="#181816"/>
              <rect x="30" y="216" width="58" height="4" rx="2" fill="rgba(255,255,255,0.2)"/>
            </g>
          </svg>`;

      case "nodes":
        return `
          <svg viewBox="0 0 400 315" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="400" height="315" fill="#090909"/>
            <g stroke="rgba(201,163,107,0.24)" stroke-width="1">
              <line x1="90" y1="90" x2="205" y2="145"/>
              <line x1="205" y1="145" x2="312" y2="86"/>
              <line x1="205" y1="145" x2="296" y2="226"/>
              <line x1="205" y1="145" x2="112" y2="228"/>
              <line x1="90" y1="90" x2="112" y2="228"/>
              <line x1="312" y1="86" x2="296" y2="226"/>
            </g>
            <circle cx="205" cy="145" r="46" stroke="rgba(255,255,255,0.06)" fill="rgba(201,163,107,0.05)"/>
            <circle cx="205" cy="145" r="10" fill="#c9a36b"/>
            <circle cx="90" cy="90" r="6" fill="#1a1a18" stroke="rgba(255,255,255,0.45)"/>
            <circle cx="312" cy="86" r="7" fill="#1a1a18" stroke="rgba(201,163,107,0.65)"/>
            <circle cx="296" cy="226" r="5" fill="#1a1a18" stroke="rgba(255,255,255,0.35)"/>
            <circle cx="112" cy="228" r="6" fill="#1a1a18" stroke="rgba(201,163,107,0.55)"/>
          </svg>`;

      case "pulse":
        return `
          <svg viewBox="0 0 400 315" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="400" height="315" fill="#090909"/>
            <g stroke="rgba(255,255,255,0.05)">
              <line x1="30" y1="78" x2="370" y2="78"/>
              <line x1="30" y1="138" x2="370" y2="138"/>
              <line x1="30" y1="198" x2="370" y2="198"/>
              <line x1="30" y1="258" x2="370" y2="258"/>
            </g>
            <path d="M24 220 C80 218, 108 168, 152 178 C192 186, 214 102, 256 122 C298 142, 326 88, 376 74" stroke="#c9a36b" stroke-width="2" fill="none"/>
            <path d="M24 220 C80 218, 108 168, 152 178 C192 186, 214 102, 256 122 C298 142, 326 88, 376 74 L376 268 L24 268 Z" fill="rgba(201,163,107,0.09)"/>
            <circle cx="256" cy="122" r="5" fill="#f3f0ea" stroke="#c9a36b" stroke-width="2"/>
          </svg>`;

      case "studio":
      default:
        return `
          <svg viewBox="0 0 400 315" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="400" height="315" fill="#090909"/>
            <rect x="44" y="46" width="312" height="222" rx="12" fill="#121211" stroke="rgba(255,255,255,0.1)"/>
            <line x1="168" y1="46" x2="168" y2="268" stroke="rgba(255,255,255,0.07)"/>
            <rect x="64" y="72" width="76" height="5" rx="2.5" fill="rgba(201,163,107,0.7)"/>
            <rect x="64" y="92" width="60" height="4" rx="2" fill="rgba(255,255,255,0.2)"/>
            <rect x="64" y="108" width="82" height="4" rx="2" fill="rgba(255,255,255,0.12)"/>
            <rect x="64" y="142" width="70" height="4" rx="2" fill="rgba(255,255,255,0.24)"/>
            <rect x="64" y="158" width="54" height="4" rx="2" fill="rgba(255,255,255,0.12)"/>
            <rect x="192" y="74" width="140" height="6" rx="3" fill="rgba(255,255,255,0.34)"/>
            <rect x="192" y="94" width="118" height="4" rx="2" fill="rgba(255,255,255,0.18)"/>
            <rect x="192" y="108" width="132" height="4" rx="2" fill="rgba(255,255,255,0.14)"/>
            <rect x="192" y="138" width="140" height="72" rx="8" fill="rgba(201,163,107,0.08)" stroke="rgba(201,163,107,0.26)"/>
            <rect x="208" y="158" width="94" height="4" rx="2" fill="#c9a36b"/>
            <rect x="208" y="172" width="108" height="4" rx="2" fill="rgba(255,255,255,0.24)"/>
            <rect x="208" y="186" width="72" height="4" rx="2" fill="rgba(255,255,255,0.16)"/>
          </svg>`;
    }
  }

  /* === 3. HELPER FUNCTIONS === */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatTwoDigits(num) {
    return String(num).padStart(2, "0");
  }

  function renderTitleLines(element, lines) {
    if (!element || !Array.isArray(lines)) return;
    element.innerHTML = lines.map((line) => `<span>${escapeHtml(line)}</span>`).join("");
  }

  function createProjectMediaHTML(project) {
    if (project.image && project.image.trim() !== "") {
      return `
        <img
          src="${escapeHtml(project.image)}"
          alt="${escapeHtml(project.title)} preview"
          loading="lazy"
          data-fallback="${escapeHtml(project.visualType || "studio")}"
        />`;
    }
    return getProjectArtwork(project.visualType || "studio");
  }

  function attachImageFallbacks(scope) {
    scope.querySelectorAll("img[data-fallback]").forEach((img) => {
      img.addEventListener("error", () => {
        const wrapper = document.createElement("div");
        wrapper.innerHTML = getProjectArtwork(img.dataset.fallback);
        const svg = wrapper.firstElementChild;
        if (svg) img.replaceWith(svg);
      });
    });
  }

  /* === 4. RENDER BRAND, NAV & SOCIALS === */
  function renderChrome() {
    document.title = `${data.brand.name} — Portfolio`;

    const brandLogo = document.getElementById("brandLogo");
    const connectBtn = document.getElementById("connectBtn");
    const mobileConnectBtn = document.getElementById("mobileConnectBtn");

    if (brandLogo) brandLogo.textContent = data.brand.monogram;
    if (connectBtn) {
      connectBtn.href = data.brand.connectHref;
      const label = connectBtn.querySelector(".connect-label");
      if (label) label.textContent = data.brand.connectText;
    }
    if (mobileConnectBtn) {
      mobileConnectBtn.href = data.brand.connectHref;
      const label = mobileConnectBtn.querySelector(".connect-label");
      if (label) label.textContent = data.brand.connectText;
    }

    const mainNav = document.getElementById("mainNav");
    const mobileNav = document.getElementById("mobileNav");
    const footerLinks = document.getElementById("footerLinks");

    if (mainNav) {
      mainNav.innerHTML = data.navLinks
        .map(
          (item, i) => `
          <a href="${escapeHtml(item.href)}" class="nav-link${i === 0 ? " active" : ""}" data-target="${escapeHtml(item.target)}">
            <span class="nav-num">${escapeHtml(item.number)}</span>${escapeHtml(item.label)}
          </a>`
        )
        .join("");
    }

    if (mobileNav) {
      mobileNav.innerHTML = data.navLinks
        .map(
          (item, i) => `
          <a href="${escapeHtml(item.href)}" class="mobile-nav-link${i === 0 ? " active" : ""}" data-target="${escapeHtml(item.target)}">
            <span class="nav-num">${escapeHtml(item.number)}</span>${escapeHtml(item.label)}
          </a>`
        )
        .join("");
    }

    if (footerLinks) {
      footerLinks.innerHTML = data.navLinks
        .map((item) => `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`)
        .join("");
    }

    const renderIconSocials = (container) => {
      if (!container) return;
      container.innerHTML = data.socials
        .map(
          (s) => `
          <a
            href="${escapeHtml(s.url)}"
            class="social-link"
            aria-label="${escapeHtml(s.ariaLabel || s.name)}"
            ${s.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'}
          >
            ${ICONS[s.icon] || ICONS.email}
          </a>`
        )
        .join("");
    };

    renderIconSocials(document.getElementById("heroSocials"));
    renderIconSocials(document.getElementById("mobileSocials"));

    const contactSocials = document.getElementById("contactSocials");
    if (contactSocials) {
      contactSocials.innerHTML = data.socials
        .map(
          (s) => `
          <a
            href="${escapeHtml(s.url)}"
            class="contact-social-link"
            ${s.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'}
          >
            ${ICONS[s.icon] || ICONS.email}
            <span>${escapeHtml(s.name)}</span>
          </a>`
        )
        .join("");
    }
  }

  /* === 5. RENDER HERO === */
  function renderHero() {
    document.getElementById("heroGreeting").textContent = data.brand.greeting;
    document.getElementById("heroName").textContent = data.brand.name;
    document.getElementById("heroTagline").textContent = data.brand.tagline;
    document.getElementById("heroIntro").textContent = data.brand.intro;
    document.getElementById("heroAside").textContent = data.brand.heroAside;

    const cta = document.getElementById("heroCta");
    if (cta) {
      cta.href = data.brand.ctaHref;
      const text = cta.querySelector(".link-text");
      if (text) text.textContent = data.brand.ctaText;
    }
  }

  /* === 6. RENDER PROJECTS & SLIDER === */
  let currentSlide = 0;

  function buildProjectCard(project, index) {
    return `
      <article class="project-card" data-project-index="${index}" tabindex="0" role="button" aria-label="View case study for ${escapeHtml(project.title)}">
        <span class="project-card-num">${escapeHtml(project.number || formatTwoDigits(index + 1))}</span>
        <div class="project-media">
          ${createProjectMediaHTML(project)}
        </div>
        <h3 class="project-title">${escapeHtml(project.title)}</h3>
        <p class="project-category">${escapeHtml(project.category)}</p>
        <p class="project-desc">${escapeHtml(project.description)}</p>
        <span class="project-card-link">
          <span>VIEW CASE STUDY</span>
          <span class="link-arrow" aria-hidden="true">&#8594;</span>
        </span>
      </article>`;
  }

  function getVisibleCount() {
    if (window.innerWidth <= 680) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
  }

  function updateSlider() {
    const track = document.getElementById("projectTrack");
    const counterCurrent = document.getElementById("counterCurrent");
    const counterTotal = document.getElementById("counterTotal");
    const prevBtn = document.getElementById("sliderPrev");
    const nextBtn = document.getElementById("sliderNext");

    if (!track || data.projects.length === 0) return;

    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, data.projects.length - visibleCount);
    currentSlide = Math.max(0, Math.min(currentSlide, maxIndex));

    const firstCard = track.querySelector(".project-card");
    if (firstCard) {
      const gap = 20;
      const step = firstCard.getBoundingClientRect().width + gap;
      track.style.transform = `translate3d(-${currentSlide * step}px, 0, 0)`;
    }

    if (counterCurrent) counterCurrent.textContent = formatTwoDigits(currentSlide + 1);
    if (counterTotal) counterTotal.textContent = formatTwoDigits(data.projects.length);
    if (prevBtn) prevBtn.disabled = currentSlide === 0;
    if (nextBtn) nextBtn.disabled = currentSlide >= maxIndex;
  }

  function renderWork() {
    document.getElementById("workNumber").textContent = data.workSection.number;
    renderTitleLines(document.getElementById("workTitle"), data.workSection.titleLines);
    document.getElementById("workDesc").textContent = data.workSection.description;

    const viewAllBtn = document.getElementById("viewAllProjectsBtn");
    if (viewAllBtn) {
      const text = viewAllBtn.querySelector(".link-text");
      if (text) text.textContent = data.workSection.viewAllText;
    }

    const track = document.getElementById("projectTrack");
    const allGrid = document.getElementById("allProjectsGrid");

    if (track) {
      track.innerHTML = data.projects.map(buildProjectCard).join("");
      attachImageFallbacks(track);
    }

    if (allGrid) {
      allGrid.innerHTML = data.projects.map(buildProjectCard).join("");
      attachImageFallbacks(allGrid);
    }

    updateSlider();
  }

  /* === 7. RENDER ABOUT ME === */
  function renderAbout() {
    document.getElementById("aboutNumber").textContent = data.about.number;
    renderTitleLines(document.getElementById("aboutTitle"), data.about.titleLines);
    document.getElementById("aboutBio").textContent = data.about.text;
    document.getElementById("aboutQuote").textContent = data.about.quote;
    document.getElementById("aboutQuoteAuthor").textContent = `— ${data.about.quoteAuthor}`;

    const photo = document.getElementById("aboutPhoto");
    if (photo) {
      photo.src = data.about.photo;
      photo.alt = data.about.photoAlt || data.brand.fullName;
    }

    const badgeTextPath = document.getElementById("badgeTextPath");
    if (badgeTextPath) {
      badgeTextPath.textContent = data.about.badgeText;
    }
  }

  /* === 8. RENDER SKILLS ORBIT & TOOLS LIST === */
  function renderSkillsAndTools() {
    document.getElementById("skillsNumber").textContent = data.skillsSection.number;
    renderTitleLines(document.getElementById("skillsTitle"), data.skillsSection.titleLines);
    document.getElementById("skillsDesc").textContent = data.skillsSection.description;
    document.getElementById("orbitCore").textContent = data.skillsSection.centerMonogram;

    const cta = document.getElementById("skillsCta");
    if (cta) {
      cta.href = data.skillsSection.ctaHref;
      const text = cta.querySelector(".link-text");
      if (text) text.textContent = data.skillsSection.ctaText;
    }

    const orbitNodes = document.getElementById("orbitNodes");
    const orbitDetail = document.getElementById("orbitDetail");

    if (orbitNodes) {
      // Elliptical radii as percentages matching .orbit-ring-2 and .orbit-ring-3
      const radii = {
        1: { rx: 19, ry: 22 },
        2: { rx: 33, ry: 35 },
        3: { rx: 45, ry: 45 },
      };

      orbitNodes.innerHTML = data.skills
        .map((skill, idx) => {
          const r = radii[skill.ring] || radii[3];
          const rad = ((skill.angle ?? idx * (360 / data.skills.length)) * Math.PI) / 180;
          const x = 50 + r.rx * Math.cos(rad);
          const y = 50 + r.ry * Math.sin(rad);

          return `
            <button
              type="button"
              class="orbit-node"
              style="left: ${x.toFixed(2)}%; top: ${y.toFixed(2)}%;"
              data-skill-index="${idx}"
              aria-label="${escapeHtml(skill.name)}: ${escapeHtml(skill.note)}"
            >
              <span class="orbit-node-icon">${ICONS[skill.icon] || ICONS.code}</span>
              <span class="orbit-label">${escapeHtml(skill.name)}</span>
            </button>`;
        })
        .join("");

      const defaultPrompt = "Hover or select a skill to explore focus areas.";
      const buttons = orbitNodes.querySelectorAll(".orbit-node");

      buttons.forEach((btn) => {
        const showNote = () => {
          buttons.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const skill = data.skills[Number(btn.dataset.skillIndex)];
          if (orbitDetail && skill) {
            orbitDetail.textContent = `${skill.name} — ${skill.note}`;
            orbitDetail.classList.add("active");
          }
        };

        btn.addEventListener("mouseenter", showNote);
        btn.addEventListener("focus", showNote);
        btn.addEventListener("click", showNote);
      });

      const stage = document.getElementById("orbitStage");
      if (stage) {
        stage.addEventListener("mouseleave", () => {
          buttons.forEach((b) => b.classList.remove("active"));
          if (orbitDetail) {
            orbitDetail.textContent = defaultPrompt;
            orbitDetail.classList.remove("active");
          }
        });
      }
    }

    const toolsList = document.getElementById("toolsList");
    if (toolsList) {
      toolsList.innerHTML = data.tools
        .map((tool) => {
          const level = Math.max(1, Math.min(4, Number(tool.level) || 1));
          const dots = Array.from({ length: 4 }, (_, i) =>
            `<span class="tool-dot${i < level ? " filled" : ""}"></span>`
          ).join("");

          return `
            <li class="tool-item">
              <div class="tool-identity">
                <span class="tool-icon">${ICONS[tool.icon] || ICONS.code}</span>
                <span class="tool-name">${escapeHtml(tool.name)}</span>
              </div>
              <div class="tool-dots" role="img" aria-label="Proficiency ${level} out of 4">
                ${dots}
              </div>
            </li>`;
        })
        .join("");
    }
  }

  /* === 9. RENDER JOURNEY TIMELINE === */
  function renderJourney() {
    document.getElementById("journeyNumber").textContent = data.journeySection.number;
    renderTitleLines(document.getElementById("journeyTitle"), data.journeySection.titleLines);
    document.getElementById("journeyDesc").textContent = data.journeySection.description;

    const list = document.getElementById("timelineList");
    if (list) {
      list.innerHTML = data.journey
        .map(
          (item) => `
          <article class="timeline-item reveal">
            <p class="timeline-period">${escapeHtml(item.period)}</p>
            <div class="timeline-content">
              <h3 class="timeline-role">${escapeHtml(item.role)}</h3>
              <p class="timeline-place">${escapeHtml(item.place)}</p>
              <p class="timeline-summary">${escapeHtml(item.summary)}</p>
            </div>
          </article>`
        )
        .join("");
    }
  }

  /* === 10. RENDER CONTACT & FOOTER === */
  function renderContactAndFooter() {
    document.getElementById("contactNumber").textContent = data.contact.number;
    renderTitleLines(document.getElementById("contactTitle"), data.contact.titleLines);
    document.getElementById("contactHeadline").textContent = data.contact.headline;
    document.getElementById("contactDesc").textContent = data.contact.description;

    const emailLink = document.getElementById("contactEmail");
    if (emailLink) {
      emailLink.href = `mailto:${data.contact.email}`;
      emailLink.textContent = data.contact.email;
    }

    document.getElementById("contactLocation").textContent = data.contact.location;
    document.getElementById("contactAvailability").textContent = data.contact.availability;
    document.getElementById("successTitle").textContent = data.contact.formSuccessTitle;
    document.getElementById("successText").textContent = data.contact.formSuccessText;

    document.getElementById("footerCopy").textContent = data.footer.copyright;
    const backToTop = document.getElementById("backToTop");
    if (backToTop) {
      const span = backToTop.querySelector("span");
      if (span) span.textContent = data.footer.backToTop;
    }
  }

  /* === 11. MODALS (CASE STUDY & ALL PROJECTS) === */
  let lastFocusedTrigger = null;

  function openModal(modalEl, triggerEl) {
    if (!modalEl) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    modalEl.hidden = false;
    document.body.classList.add("modal-open");
    const closeBtn = modalEl.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalEl) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    const anyOpen = document.querySelector(".modal-backdrop:not([hidden])");
    if (!anyOpen) {
      document.body.classList.remove("modal-open");
    }
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  function openCaseStudy(index, triggerEl) {
    const project = data.projects[index];
    if (!project) return;

    const modal = document.getElementById("caseStudyModal");
    const visual = document.getElementById("modalVisual");
    if (visual) {
      visual.innerHTML = createProjectMediaHTML(project);
      attachImageFallbacks(visual);
    }

    document.getElementById("modalMeta").textContent =
      `${project.number} · ${project.category} · ${project.year || ""}`.replace(/\s·\s$/, "");
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalOverview").textContent = project.overview || project.description;
    document.getElementById("modalRole").textContent = project.role || "Design & Development";
    document.getElementById("modalOutcome").textContent =
      project.outcome || "Delivered as a focused, functional product experience.";
    document.getElementById("modalStack").textContent = Array.isArray(project.stack)
      ? project.stack.join("  ·  ")
      : "";

    const liveLink = document.getElementById("modalLiveLink");
    const modalActions = liveLink?.closest(".modal-actions");
    const projectUrl = (project.link || project.repo || "").trim();
    if (liveLink) {
      if (projectUrl) {
        liveLink.href = projectUrl;
        liveLink.hidden = false;
        if (modalActions) modalActions.hidden = false;
      } else {
        liveLink.removeAttribute("href");
        liveLink.hidden = true;
        if (modalActions) modalActions.hidden = true;
      }
    }

    // Close all-projects modal if switching straight to a case study
    const allModal = document.getElementById("allProjectsModal");
    if (allModal && !allModal.hidden) allModal.hidden = true;

    openModal(modal, triggerEl);
  }

  function wireModalsAndCards() {
    const caseModal = document.getElementById("caseStudyModal");
    const allModal = document.getElementById("allProjectsModal");

    document.getElementById("modalClose")?.addEventListener("click", () => closeModal(caseModal));
    document.getElementById("allProjectsClose")?.addEventListener("click", () => closeModal(allModal));
    document.getElementById("viewAllProjectsBtn")?.addEventListener("click", (e) => {
      openModal(allModal, e.currentTarget);
    });

    [caseModal, allModal].forEach((modal) => {
      modal?.addEventListener("click", (e) => {
        if (e.target === modal) closeModal(modal);
      });
    });

    // Delegate clicks & keyboard activation on project cards
    document.addEventListener("click", (e) => {
      const card = e.target.closest(".project-card");
      if (!card) return;
      const idx = Number(card.dataset.projectIndex);
      if (!Number.isNaN(idx)) openCaseStudy(idx, card);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal(caseModal);
        closeModal(allModal);
        closeMobileMenu();
      }
      if ((e.key === "Enter" || e.key === " ") && e.target.classList?.contains("project-card")) {
        e.preventDefault();
        const idx = Number(e.target.dataset.projectIndex);
        if (!Number.isNaN(idx)) openCaseStudy(idx, e.target);
      }
    });
  }

  /* === 12. SLIDER EVENTS & TOUCH SWIPE === */
  function wireSlider() {
    const prevBtn = document.getElementById("sliderPrev");
    const nextBtn = document.getElementById("sliderNext");
    const viewport = document.getElementById("sliderViewport");

    prevBtn?.addEventListener("click", () => {
      currentSlide -= 1;
      updateSlider();
    });

    nextBtn?.addEventListener("click", () => {
      currentSlide += 1;
      updateSlider();
    });

    viewport?.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        currentSlide -= 1;
        updateSlider();
      } else if (e.key === "ArrowRight") {
        currentSlide += 1;
        updateSlider();
      }
    });

    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    viewport?.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );

    viewport?.addEventListener(
      "touchend",
      (e) => {
        touchEndX = e.changedTouches[0].clientX;
        const delta = touchStartX - touchEndX;
        if (Math.abs(delta) > 45) {
          currentSlide += delta > 0 ? 1 : -1;
          updateSlider();
        }
      },
      { passive: true }
    );

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updateSlider, 80);
    });
  }

  /* === 13. MOBILE MENU === */
  function closeMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("mobileMenu");
    if (!toggle || !menu) return;
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    menu.classList.remove("open");
    menu.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
  }

  function wireMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("mobileMenu");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");
      toggle.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      menu.setAttribute("aria-hidden", String(!isOpen));
      document.body.classList.toggle("menu-open", isOpen);
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });
  }

  /* === 14. CONTACT FORM & COPY EMAIL === */
  function wireContact() {
    const copyBtn = document.getElementById("copyEmailBtn");
    copyBtn?.addEventListener("click", async () => {
      const email = data.contact.email;
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      copyBtn.textContent = "COPIED";
      setTimeout(() => {
        copyBtn.textContent = "COPY";
      }, 1800);
    });

    const form = document.getElementById("contactForm");
    const errorEl = document.getElementById("formError");
    const successEl = document.getElementById("formSuccess");
    const submitBtn = document.getElementById("formSubmitBtn");
    const submitLabel = submitBtn?.querySelector(".link-text");
    const resetBtn = document.getElementById("resetFormBtn");
    const honeypotInput = document.getElementById("senderWebsite");

    const COOLDOWN_MS = 30000;
    const DEFAULT_BTN_TEXT = submitLabel ? submitLabel.textContent : "SEND MESSAGE";
    let lastSentAt = 0;
    let isSubmitting = false;

    const setSubmitting = (submitting) => {
      isSubmitting = submitting;
      if (submitBtn) submitBtn.disabled = submitting;
      if (submitLabel) {
        submitLabel.textContent = submitting ? "SENDING..." : DEFAULT_BTN_TEXT;
      }
    };

    const showSuccess = () => {
      errorEl.textContent = "";
      form.hidden = true;
      successEl.hidden = false;
    };

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      // Honeypot check: bots fill hidden fields — pretend success without sending
      if (honeypotInput && honeypotInput.value.trim() !== "") {
        showSuccess();
        return;
      }

      // Simple in-memory anti-spam cooldown (30 seconds after a successful send)
      const now = Date.now();
      if (lastSentAt > 0 && now - lastSentAt < COOLDOWN_MS) {
        const remaining = Math.ceil((COOLDOWN_MS - (now - lastSentAt)) / 1000);
        errorEl.textContent = `Please wait ${remaining} seconds before sending another message.`;
        return;
      }

      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      if (!name || !message) {
        errorEl.textContent = "Please fill out your name and message.";
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorEl.textContent = "Please enter a valid email address.";
        return;
      }
      if (name.length > 100 || email.length > 254 || message.length > 5000) {
        errorEl.textContent =
          "One of the fields exceeds the maximum length (name: 100, email: 254, message: 5000).";
        return;
      }

      const sb = data.supabase;
      if (!sb || !sb.url || !sb.publishableKey || !sb.table) {
        console.error("Supabase configuration is missing in PORTFOLIO_DATA.supabase.");
        errorEl.textContent = "Something went wrong. Please try again or email me directly.";
        return;
      }

      errorEl.textContent = "";
      setSubmitting(true);

      const payload = { name, message };
      if (email) {
        payload.email = email;
      }

      try {
        const endpoint = `${sb.url.replace(/\/+$/, "")}/rest/v1/${encodeURIComponent(sb.table)}`;
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            apikey: sb.publishableKey,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify(payload),
        });

        if (response.status === 201 || response.status === 204) {
          lastSentAt = Date.now();
          showSuccess();
        } else {
          const errText = await response.text().catch(() => "");
          console.error("Supabase contact form error:", response.status, errText);
          errorEl.textContent = "Something went wrong. Please try again or email me directly.";
        }
      } catch (err) {
        console.error("Supabase contact form network error:", err);
        errorEl.textContent = "Something went wrong. Please try again or email me directly.";
      } finally {
        setSubmitting(false);
      }
    });

    resetBtn?.addEventListener("click", () => {
      form.reset();
      errorEl.textContent = "";
      setSubmitting(false);
      form.hidden = false;
      successEl.hidden = true;
    });
  }

  /* === 15. SCROLL EFFECTS: HEADER, ACTIVE NAV, REVEALS & PARALLAX === */
  function wireScrollEffects() {
    const header = document.getElementById("siteHeader");
    const onScrollHeader = () => {
      if (!header) return;
      header.classList.toggle("scrolled", window.scrollY > 36);
    };
    window.addEventListener("scroll", onScrollHeader, { passive: true });
    onScrollHeader();

    // Reveal on scroll with IntersectionObserver
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("in-view"));
    }

    // Active nav link updates on scroll
    const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
    const sections = document.querySelectorAll("section[data-section]");
    const setActive = (target) => {
      // Map Skills section to JOURNEY link only after scrolling past About, otherwise keep ABOUT active
      const mapped = target === "skills" ? "about" : target;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.target === mapped);
      });
    };

    if ("IntersectionObserver" in window) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]) {
            setActive(visible[0].target.dataset.section);
          }
        },
        { threshold: [0.22, 0.45, 0.7], rootMargin: "-15% 0px -35% 0px" }
      );
      sections.forEach((section) => navObserver.observe(section));
    }

    // Subtle mouse parallax on hero silk ribbon (desktop only)
    const ribbon = document.getElementById("heroRibbon");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (ribbon && !prefersReduced && window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener(
        "mousemove",
        (e) => {
          if (window.scrollY > window.innerHeight) return;
          const x = (e.clientX / window.innerWidth - 0.5) * -18;
          const y = (e.clientY / window.innerHeight - 0.5) * -12;
          ribbon.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        },
        { passive: true }
      );
    }
  }

  /* === 16. INITIALIZE === */
  function init() {
    renderChrome();
    renderHero();
    renderWork();
    renderAbout();
    renderSkillsAndTools();
    renderJourney();
    renderContactAndFooter();
    wireModalsAndCards();
    wireSlider();
    wireMobileMenu();
    wireContact();
    wireScrollEffects();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
