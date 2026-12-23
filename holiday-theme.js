(function () {
  'use strict';

  const SNOW_PREF_KEY = 'enac_holiday_snow';
  const MAX_TIMEOUT_MS = 2147483647; // Limite 32 bits de setTimeout (~24,8 jours)

  const CARD_SELECTOR = '.glass-card:not(.flashcard-face), .tree-branch, .tree-root-card';
  const cardCache = typeof WeakMap === 'function' ? new WeakMap() : null;
  let cardSeedCounter = 1;

  const state = {
    active: false,
    canvas: null,
    ctx: null,
    flakes: [],
    rafId: 0,
    width: 0,
    height: 0,
    observer: null,
    cardObserver: null,
    themeObserver: null,
    resizeObserver: null,
    cardRafId: 0,
    cutoffTimer: 0,
    reducedMotion: false
  };

  function getPreviewOverride() {
    try {
      const value = new URLSearchParams(window.location.search).get('noel');
      if (value === '1') return true;
      if (value === '0') return false;
    } catch (_) {
      // Ignorer si location.search est indisponible
    }
    return null;
  }

  // Actif automatiquement du 1er au 31 décembre inclus (désactivé le 1er janvier à 00:00).
  function isHolidayPeriod(now) {
    const d = now || new Date();
    return d.getMonth() === 11 && d.getDate() >= 1 && d.getDate() <= 31;
  }

  function isActive(now) {
    const override = getPreviewOverride();
    if (override !== null) return override;
    return isHolidayPeriod(now);
  }

  function getSnowEnabled() {
    try {
      return localStorage.getItem(SNOW_PREF_KEY) !== 'off';
    } catch (_) {
      return true;
    }
  }

  function setSnowEnabled(enabled) {
    try {
      localStorage.setItem(SNOW_PREF_KEY, enabled ? 'on' : 'off');
    } catch (_) {
      // Stockage local éventuellement indisponible
    }
  }

  function createFlake(width, height, randomY) {
    const size = 0.9 + Math.random() * 1.5;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -8 - Math.random() * 24,
      r: size,
      speedY: 0.22 + size * 0.16 + Math.random() * 0.18,
      driftX: (Math.random() - 0.5) * 0.18,
      swayAmp: 0.22 + Math.random() * 0.35,
      swaySpeed: 0.004 + Math.random() * 0.006,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.20 + Math.random() * 0.28
    };
  }

  function resizeCanvas() {
    if (!state.canvas || !state.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    state.width = width;
    state.height = height;
    state.canvas.width = Math.round(width * dpr);
    state.canvas.height = Math.round(height * dpr);
    state.canvas.style.width = width + 'px';
    state.canvas.style.height = height + 'px';
    state.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = width < 640 ? 15 : 28;
    if (state.flakes.length > targetCount) {
      state.flakes.length = targetCount;
    } else {
      while (state.flakes.length < targetCount) {
        state.flakes.push(createFlake(width, height, true));
      }
    }
  }

  function isExamActive() {
    const examPage = document.getElementById('page-exam-active');
    return Boolean(examPage && examPage.classList.contains('active'));
  }

  function shouldAnimateSnow() {
    return (
      state.active &&
      !state.reducedMotion &&
      getSnowEnabled() &&
      !document.hidden &&
      !isExamActive()
    );
  }

  function syncBodyClasses() {
    document.body.classList.toggle('holiday-snow-off', !getSnowEnabled());
    document.body.classList.toggle('holiday-exam-quiet', isExamActive());
    const btn = document.getElementById('holidaySnowToggle');
    if (btn) {
      const enabled = getSnowEnabled();
      btn.setAttribute('aria-pressed', String(enabled));
      btn.innerHTML = `<i class="fas fa-snowflake" aria-hidden="true"></i> <span>${enabled ? 'Neige discrète activée' : 'Neige désactivée'}</span>`;
    }
  }

  function drawSnowFrame() {
    state.rafId = 0;
    if (!state.ctx || !shouldAnimateSnow()) return;

    const ctx = state.ctx;
    const w = state.width;
    const h = state.height;
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const rgb = isLight ? '108, 148, 184' : '232, 244, 255';

    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < state.flakes.length; i++) {
      const f = state.flakes[i];
      f.phase += f.swaySpeed;
      f.x += f.driftX + Math.sin(f.phase) * f.swayAmp;
      f.y += f.speedY;

      if (f.y > h + 10) {
        state.flakes[i] = createFlake(w, h, false);
        continue;
      }
      if (f.x < -10) f.x = w + 10;
      else if (f.x > w + 10) f.x = -10;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${isLight ? (f.alpha * 0.95).toFixed(3) : f.alpha.toFixed(3)})`;
      ctx.fill();
    }

    state.rafId = window.requestAnimationFrame(drawSnowFrame);
  }

  function startSnowLoop() {
    if (state.rafId || !shouldAnimateSnow()) return;
    state.rafId = window.requestAnimationFrame(drawSnowFrame);
  }

  function stopSnowLoop() {
    if (state.rafId) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
    if (state.ctx) {
      state.ctx.clearRect(0, 0, state.width, state.height);
    }
  }

  function updateSnowState() {
    syncBodyClasses();
    if (shouldAnimateSnow()) {
      startSnowLoop();
    } else {
      stopSnowLoop();
    }
  }

  function seededRand(seed) {
    let s = (seed >>> 0) || 1;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function buildSnowCapDataUrl(width, seed, isLight, insetMode) {
    const w = Math.max(80, Math.round(width));
    const h = insetMode ? 8 : 12;
    const baseY = insetMode ? 0.6 : 7.6;
    const rand = seededRand(seed);

    // Espacement proportionnel à la longueur de la card (pas de répétition ni de coupe)
    const span = Math.max(1, w - 16);
    const segmentTarget = w < 220 ? 54 : w < 460 ? 74 : 88;
    const count = Math.max(2, Math.round(span / segmentTarget));
    const step = span / count;

    const topPts = [];
    const startY = insetMode ? 0 : 9.4;
    const shoulderY = insetMode ? 2.4 + rand() * 1.4 : 4.8 + rand() * 1.2;

    topPts.push([0, insetMode ? 0.5 : 10.6]);
    topPts.push([4, startY]);
    topPts.push([10, shoulderY]);

    for (let i = 0; i < count; i++) {
      const segStart = 8 + i * step;
      const peakX = segStart + step * (0.28 + rand() * 0.44);
      const peakY = insetMode
        ? 3.8 + rand() * 3.0
        : 1.5 + rand() * 3.1;
      const dipX = segStart + step;
      const dipY = i === count - 1
        ? shoulderY
        : (insetMode ? 1.8 + rand() * 1.9 : 4.4 + rand() * 1.8);
      topPts.push([peakX, peakY]);
      topPts.push([dipX, dipY]);
    }

    topPts.push([w - 4, startY]);
    topPts.push([w, insetMode ? 0.5 : 10.6]);

    function smoothPath(points, offsetY) {
      let d = `M ${points[0][0].toFixed(1)} ${(points[0][1] + offsetY).toFixed(1)}`;
      for (let i = 1; i < points.length - 1; i++) {
        const cx = points[i][0];
        const cy = points[i][1] + offsetY;
        const nx = (points[i][0] + points[i + 1][0]) / 2;
        const ny = (points[i][1] + points[i + 1][1]) / 2 + offsetY;
        d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)}, ${nx.toFixed(1)} ${ny.toFixed(1)}`;
      }
      const last = points[points.length - 1];
      d += ` L ${last[0].toFixed(1)} ${(last[1] + offsetY).toFixed(1)}`;
      return d;
    }

    let bottomPath;
    if (insetMode) {
      bottomPath = ` L ${w} 0 L 0 0 Z`;
    } else {
      // Ligne basse collée au bord supérieur avec légère retombée douce aux extrémités
      const endDrop = (baseY + 2.6).toFixed(1);
      bottomPath =
        ` L ${w} ${endDrop}` +
        ` Q ${(w - 8).toFixed(1)} ${(baseY + 0.6).toFixed(1)}, ${(w - 18).toFixed(1)} ${baseY.toFixed(1)}` +
        ` L 18 ${baseY.toFixed(1)}` +
        ` Q 8 ${(baseY + 0.6).toFixed(1)}, 0 ${endDrop} Z`;
    }

    const mainFill = isLight ? '#d5e3f1' : '#d8e6f4';
    const crestFill = isLight ? '#ffffff' : '#f5f9ff';
    const rimFill = isLight ? 'rgba(173,196,218,0.55)' : 'rgba(185,206,228,0.48)';

    const crestOffset = insetMode ? -0.9 : -0.3;
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none">` +
      `<path d="${smoothPath(topPts, 0)}${bottomPath}" fill="${mainFill}" fill-opacity="0.95"/>` +
      `<path d="${smoothPath(topPts, crestOffset)}${bottomPath}" fill="${crestFill}" fill-opacity="0.94"/>` +
      `<path d="M 10 ${(insetMode ? 0.5 : baseY).toFixed(1)} H ${w - 10}" stroke="${rimFill}" stroke-width="0.9" stroke-linecap="round"/>` +
      `</svg>`;

    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  function applySnowCapToCard(el, isLight) {
    if (!el || !el.style || typeof el.getBoundingClientRect !== 'function') return;
    const insetMode = el.classList.contains('flash-history');
    const pad = insetMode ? 16 : 12;
    const rawW = el.getBoundingClientRect().width - pad;
    if (!rawW || rawW < 60) return;

    const width = Math.max(80, Math.round(rawW / 8) * 8);
    let entry = cardCache ? cardCache.get(el) : null;
    if (!entry) {
      entry = { seed: cardSeedCounter++, key: '' };
      if (cardCache) cardCache.set(el, entry);
    }

    const key = `${width}|${isLight ? 'l' : 'd'}|${insetMode ? 'i' : 'o'}`;
    if (entry.key === key) return;
    entry.key = key;
    el.style.setProperty('--card-snow-cap', buildSnowCapDataUrl(width, entry.seed, isLight, insetMode));
  }

  function updateCardSnowCaps() {
    state.cardRafId = 0;
    if (!state.active || typeof document.querySelectorAll !== 'function') return;
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const cards = document.querySelectorAll(CARD_SELECTOR);
    cards.forEach(el => {
      if (state.resizeObserver) state.resizeObserver.observe(el);
      applySnowCapToCard(el, isLight);
    });
  }

  function scheduleCardSnowUpdate() {
    if (!state.active || state.cardRafId || typeof window.requestAnimationFrame !== 'function') return;
    state.cardRafId = window.requestAnimationFrame(updateCardSnowCaps);
  }

  function clearCardSnowCaps() {
    if (state.cardRafId) {
      window.cancelAnimationFrame(state.cardRafId);
      state.cardRafId = 0;
    }
    if (typeof document.querySelectorAll !== 'function') return;
    document.querySelectorAll(CARD_SELECTOR).forEach(el => {
      if (el.style) el.style.removeProperty('--card-snow-cap');
    });
  }

  function mountDecorations() {
    if (!document.querySelector('.holiday-garland-bar')) {
      const bar = document.createElement('div');
      bar.className = 'holiday-garland-bar';
      bar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bar);
    }

    const logo = document.querySelector('.sidebar-logo');
    if (logo && !logo.querySelector('.holiday-hat')) {
      const hat = document.createElement('span');
      hat.className = 'holiday-hat';
      hat.setAttribute('aria-hidden', 'true');
      hat.innerHTML =
        '<svg viewBox="0 0 36 28" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M5 20C7 9 16 3 26 5C29 5.6 31 8 32 10C28 9.5 26 11 24 14C22 17 20 19 20 20Z" fill="#b84b4b"/>' +
        '<path d="M5 20C9 12 16 7 25 6.5" stroke="#d97b7b" stroke-width="1.2" stroke-linecap="round" opacity="0.55"/>' +
        '<rect x="3" y="18.5" width="22" height="5.2" rx="2.6" fill="#f2efe9"/>' +
        '<circle cx="32.2" cy="11.2" r="3" fill="#f2efe9"/>' +
        '</svg>';
      logo.appendChild(hat);
    }

    const header = document.querySelector('.sidebar-header');
    if (header && !header.querySelector('.holiday-lights')) {
      const lights = document.createElement('div');
      lights.className = 'holiday-lights';
      lights.setAttribute('aria-hidden', 'true');
      lights.innerHTML =
        '<span class="holiday-light is-gold"></span>' +
        '<span class="holiday-light is-pine"></span>' +
        '<span class="holiday-light is-berry"></span>' +
        '<span class="holiday-light is-pine"></span>' +
        '<span class="holiday-light is-gold"></span>';
      header.appendChild(lights);
    }

    const footer = document.querySelector('.sidebar-footer');
    if (footer && !document.getElementById('holidaySnowToggle') && !state.reducedMotion) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'holidaySnowToggle';
      btn.className = 'holiday-snow-toggle';
      btn.title = 'Activer ou désactiver la neige discrète';
      btn.addEventListener('click', toggleSnow);
      footer.appendChild(btn);
    }

    if (!state.reducedMotion && !state.canvas) {
      const canvas = document.createElement('canvas');
      canvas.className = 'holiday-snow';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);
      state.canvas = canvas;
      state.ctx = canvas.getContext('2d');
      resizeCanvas();
    }

    const examPage = document.getElementById('page-exam-active');
    if (examPage && !state.observer && typeof MutationObserver === 'function') {
      state.observer = new MutationObserver(updateSnowState);
      state.observer.observe(examPage, { attributes: true, attributeFilter: ['class'] });
    }

    if (!state.resizeObserver && typeof ResizeObserver === 'function') {
      state.resizeObserver = new ResizeObserver(scheduleCardSnowUpdate);
    }

    const mainContent = document.getElementById('mainContent');
    if (mainContent && !state.cardObserver && typeof MutationObserver === 'function') {
      state.cardObserver = new MutationObserver(scheduleCardSnowUpdate);
      state.cardObserver.observe(mainContent, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'open'] });
    }

    if (!state.themeObserver && typeof MutationObserver === 'function') {
      state.themeObserver = new MutationObserver(scheduleCardSnowUpdate);
      state.themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }

    scheduleCardSnowUpdate();
  }

  function unmountDecorations() {
    stopSnowLoop();
    clearCardSnowCaps();
    if (state.observer) {
      state.observer.disconnect();
      state.observer = null;
    }
    if (state.cardObserver) {
      state.cardObserver.disconnect();
      state.cardObserver = null;
    }
    if (state.themeObserver) {
      state.themeObserver.disconnect();
      state.themeObserver = null;
    }
    if (state.resizeObserver) {
      state.resizeObserver.disconnect();
      state.resizeObserver = null;
    }
    ['.holiday-garland-bar', '.holiday-hat', '.holiday-lights', '.holiday-snow', '#holidaySnowToggle'].forEach(sel => {
      const el = document.querySelector(sel);
      if (el) el.remove();
    });
    state.canvas = null;
    state.ctx = null;
    state.flakes = [];
    document.body.classList.remove('holiday-snow-off', 'holiday-exam-quiet');
  }

  function scheduleBoundaryCheck() {
    if (state.cutoffTimer) {
      window.clearTimeout(state.cutoffTimer);
      state.cutoffTimer = 0;
    }
    if (getPreviewOverride() !== null) return;

    const now = new Date();
    const nextCheck = state.active
      ? new Date(now.getFullYear() + 1, 0, 1, 0, 0, 1) // 1er janvier à 00:00:01 local
      : new Date(now.getFullYear(), 11, 1, 0, 0, 1);    // 1er décembre à 00:00:01 local

    const delay = nextCheck.getTime() - now.getTime();
    if (delay > 0) {
      state.cutoffTimer = window.setTimeout(refresh, Math.min(delay, MAX_TIMEOUT_MS));
    }
  }

  function apply() {
    const active = isActive();
    state.active = active;
    if (active) {
      document.documentElement.setAttribute('data-holiday', 'noel');
      mountDecorations();
      updateSnowState();
    } else {
      document.documentElement.removeAttribute('data-holiday');
      unmountDecorations();
    }
    scheduleBoundaryCheck();
  }

  function refresh() {
    apply();
  }

  function toggleSnow() {
    setSnowEnabled(!getSnowEnabled());
    updateSnowState();
  }

  function onVisibilityChange() {
    if (!state.active) return;
    if (!document.hidden && !isActive()) {
      apply();
      return;
    }
    updateSnowState();
  }

  function init() {
    const mq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    state.reducedMotion = Boolean(mq && mq.matches);
    if (mq && typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', event => {
        state.reducedMotion = event.matches;
        if (state.reducedMotion) {
          stopSnowLoop();
          if (state.canvas) { state.canvas.remove(); state.canvas = null; state.ctx = null; }
          const btn = document.getElementById('holidaySnowToggle');
          if (btn) btn.remove();
        } else if (state.active) {
          mountDecorations();
          updateSnowState();
        }
      });
    }

    window.addEventListener('resize', () => {
      if (state.active && state.canvas) resizeCanvas();
      if (state.active) scheduleCardSnowUpdate();
    }, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    apply();
  }

  window.HolidayTheme = {
    isActive,
    isHolidayPeriod,
    buildSnowCapDataUrl,
    refresh,
    toggleSnow
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
