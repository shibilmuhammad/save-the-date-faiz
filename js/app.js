/**
 * Wedding Invitation App
 * ----------------------
 * Binds configuration data, mounts SVG artwork, manages couple photo placeholders,
 * handles scroll reveals, and renders subtle falling burgundy petals.
 */
(function () {
  document.documentElement.classList.add("has-motion");

  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
  }

  function bindDataFromConfig(config) {
    if (config.pageTitle) {
      document.title = config.pageTitle;
    }

    const enrichedConfig = {
      ...config,
      venue: {
        ...config.venue,
        addressUpper: (config.venue.address || "").toUpperCase(),
      },
    };

    document.querySelectorAll("[data-bind]").forEach((el) => {
      const value = getNestedValue(enrichedConfig, el.getAttribute("data-bind"));
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-bind-href]").forEach((el) => {
      const value = getNestedValue(enrichedConfig, el.getAttribute("data-bind-href"));
      if (typeof value === "string" && value.trim()) {
        el.setAttribute("href", value);
      }
    });

    document.querySelectorAll("[data-bind-src]").forEach((el) => {
      const value = getNestedValue(enrichedConfig, el.getAttribute("data-bind-src"));
      if (typeof value === "string" && value.trim()) {
        if (el.hasAttribute("data-lazy-iframe")) {
          el.setAttribute("data-src", value);
        } else {
          el.setAttribute("src", value);
        }
      }
    });

    const closingPairsEl = document.querySelector("[data-bind-closing-pairs]");
    if (closingPairsEl && config.couple && Array.isArray(config.couple.pairs)) {
      closingPairsEl.innerHTML = "";
      config.couple.pairs.forEach((pair) => {
        const span = document.createElement("span");
        span.className = "closing-names__pair";
        span.textContent = `${pair.groom} & ${pair.bride}`;
        closingPairsEl.appendChild(span);
      });
    }

    document.querySelectorAll("[data-bind-pairs]").forEach((container) => {
      const pairs = getNestedValue(enrichedConfig, container.getAttribute("data-bind-pairs"));
      if (!Array.isArray(pairs) || pairs.length === 0) return;

      const isCard = container.classList.contains("cordial-names__list");
      container.innerHTML = "";

      pairs.forEach((pair, idx) => {
        if (idx > 0) {
          const divider = document.createElement("div");
          divider.className = isCard ? "cordial-heart-divider" : "pairs-divider";
          divider.setAttribute("aria-hidden", "true");
          divider.innerHTML = isCard
            ? `<span class="cordial-heart-divider__line"></span>
               <span class="cordial-heart-divider__heart">&#9825;</span>
               <span class="cordial-heart-divider__line"></span>`
            : `<span class="pairs-divider__line"></span>
               <span class="pairs-divider__diamond"></span>
               <span class="pairs-divider__line"></span>`;
          container.appendChild(divider);
        }

        const row = document.createElement("div");
        row.className = isCard ? "couple-pair couple-pair--card" : "couple-pair";

        const groomSpan = document.createElement("span");
        groomSpan.className = "name-item";
        groomSpan.textContent = pair.groom;

        const ampSpan = document.createElement("span");
        ampSpan.className = "pair-amp";
        ampSpan.setAttribute("aria-hidden", "true");
        ampSpan.textContent = "&";

        const brideSpan = document.createElement("span");
        brideSpan.className = "name-item";
        brideSpan.textContent = pair.bride;

        row.appendChild(groomSpan);
        row.appendChild(ampSpan);
        row.appendChild(brideSpan);
        container.appendChild(row);
      });
    });

    document.querySelectorAll("[data-bind-list]").forEach((container) => {
      const list = getNestedValue(enrichedConfig, container.getAttribute("data-bind-list"));
      if (Array.isArray(list) && list.length > 0) {
        container.innerHTML = "";
        list.forEach((name) => {
          const span = document.createElement("span");
          span.className = "name-item";
          span.textContent = name;
          container.appendChild(span);
        });
      }
    });

    const contactList = document.querySelector("[data-contact-list]");
    const contactCfg = config.cards && config.cards.contact;
    if (contactList && contactCfg) {
      contactList.innerHTML = "";

      if (Array.isArray(contactCfg.phones)) {
        contactCfg.phones.forEach((phone) => {
          const row = document.createElement("div");
          row.className = "contact-row";

          const info = document.createElement("div");
          info.className = "contact-row__info";

          const val = document.createElement("span");
          val.className = "contact-row__value";
          val.textContent = phone.display;

          const sub = document.createElement("span");
          sub.className = "contact-row__sub";
          sub.textContent = phone.subtitle || "FOR ANY ENQUIRIES";

          info.appendChild(val);
          info.appendChild(sub);

          const link = document.createElement("a");
          link.className = "contact-btn contact-btn--burgundy";
          link.href = `tel:${phone.tel}`;
          link.textContent = "CALL →";

          row.appendChild(info);
          row.appendChild(link);
          contactList.appendChild(row);
        });
      }

      if (contactCfg.whatsapp && contactCfg.whatsapp.number) {
        const wa = contactCfg.whatsapp;
        const row = document.createElement("div");
        row.className = "contact-row";

        const info = document.createElement("div");
        info.className = "contact-row__info";

        const val = document.createElement("span");
        val.className = "contact-row__value";
        val.textContent = wa.title || "WhatsApp";

        const sub = document.createElement("span");
        sub.className = "contact-row__sub";
        sub.textContent = wa.subtitle || "SEND YOUR WISHES & DUAS";

        info.appendChild(val);
        info.appendChild(sub);

        const link = document.createElement("a");
        link.className = "contact-btn contact-btn--gold";
        link.href = `https://wa.me/${wa.number}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = wa.buttonLabel || "MESSAGE →";

        row.appendChild(info);
        row.appendChild(link);
        contactList.appendChild(row);
      }
    }
  }

  function renderCoupleSlots(config) {
    const mode = config.photos && config.photos.mode === "cutout" ? "cutout" : "framed";

    document.querySelectorAll("[data-couple-slot]").forEach((slot) => {
      const key = slot.getAttribute("data-couple-slot");
      const photoCfg = config.photos && config.photos[key];

      if (photoCfg && photoCfg.src && photoCfg.src.trim()) {
        slot.classList.toggle("couple-slot--cutout", mode === "cutout");
        const img = document.createElement("img");
        img.src = encodeURI(photoCfg.src);
        img.alt = photoCfg.alt || "Couple photo";
        img.width = 480;
        img.height = 528;
        img.loading = key === "page1" ? "eager" : "lazy";
        img.decoding = "async";
        img.className = `couple-photo couple-photo--${mode}`;
        slot.innerHTML = "";
        slot.appendChild(img);
        return;
      }

      const label = (photoCfg && photoCfg.placeholderLabel) || "Couple Photo";
      const hint = (photoCfg && photoCfg.placeholderHint) || "Add image in config.js";

      slot.innerHTML = `
        <div class="couple-placeholder" role="img" aria-label="${label} placeholder">
          <svg class="couple-placeholder__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" stroke-width="1.35" />
            <circle cx="9" cy="10" r="1.8" stroke="currentColor" stroke-width="1.25" />
            <path d="M5.5 17.5L10.5 13L14 16L16.5 14L19 17.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span class="couple-placeholder__title">${label}</span>
          <span class="couple-placeholder__hint">${hint}</span>
        </div>
      `;
    });
  }

  function prepareMotionTypography() {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    // Comfortable line-by-line stagger for editorial paragraphs & lead lines
    document.querySelectorAll('[data-anim="lines"]').forEach((block) => {
      const existingLines = block.querySelectorAll(".lead-line");
      if (existingLines.length > 0) {
        existingLines.forEach((line, idx) => {
          line.style.setProperty("--line-i", String(idx));
        });
        return;
      }

      const raw = (block.textContent || "").trim();
      if (!raw || raw.length < 28) return;

      const words = raw.split(/\s+/);
      const targetLines = words.length > 14 ? 3 : 2;
      const chunkSize = Math.ceil(words.length / targetLines);
      block.setAttribute("aria-label", raw);
      block.textContent = "";

      for (let i = 0; i < targetLines; i++) {
        const slice = words.slice(i * chunkSize, (i + 1) * chunkSize).join(" ");
        if (!slice) continue;
        const span = document.createElement("span");
        span.className = "line-item";
        span.setAttribute("aria-hidden", "true");
        span.style.setProperty("--line-i", String(i));
        span.textContent = slice;
        block.appendChild(span);
      }
    });
  }

  /**
   * 5-Phase Cinematic Couple-Name Reveal
   * 1. Anticipation: fine champagne-gold dust appears around future name region
   * 2. Particle assembly: motes drift along organic curves onto letter contours
   * 3. Name reveal: serif names emerge with blur-to-sharp, fade, scale & stagger
   * 4. Gold reflection: single light sweep across settled names
   * 5. Finishing: reveal decorative divider beneath/between couples
   */
  function runCoupleReveal(stage) {
    if (!stage || stage.dataset.coupleAnimated === "1") return;
    stage.dataset.coupleAnimated = "1";

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = stage.querySelector("[data-couple-particles]");

    if (prefersReduced || !canvas) {
      stage.classList.add("is-names-visible", "is-finished");
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      stage.classList.add("is-names-visible", "is-finished");
      return;
    }

    function sampleLetterTargets() {
      const cRect = canvas.getBoundingClientRect();
      const w = Math.max(120, Math.round(cRect.width));
      const h = Math.max(90, Math.round(cRect.height));
      canvas.width = w;
      canvas.height = h;

      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      if (!octx) return [];

      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillStyle = "#ffffff";

      const spans = stage.querySelectorAll(".couple-pair > span");
      spans.forEach((span) => {
        const sRect = span.getBoundingClientRect();
        if (sRect.width === 0 || sRect.height === 0) return;
        const style = window.getComputedStyle(span);
        octx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        const cx = sRect.left - cRect.left + sRect.width / 2;
        const cy = sRect.top - cRect.top + sRect.height / 2;
        octx.fillText((span.textContent || "").trim(), cx, cy);
      });

      const data = octx.getImageData(0, 0, w, h).data;
      const hits = [];
      const step = 4;
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          if (data[(y * w + x) * 4 + 3] > 110) {
            hits.push({ tx: x, ty: y });
          }
        }
      }

      // Cap to ~145 fine dust motes for smooth 60/120fps across mobile devices
      const maxParticles = 145;
      if (hits.length > maxParticles) {
        const stride = hits.length / maxParticles;
        const sampled = [];
        for (let i = 0; i < maxParticles; i++) {
          sampled.push(hits[Math.floor(i * stride)]);
        }
        return sampled;
      }
      return hits;
    }

    const startAfterFonts = () => {
      const targets = sampleLetterTargets();
      if (targets.length === 0) {
        stage.classList.add("is-names-visible", "is-gold-sweep", "is-finished");
        return;
      }

      const w = canvas.width;
      const h = canvas.height;
      const goldPalette = [
        "rgba(222, 184, 110,",
        "rgba(238, 209, 146,",
        "rgba(194, 149, 76,",
        "rgba(246, 226, 178,",
      ];

      const particles = targets.map((t, i) => {
        const angle = (i * 2.39996) + (Math.random() - 0.5) * 0.6;
        const spreadX = 34 + Math.random() * 52;
        const spreadY = 22 + Math.random() * 34;
        const sx = Math.max(8, Math.min(w - 8, t.tx + Math.cos(angle) * spreadX));
        const sy = Math.max(8, Math.min(h - 8, t.ty + Math.sin(angle) * spreadY));
        return {
          sx,
          sy,
          tx: t.tx,
          ty: t.ty,
          driftX: (Math.random() - 0.5) * 18,
          driftY: (Math.random() - 0.5) * 14,
          r: 0.85 + (i % 3) * 0.4,
          colorBase: goldPalette[i % goldPalette.length],
          twinklePhase: Math.random() * Math.PI * 2,
        };
      });

      const startTime = performance.now();
      let phase3Fired = false;
      let phase4Fired = false;
      let phase5Fired = false;

      function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
      }

      function frame(now) {
        const elapsed = now - startTime;

        // Phase 3: Name reveal (920ms)
        if (!phase3Fired && elapsed >= 920) {
          phase3Fired = true;
          stage.classList.add("is-names-visible");
        }
        // Phase 4: Gold foil reflection sweep (1700ms)
        if (!phase4Fired && elapsed >= 1700) {
          phase4Fired = true;
          stage.classList.add("is-gold-sweep");
        }
        // Phase 5: Decorative divider reveal (1950ms)
        if (!phase5Fired && elapsed >= 1950) {
          phase5Fired = true;
          stage.classList.add("is-finished");
        }

        ctx.clearRect(0, 0, w, h);

        // Particle fade out once names emerge so text stays 100% crisp
        const fadeOut =
          elapsed < 1050 ? 1 : Math.max(0, 1 - (elapsed - 1050) / 620);

        if (fadeOut > 0) {
          // Phase 1 anticipation fade-in (0..320ms)
          const fadeIn = Math.min(1, elapsed / 320);
          // Phase 2 assembly progress (220ms..1220ms)
          const moveT = Math.max(0, Math.min(1, (elapsed - 220) / 1000));
          const eased = easeOutCubic(moveT);
          const arcWeight = Math.sin(moveT * Math.PI);

          for (const p of particles) {
            const x = p.sx + (p.tx - p.sx) * eased + p.driftX * arcWeight;
            const y = p.sy + (p.ty - p.sy) * eased + p.driftY * arcWeight;
            const twinkle = 0.72 + 0.28 * Math.sin(p.twinklePhase + elapsed * 0.008);
            const alpha = fadeIn * fadeOut * twinkle * (0.48 + 0.26 * eased);

            ctx.fillStyle = `${p.colorBase} ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, p.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        if (elapsed < 2050) {
          requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, w, h);
        }
      }

      requestAnimationFrame(frame);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => requestAnimationFrame(startAfterFonts));
    } else {
      requestAnimationFrame(startAfterFonts);
    }
  }

  function createCardCoupleParticles(stage) {
    const canvas = stage && stage.querySelector("[data-couple-particles]");
    if (!canvas) return () => {};
    const ctx = canvas.getContext("2d");
    if (!ctx) return () => {};

    let particles = [];
    let lastW = 0;
    let lastH = 0;

    function buildParticles() {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(120, Math.round(rect.width));
      const h = Math.max(90, Math.round(rect.height));
      if (w === lastW && h === lastH && particles.length > 0) return;
      lastW = w;
      lastH = h;
      canvas.width = w;
      canvas.height = h;

      const goldPalette = [
        "rgba(222, 184, 110,",
        "rgba(238, 209, 146,",
        "rgba(194, 149, 76,",
      ];

      particles = Array.from({ length: 72 }, (_, i) => {
        const bandY = i % 2 === 0 ? h * 0.34 : h * 0.66;
        const tx = w * (0.2 + ((i * 37) % 60) / 100);
        const ty = bandY + (((i * 29) % 24) - 12);
        const angle = i * 2.39996;
        const sx = Math.max(8, Math.min(w - 8, tx + Math.cos(angle) * (36 + (i % 5) * 8)));
        const sy = Math.max(8, Math.min(h - 8, ty + Math.sin(angle) * (20 + (i % 4) * 6)));
        return {
          sx,
          sy,
          tx,
          ty,
          r: 0.9 + (i % 3) * 0.38,
          color: goldPalette[i % goldPalette.length],
        };
      });
    }

    return function draw(p) {
      if (p <= 0.02 || p >= 0.92) {
        if (lastW > 0) ctx.clearRect(0, 0, lastW, lastH);
        return;
      }
      buildParticles();
      ctx.clearRect(0, 0, lastW, lastH);

      const moveT = Math.max(0, Math.min(1, (p - 0.06) / 0.56));
      const eased = 1 - Math.pow(1 - moveT, 3);
      const fadeIn = Math.min(1, p / 0.16);
      const fadeOut = p < 0.54 ? 1 : Math.max(0, 1 - (p - 0.54) / 0.36);
      const arc = Math.sin(moveT * Math.PI);

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        const x = pt.sx + (pt.tx - pt.sx) * eased + Math.cos(i) * 8 * arc;
        const y = pt.sy + (pt.ty - pt.sy) * eased + Math.sin(i) * 6 * arc;
        const alpha = fadeIn * fadeOut * (0.42 + 0.25 * eased);
        ctx.fillStyle = `${pt.color} ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
  }

  function setupScrollInteractions() {
    document.querySelectorAll("[data-scroll-to]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.querySelector(btn.getAttribute("data-scroll-to"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    const heroPage = document.getElementById("page1");
    const heroSlot = heroPage ? heroPage.querySelector(".couple-slot") : null;
    const scrollPages = Array.from(document.querySelectorAll(".page:not(.page--cover)"));
    const cards = Array.from(document.querySelectorAll(".reveal-card"));
    const fixedFlorals = document.querySelector(".fixed-stage .page__florals");
    const cardCoupleStage = document.querySelector('[data-couple-stage="card"]');
    const drawCardParticles = createCardCoupleParticles(cardCoupleStage);

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      if (heroPage && !document.body.classList.contains("is-intro-active")) {
        heroPage.classList.add("is-visible");
        const heroStage = heroPage.querySelector('[data-couple-stage="hero"]');
        if (heroStage) heroStage.classList.add("is-names-visible", "is-finished");
      }
      return;
    }

    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);

    const targets = [...scrollPages, ...cards];
    const lastProgressMap = new WeakMap();

    let rafId = null;

    function updateScrollProgress() {
      rafId = null;
      const vh = window.innerHeight || 700;

      // Batch all layout reads before DOM style writes
      const measurements = targets.map((el) => ({
        el,
        rect: el.getBoundingClientRect(),
        isCard: el.classList.contains("reveal-card"),
      }));
      const heroRect = heroPage ? heroPage.getBoundingClientRect() : null;
      const page4El = document.getElementById("page4");
      const page4Rect = page4El ? page4El.getBoundingClientRect() : null;

      // Batch writes
      if (heroSlot && heroRect) {
        const progress = heroRect.top / vh;
        const offset = Math.max(-10, Math.min(10, -progress * 10));
        heroSlot.style.setProperty("--parallax-y", `${offset.toFixed(1)}px`);
      }

      if (fixedFlorals && page4Rect) {
        const total = Math.max(vh, page4Rect.height);
        const stageRatio = clamp01(-page4Rect.top / total);
        const parallax = (stageRatio - 0.5) * -16;
        fixedFlorals.style.setProperty("--stage-parallax", `${parallax.toFixed(1)}px`);
      }

      measurements.forEach(({ el, rect, isCard }) => {
        let p;
        if (isCard) {
          const travel = Math.min(vh * 0.62, Math.max(vh * 0.4, rect.height * 0.92));
          p = clamp01((vh - rect.top) / travel);
        } else {
          // Pages 2 & 3 finish smoothly just before reaching top of viewport
          p = clamp01((vh - rect.top) / (vh * 0.88));
        }

        if (!isCard) {
          const slot = el.querySelector(".couple-slot");
          if (slot) {
            const parallax = Math.max(-8, Math.min(8, (rect.top / vh) * 8));
            slot.style.setProperty("--parallax-y", `${parallax.toFixed(1)}px`);
          }
        }

        const pFixed = p.toFixed(3);
        if (lastProgressMap.get(el) === pFixed) return;
        lastProgressMap.set(el, pFixed);

        const pEarly = easeOut(p / 0.38);
        const pMid = easeOut((p - 0.15) / 0.5);
        const pLate = easeOut((p - 0.42) / 0.46);
        const pFinish = easeOut((p - 0.72) / 0.28);

        el.style.setProperty("--p", pFixed);
        el.style.setProperty("--p-early", pEarly.toFixed(3));
        el.style.setProperty("--p-mid", pMid.toFixed(3));
        el.style.setProperty("--p-late", pLate.toFixed(3));
        el.style.setProperty("--p-finish", pFinish.toFixed(3));

        if (p >= 0.14) {
          el.classList.add("is-sharp");
        } else if (p < 0.04) {
          el.classList.remove("is-sharp");
        }

        if (p >= 0.96) {
          el.classList.add("is-settled");
        } else if (p < 0.25) {
          el.classList.remove("is-settled");
        }

        if (el.id === "card-cordial" && cardCoupleStage) {
          const pair1 = easeOut((p - 0.16) / 0.42);
          const pair2 = easeOut((p - 0.36) / 0.42);
          const div = easeOut((p - 0.62) / 0.3);

          cardCoupleStage.style.setProperty("--p-pair-1", pair1.toFixed(3));
          cardCoupleStage.style.setProperty("--p-pair-2", pair2.toFixed(3));
          cardCoupleStage.style.setProperty("--p-divider", div.toFixed(3));

          if (p >= 0.92) {
            cardCoupleStage.classList.add("is-gold-sweep");
          } else if (p < 0.25) {
            cardCoupleStage.classList.remove("is-gold-sweep");
          }

          drawCardParticles(p);
        }
      });
    }

    function scheduleUpdate() {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateScrollProgress);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    // Initial pass so sections above/below initial position start in sync
    updateScrollProgress();

    // Reveal Page 1 + hero couple stage immediately when no opening intro is active
    if (heroPage && !document.body.classList.contains("is-intro-active")) {
      heroPage.classList.add("is-visible");
      const heroStage = heroPage.querySelector('[data-couple-stage="hero"]');
      if (heroStage) runCoupleReveal(heroStage);
    }
  }

  function initPetals() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const canvas = document.querySelector("[data-petals]");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = [
      "rgba(130, 24, 34, 0.48)",
      "rgba(160, 42, 52, 0.42)",
      "rgba(110, 18, 26, 0.50)",
      "rgba(182, 74, 78, 0.36)",
    ];

    // Sparse, occasional slow-drifting rose petals
    const petals = Array.from({ length: 6 }, (_, idx) => ({
      x: Math.random(),
      y: -(idx * 0.22),
      rx: 3.4 + (idx % 2) * 1.2,
      ry: 6.2 + (idx % 3) * 1.4,
      vy: 0.00013 + Math.random() * 0.00012,
      vx: (Math.random() - 0.5) * 0.00008,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.011,
      swayPhase: Math.random() * Math.PI * 2,
      color: palette[idx % palette.length],
    }));

    function resize() {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });

    let lastTime = performance.now();
    let lastDraw = 0;
    let rafId = null;

    function shouldRun() {
      return !document.hidden && !document.body.classList.contains("is-intro-active");
    }

    function stop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function start() {
      if (rafId !== null || !shouldRun()) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }

    function tick(now) {
      rafId = null;
      if (!shouldRun()) return;

      if (now - lastDraw < 32) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      lastDraw = now;

      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      const w = canvas.width;
      const h = canvas.height;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.vy * dt;
        p.swayPhase += 0.0014 * dt;
        p.x += (p.vx + Math.sin(p.swayPhase) * 0.00006) * dt;
        p.rot += p.vrot * (dt / 16);

        if (p.y > 1.08) {
          p.y = -0.15 - Math.random() * 0.25;
          p.x = Math.random();
        }
        if (p.x < -0.05) p.x = 1.05;
        if (p.x > 1.05) p.x = -0.05;

        const cos = Math.cos(p.rot);
        const sin = Math.sin(p.rot);
        ctx.setTransform(cos, sin, -sin, cos, p.x * w, p.y * h);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);

      rafId = requestAnimationFrame(tick);
    }

    document.addEventListener("visibilitychange", () => {
      if (shouldRun()) start();
      else stop();
    });
    document.addEventListener("invite:entered", start);
    start();
  }

  function setupScratchCard() {
    const box = document.querySelector("[data-scratch-box]");
    const canvas = document.querySelector("[data-scratch-canvas]");
    const trigger = document.querySelector("[data-scratch-trigger]");
    if (!box || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let drawing = false;
    let revealed = false;
    let strokeCount = 0;
    let lastFoilW = 0;

    function paintFoil(force) {
      if (revealed) return;
      const rect = box.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      if (!force && lastFoilW === w) return;
      lastFoilW = w;
      canvas.width = w;
      canvas.height = h;

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#ede1d2");
      grad.addColorStop(0.5, "#f5ece0");
      grad.addColorStop(1, "#e6d6c3");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle parchment stipple texture
      ctx.fillStyle = "rgba(181, 141, 71, 0.12)";
      for (let i = 0; i < 90; i++) {
        const x = ((i * 73) % 97) / 97 * w;
        const y = ((i * 41) % 89) / 89 * h;
        ctx.fillRect(x, y, 2, 2);
      }
    }

    function revealAll() {
      if (revealed) return;
      revealed = true;
      box.classList.add("is-revealed");
    }

    function checkRevealProgress() {
      if (revealed) return;
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      const step = 16;
      const totalSamples = Math.floor(pixels.length / (4 * step));
      for (let i = 3; i < pixels.length; i += 4 * step) {
        if (pixels[i] < 128) cleared++;
      }
      if (totalSamples > 0 && cleared / totalSamples >= 0.42) {
        revealAll();
      }
    }

    function scratchAt(clientX, clientY) {
      if (revealed) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      box.classList.add("is-scratched");

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();

      strokeCount++;
      if (strokeCount % 10 === 0) {
        checkRevealProgress();
      }
    }

    paintFoil(true);
    window.addEventListener("resize", () => paintFoil(false), { passive: true });

    canvas.addEventListener("pointerdown", (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointerup", () => {
      drawing = false;
      checkRevealProgress();
    });
    canvas.addEventListener("pointercancel", () => {
      drawing = false;
    });

    if (trigger) {
      trigger.addEventListener("click", revealAll);
    }
  }

  function setupCountdown(config) {
    const container = document.querySelector("[data-countdown]");
    if (!container || !config.event || !config.event.isoDateTime) return;

    const targetTime = new Date(config.event.isoDateTime).getTime();
    if (Number.isNaN(targetTime)) return;

    const fields = {
      days: container.querySelector('[data-cd="days"]'),
      hours: container.querySelector('[data-cd="hours"]'),
      minutes: container.querySelector('[data-cd="minutes"]'),
      seconds: container.querySelector('[data-cd="seconds"]'),
    };

    const pad = (n) => String(Math.max(0, Math.floor(n))).padStart(2, "0");

    function setTile(el, val) {
      if (!el || el.textContent === val) return;
      el.textContent = val;
    }

    function update() {
      const diff = Math.max(0, targetTime - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      setTile(fields.days, String(days).padStart(2, "0"));
      setTile(fields.hours, pad(hours));
      setTile(fields.minutes, pad(minutes));
      setTile(fields.seconds, pad(seconds));
    }

    update();
    let timerId = setInterval(update, 1000);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        clearInterval(timerId);
        timerId = null;
      } else {
        update();
        if (!timerId) timerId = setInterval(update, 1000);
      }
    });
  }

  function setupCalendarButton(config) {
    const btn = document.querySelector("[data-add-calendar]");
    if (!btn || !config.event || !config.event.isoDateTime) return;

    btn.addEventListener("click", () => {
      const start = new Date(config.event.isoDateTime);
      const hours = config.event.durationHours || 4;
      const end = new Date(start.getTime() + hours * 3600000);

      const toICSDate = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

      const title = `${config.couple.groomNames.join(" & ")} and ${config.couple.brideNames.join(" & ")} — Wedding`;
      const location = `${config.venue.name}, ${config.venue.address}`;
      const description = `Wedding Ceremony\\nVenue: ${location}\\nMaps: ${config.venue.mapsUrl}`;

      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//SaveTheDate//Wedding//EN",
        "BEGIN:VEVENT",
        `UID:wedding-${start.getTime()}@savethedate`,
        `DTSTAMP:${toICSDate(new Date())}`,
        `DTSTART:${toICSDate(start)}`,
        `DTEND:${toICSDate(end)}`,
        `SUMMARY:${title}`,
        `LOCATION:${location}`,
        `DESCRIPTION:${description}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "wedding-save-the-date.ics";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  function setupShareButton(config) {
    const btn = document.querySelector("[data-share-invite]");
    const status = document.querySelector("[data-share-status]");
    if (!btn) return;

    function setStatus(msg) {
      if (!status) return;
      status.textContent = msg;
      setTimeout(() => {
        if (status.textContent === msg) status.textContent = "";
      }, 3000);
    }

    btn.addEventListener("click", async () => {
      const shareData = {
        title: config.pageTitle || document.title,
        text: `${config.couple.groomNames.join(", ")} & ${config.couple.brideNames.join(", ")} — ${config.event.dateFull} at ${config.venue.name}`,
        url: window.location.href,
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setStatus("Invitation link copied");
          return;
        } catch (_) {
          // Fall through
        }
      }

      setStatus("Ready to share from your browser bar");
    });
  }

  function setupBackgroundAudio(config) {
    const audioEl = document.querySelector("[data-bg-audio]");
    const musicBtn = document.querySelector("[data-music-btn]");
    const introMuteBtn = document.querySelector("[data-intro-mute]");
    const audioCfg = config && config.audio;

    if (!audioEl || !audioCfg || !audioCfg.enabled || !audioCfg.src) {
      return {
        start: () => {},
        toggle: () => {},
        showButton: () => {},
      };
    }

    const encodedAudioSrc = encodeURI(audioCfg.src);
    audioEl.loop = audioCfg.loop !== false;
    audioEl.volume = 0.85;

    let audioLoaded = false;
    let userMuted = false;

    function ensureAudioLoaded() {
      if (audioLoaded) return;
      audioLoaded = true;
      audioEl.src = encodedAudioSrc;
    }

    function syncUI() {
      const isPlaying = !audioEl.paused && !audioEl.muted;

      if (musicBtn) {
        musicBtn.classList.toggle("is-playing", isPlaying);
        musicBtn.classList.toggle("is-muted", !isPlaying);
        musicBtn.setAttribute("aria-pressed", String(isPlaying));
        musicBtn.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
      }

      if (introMuteBtn) {
        introMuteBtn.setAttribute("aria-pressed", String(isPlaying));
        introMuteBtn.setAttribute("aria-label", isPlaying ? "Mute background music" : "Unmute background music");
        introMuteBtn.innerHTML = isPlaying
          ? `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
               <path d="M11 5L6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
               <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
             </svg>`
          : `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
               <path d="M11 5L6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
               <path d="M16.5 9.5L21 14M21 9.5L16.5 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
             </svg>`;
      }
    }

    function start() {
      if (userMuted) {
        syncUI();
        return;
      }
      ensureAudioLoaded();
      audioEl.muted = false;
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.then(syncUI).catch(syncUI);
      } else {
        syncUI();
      }
    }

    function toggle() {
      if (audioEl.paused || audioEl.muted) {
        userMuted = false;
        ensureAudioLoaded();
        audioEl.muted = false;
        const playPromise = audioEl.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise.then(syncUI).catch(syncUI);
        } else {
          syncUI();
        }
      } else {
        userMuted = true;
        audioEl.pause();
        syncUI();
      }
    }

    function showButton() {
      if (musicBtn) {
        musicBtn.hidden = false;
        syncUI();
      }
    }

    if (musicBtn) {
      musicBtn.addEventListener("click", toggle);
    }

    audioEl.addEventListener("play", syncUI);
    audioEl.addEventListener("pause", syncUI);
    syncUI();

    return { start, toggle, showButton };
  }

  function setupIntroVideo(config, bgAudio) {
    const overlay = document.querySelector("[data-intro-overlay]");
    const video = document.querySelector("[data-intro-video]");
    const cover = document.querySelector("[data-intro-cover]");
    const poster = document.querySelector("[data-intro-poster]");
    const controls = document.querySelector("[data-intro-controls]");
    const skipBtn = document.querySelector("[data-intro-skip]");
    const muteBtn = document.querySelector("[data-intro-mute]");
    const firstPage = document.getElementById("page1");

    const introCfg = config && config.introVideo;
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let entered = false;
    let started = false;

    function enterSite(immediate = false) {
      if (entered) return;
      entered = true;

      document.body.classList.remove("is-intro-active");
      document.dispatchEvent(new Event("invite:entered"));
      if (firstPage) {
        firstPage.classList.add("is-visible");
        firstPage.querySelectorAll("[data-anim]").forEach((el) => {
          el.classList.add("is-anim-visible");
        });
        const heroStage = firstPage.querySelector('[data-couple-stage="hero"]');
        if (heroStage) {
          setTimeout(() => runCoupleReveal(heroStage), immediate ? 0 : 280);
        }
      }
      if (bgAudio) {
        bgAudio.showButton();
      }

      if (!overlay) return;
      if (immediate) {
        if (video) video.pause();
        overlay.hidden = true;
        return;
      }

      overlay.classList.add("is-fading");
      setTimeout(() => {
        if (video) video.pause();
        overlay.hidden = true;
      }, 1200);
    }

    if (!overlay || !video || !cover || !introCfg || !introCfg.enabled || !introCfg.src) {
      enterSite(true);
      return;
    }

    if (poster && introCfg.posterSrc) {
      poster.src = encodeURI(introCfg.posterSrc);
    }

    const fadeLead = Number(introCfg.fadeBeforeEndSeconds) || 1.15;
    const encodedVideoSrc = encodeURI(introCfg.src);
    let videoSourceAttached = false;

    video.muted = true;
    video.defaultMuted = true;

    function attachVideoSource(eagerLoad) {
      if (videoSourceAttached) return;
      videoSourceAttached = true;
      video.preload = eagerLoad ? "auto" : "metadata";
      video.src = encodedVideoSrc;
      video.load();
    }

    // Pre-buffer opening video once critical first paint finishes for instant playback
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const saveData = Boolean(conn && conn.saveData);
    function warmVideoAfterLoad() {
      const doWarm = () => attachVideoSource(!saveData);
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(doWarm, { timeout: 900 });
      } else {
        setTimeout(doWarm, 450);
      }
    }
    if (document.readyState === "complete") {
      warmVideoAfterLoad();
    } else {
      window.addEventListener("load", warmVideoAfterLoad, { once: true });
    }

    // Warm video buffer on initial touch/pointer over envelope
    cover.addEventListener("pointerdown", () => attachVideoSource(true), { once: true, passive: true });

    function startOpeningVideo() {
      if (started || entered) return;
      started = true;

      if (prefersReducedMotion) {
        if (bgAudio) bgAudio.start();
        enterSite(true);
        return;
      }

      attachVideoSource(true);
      if (controls) controls.hidden = false;

      // Keep video audio muted and play the background MP3 track instead
      video.muted = true;
      if (bgAudio) bgAudio.start();

      // Hide poster only after the first video frame begins playing (prevents black-frame flash)
      let coverHidden = false;
      const hideCover = () => {
        if (coverHidden) return;
        coverHidden = true;
        cover.classList.add("is-hidden");
      };
      video.addEventListener("playing", hideCover, { once: true });
      setTimeout(hideCover, 220);

      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          hideCover();
          enterSite(true);
        });
      }
    }

    cover.addEventListener("click", startOpeningVideo);
    cover.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        startOpeningVideo();
      }
    });

    video.addEventListener("timeupdate", () => {
      if (entered) return;
      if (Number.isFinite(video.duration) && video.duration > fadeLead) {
        if (video.currentTime >= video.duration - fadeLead) {
          enterSite(false);
        }
      }
    });

    video.addEventListener("ended", () => enterSite(false));
    video.addEventListener("error", () => {
      if (started) enterSite(true);
    });

    if (skipBtn) {
      skipBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        enterSite(false);
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (bgAudio) bgAudio.toggle();
      });
    }
  }

  function setupLazyIframes() {
    const frames = document.querySelectorAll("iframe[data-lazy-iframe]");
    if (frames.length === 0) return;

    function loadFrame(iframe) {
      const src = iframe.getAttribute("data-src");
      if (src && !iframe.getAttribute("src")) {
        iframe.setAttribute("src", src);
      }
    }

    if (!("IntersectionObserver" in window)) {
      frames.forEach(loadFrame);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            loadFrame(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "600px 0px" }
    );
    frames.forEach((f) => obs.observe(f));
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (typeof WEDDING_CONFIG !== "undefined") {
      bindDataFromConfig(WEDDING_CONFIG);
      prepareMotionTypography();
      renderCoupleSlots(WEDDING_CONFIG);
      setupCountdown(WEDDING_CONFIG);
      setupCalendarButton(WEDDING_CONFIG);
      setupShareButton(WEDDING_CONFIG);
      const bgAudio = setupBackgroundAudio(WEDDING_CONFIG);
      setupIntroVideo(WEDDING_CONFIG, bgAudio);
    } else {
      document.body.classList.remove("is-intro-active");
    }
    if (window.WeddingArtwork) {
      window.WeddingArtwork.init();
    }
    document.querySelectorAll(".map-frame").forEach((frame) => {
      frame.addEventListener("click", () => frame.classList.add("is-interactive"));
      frame.addEventListener("mouseleave", () => frame.classList.remove("is-interactive"));
    });

    setupLazyIframes();
    setupScrollInteractions();
    setupScratchCard();
    initPetals();
  });
})();
