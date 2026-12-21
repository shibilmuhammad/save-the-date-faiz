/**
 * Editorial Frame, Crest & Floral PNG Overlay Loader
 * -------------------------------------------------
 * Generates the Mughal scalloped arch, filigree crest, and diamond divider,
 * and mounts the supplied transparent floral corner PNG as clean, reusable
 * corner image overlays (no CSS or SVG flowers).
 */
(function () {
  function buildArchMarkup(idx) {
    const gradId = `goldBorderGrad-${idx}`;
    return `
      <svg class="arch-svg" viewBox="0 0 400 720" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#c9a563" />
            <stop offset="50%" stop-color="#b58d47" />
            <stop offset="100%" stop-color="#d2b174" />
          </linearGradient>
        </defs>

        <!-- Outer Mughal scalloped/ogee arch -->
        <path
          class="arch-path arch-path--outer"
          pathLength="1"
          d="M 200 18
             C 188 38, 160 44, 146 60
             C 138 69, 136 80, 126 88
             C 108 102, 72 108, 52 134
             C 38 152, 34 176, 34 204
             L 34 696
             Q 34 702, 40 702
             L 360 702
             Q 366 702, 366 696
             L 366 204
             C 366 176, 362 152, 348 134
             C 328 108, 292 102, 274 88
             C 264 80, 262 69, 254 60
             C 240 44, 212 38, 200 18 Z"
          fill="none"
          stroke="url(#${gradId})"
          stroke-width="1.25"
          vector-effect="non-scaling-stroke"
        />

        <!-- Inner parallel hairline arch -->
        <path
          class="arch-path arch-path--inner"
          pathLength="1"
          d="M 200 26
             C 189 44, 163 50, 150 65
             C 143 73, 141 83, 131 91
             C 113 105, 78 112, 59 137
             C 45 155, 41 178, 41 205
             L 41 689
             Q 41 695, 47 695
             L 353 695
             Q 359 695, 359 689
             L 359 205
             C 359 178, 355 155, 341 137
             C 322 112, 287 105, 269 91
             C 259 83, 257 73, 250 65
             C 237 50, 211 44, 200 26 Z"
          fill="none"
          stroke="#c59f5b"
          stroke-opacity="0.72"
          stroke-width="0.8"
          vector-effect="non-scaling-stroke"
        />
      </svg>
    `;
  }

  function buildCrestMarkup(idx) {
    const gradId = `crestGold-${idx}`;
    return `
      <svg class="crest-svg" viewBox="0 0 120 38" width="94" height="30" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="120" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#c49d56" />
            <stop offset="50%" stop-color="#dfb973" />
            <stop offset="100%" stop-color="#b48b44" />
          </linearGradient>
        </defs>
        <!-- Central finial lotus -->
        <path d="M60 4C63 10 66 15 60 22C54 15 57 10 60 4Z" fill="url(#${gradId})" />
        <circle cx="60" cy="2" r="1.4" fill="#c9a25c" />
        <!-- Inner petals -->
        <path d="M60 21C53 16 49 12 45 14C42 16 45 22 54 24" stroke="url(#${gradId})" stroke-width="1.35" stroke-linecap="round" />
        <path d="M60 21C67 16 71 12 75 14C78 16 75 22 66 24" stroke="url(#${gradId})" stroke-width="1.35" stroke-linecap="round" />
        <!-- Outer filigree scrolls -->
        <path d="M55 25C46 25 40 19 33 20C27 21 25 26 29 29C32 31 36 29 35 26" stroke="url(#${gradId})" stroke-width="1.2" stroke-linecap="round" />
        <path d="M65 25C74 25 80 19 87 20C93 21 95 26 91 29C88 31 84 29 85 26" stroke="url(#${gradId})" stroke-width="1.2" stroke-linecap="round" />
        <!-- Delicate outer leaves -->
        <path d="M27 28C21 28 16 26 12 29" stroke="url(#${gradId})" stroke-width="1" stroke-linecap="round" />
        <path d="M93 28C99 28 104 26 108 29" stroke="url(#${gradId})" stroke-width="1" stroke-linecap="round" />
        <circle cx="49" cy="9" r="1.1" fill="#c9a25c" />
        <circle cx="71" cy="9" r="1.1" fill="#c9a25c" />
        <circle cx="20" cy="24" r="1" fill="#c9a25c" />
        <circle cx="100" cy="24" r="1" fill="#c9a25c" />
        <!-- Base hairline -->
        <line x1="6" y1="33" x2="114" y2="33" stroke="#c59f5b" stroke-width="0.85" stroke-opacity="0.7" />
        <circle cx="60" cy="33" r="1.6" fill="#c59f5b" />
      </svg>
    `;
  }

  function buildDiamondsMarkup() {
    return `
      <svg class="diamonds-svg" viewBox="0 0 180 18" width="150" height="15" fill="none" aria-hidden="true">
        <line x1="8" y1="9" x2="64" y2="9" stroke="#c59f5b" stroke-width="0.8" stroke-opacity="0.65" />
        <line x1="116" y1="9" x2="172" y2="9" stroke="#c59f5b" stroke-width="0.8" stroke-opacity="0.65" />
        <circle cx="68" cy="9" r="1.5" fill="#8b2630" fill-opacity="0.75" />
        <path d="M77 9L80 5.8L83 9L80 12.2Z" fill="#c59f5b" />
        <path d="M90 3.5L95 9L90 14.5L85 9Z" fill="#7d1620" />
        <path d="M97 9L100 5.8L103 9L100 12.2Z" fill="#c59f5b" />
        <circle cx="112" cy="9" r="1.5" fill="#8b2630" fill-opacity="0.75" />
      </svg>
    `;
  }

  const CORNER_DIMENSIONS = {
    "top-left": { width: 396, height: 359 },
    "top-right": { width: 343, height: 346 },
    "bottom-left": { width: 274, height: 376 },
    "bottom-right": { width: 285, height: 392 },
  };

  function buildFloralCornersMarkup(defaultAsset, cornerAssets, corners, isLazy) {
    const loadingAttr = isLazy ? "lazy" : "eager";
    return corners
      .map((corner) => {
        const src = (cornerAssets && cornerAssets[corner]) || defaultAsset;
        const encodedSrc = encodeURI(src);
        const dims = CORNER_DIMENSIONS[corner] || { width: 360, height: 360 };
        return `
          <div class="floral-corner floral-corner--${corner}" aria-hidden="true">
            <img
              class="floral-corner__img"
              src="${encodedSrc}"
              width="${dims.width}"
              height="${dims.height}"
              alt=""
              loading="${loadingAttr}"
              decoding="async"
            />
          </div>
        `;
      })
      .join("");
  }

  function initArtwork() {
    document.querySelectorAll("[data-arch]").forEach((el, idx) => {
      el.innerHTML = buildArchMarkup(idx);
    });
    document.querySelectorAll("[data-crest]").forEach((el, idx) => {
      el.innerHTML = buildCrestMarkup(idx);
    });
    document.querySelectorAll("[data-diamonds]").forEach((el) => {
      el.innerHTML = buildDiamondsMarkup();
    });

    const floralsCfg = (typeof WEDDING_CONFIG !== "undefined" && WEDDING_CONFIG.florals) || {};
    const defaultAsset = floralsCfg.asset || "assets/media/florals/top-left.webp";
    const cornerAssets = floralsCfg.cornerAssets || {};
    const defaultCorners = Array.isArray(floralsCfg.corners)
      ? floralsCfg.corners
      : ["top-left", "top-right", "bottom-left", "bottom-right"];

    document.querySelectorAll("[data-florals]").forEach((el) => {
      const role = el.getAttribute("data-florals") || "cover";
      const customCorners = el.getAttribute("data-floral-corners");
      const corners = customCorners
        ? customCorners.split(",").map((c) => c.trim()).filter(Boolean)
        : defaultCorners;
      const isLazy = role !== "cover";
      el.innerHTML = buildFloralCornersMarkup(defaultAsset, cornerAssets, corners, isLazy);
    });
  }

  window.WeddingArtwork = { init: initArtwork };
})();
