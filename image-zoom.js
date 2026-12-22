// Agrandissement des illustrations de cours et de questions.
(() => {
  const selector = 'main img, main figure svg, main svg[data-zoom], #page-chapter img, #page-chapter figure svg, #page-exam-active img, #page-exam-active figure svg';
  const dialog = document.createElement('dialog');
  dialog.className = 'image-zoom-dialog';
  dialog.setAttribute('aria-label', 'Image agrandie');
  dialog.innerHTML = `<div class="image-zoom-toolbar">
    <span>Image agrandie</span>
    <button type="button" data-zoom-action="out" aria-label="Réduire">−</button>
    <button type="button" data-zoom-action="reset">100 %</button>
    <button type="button" data-zoom-action="in" aria-label="Agrandir">+</button>
    <button type="button" data-zoom-action="close" aria-label="Fermer">×</button>
  </div><div class="image-zoom-viewport"><div class="image-zoom-stage"></div></div>
  <p class="image-zoom-help">Déplacez l’image pour explorer · Échap pour fermer</p>`;
  document.body.append(dialog);
  const viewport = dialog.querySelector('.image-zoom-viewport');
  const stage = dialog.querySelector('.image-zoom-stage');
  const reset = dialog.querySelector('[data-zoom-action="reset"]');
  let scale = 1, x = 0, y = 0, original = null, media = null, baseW = 0, baseH = 0;
  const pointers = new Map();
  function draw() {
    if (!media) return;
    const w = viewport.clientWidth, h = viewport.clientHeight;
    const maxX = Math.max(0, (baseW * scale - w) / 2);
    const maxY = Math.max(0, (baseH * scale - h) / 2);
    x = Math.max(-maxX, Math.min(maxX, x));
    y = Math.max(-maxY, Math.min(maxY, y));
    media.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`;
    reset.textContent = Math.round(scale * 100) + ' %';
  }
  function fit() {
    if (!media) return;
    const naturalW = media.naturalWidth || original?.viewBox?.baseVal?.width || original?.clientWidth || 800;
    const naturalH = media.naturalHeight || original?.viewBox?.baseVal?.height || original?.clientHeight || 600;
    const ratio = Math.min(viewport.clientWidth / naturalW, viewport.clientHeight / naturalH, 1);
    baseW = Math.max(1, naturalW * ratio);
    baseH = Math.max(1, naturalH * ratio);
    media.style.width = baseW + 'px';
    media.style.height = baseH + 'px';
    draw();
  }
  function zoom(next) {
    const old = scale;
    scale = Math.min(5, Math.max(1, next));
    x *= scale / old;
    y *= scale / old;
    draw();
  }
  function open(el) {
    original = el;
    scale = 1; x = 0; y = 0;
    media = el.cloneNode(true);
    media.removeAttribute('tabindex');
    media.removeAttribute('role');
    media.removeAttribute('id');
    media.classList.remove('zoomable-image');
    media.classList.add('image-zoom-media');
    if (media.tagName.toLowerCase() === 'img') {
      media.removeAttribute('loading');
      media.addEventListener('load', fit, {once:true});
    }
    stage.replaceChildren(media);
    dialog.showModal();
    fit();
    reset.focus();
  }
  function close() { dialog.close(); }
  dialog.addEventListener('close', () => {
    stage.replaceChildren();
    media = null;
    pointers.clear();
    if (original?.isConnected) original.focus();
    original = null;
  });
  dialog.addEventListener('click', e => {
    const action = e.target.closest('[data-zoom-action]')?.dataset.zoomAction;
    if (action === 'close') close();
    else if (action === 'in') zoom(scale * 1.4);
    else if (action === 'out') zoom(scale / 1.4);
    else if (action === 'reset') { x = 0; y = 0; zoom(1); }
    else if (e.target === dialog) close();
  });
  viewport.addEventListener('wheel', e => {
    e.preventDefault();
    zoom(scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15));
  }, {passive:false});
  const distance = () => {
    const [a,b] = [...pointers.values()];
    return b ? Math.hypot(a.x-b.x, a.y-b.y) : 0;
  };
  viewport.addEventListener('pointerdown', e => {
    pointers.set(e.pointerId, {x:e.clientX, y:e.clientY});
    viewport.setPointerCapture(e.pointerId);
  });
  viewport.addEventListener('pointermove', e => {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    const before = distance();
    pointers.set(e.pointerId, {x:e.clientX, y:e.clientY});
    if (pointers.size >= 2 && before) zoom(scale * distance() / before);
    else { x += e.clientX - prev.x; y += e.clientY - prev.y; draw(); }
  });
  for (const event of ['pointerup','pointercancel','lostpointercapture']) {
    viewport.addEventListener(event, e => pointers.delete(e.pointerId));
  }
  window.addEventListener('resize', () => { if (dialog.open) fit(); });
  function enhance() {
    document.querySelectorAll(selector).forEach(el => {
      if (el.closest('dialog') || el.classList.contains('zoomable-image')) return;
      el.classList.add('zoomable-image');
      el.tabIndex = 0;
      el.setAttribute('role','button');
      el.setAttribute('aria-label', 'Agrandir l’image' + (el.getAttribute('alt') ? ' · ' + el.getAttribute('alt') : ''));
      el.title = 'Cliquer pour agrandir';
    });
  }
  document.addEventListener('click', e => {
    const el = e.target.closest('.zoomable-image');
    if (el) { e.preventDefault(); e.stopPropagation(); open(el); }
  }, true);
  document.addEventListener('keydown', e => {
    if (dialog.open) {
      if (e.key === '+' || e.key === '=') { e.preventDefault(); zoom(scale * 1.4); }
      if (e.key === '-') { e.preventDefault(); zoom(scale / 1.4); }
      e.stopPropagation();
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.zoomable-image')) {
      e.preventDefault(); e.stopPropagation(); open(e.target);
    }
  }, true);
  new MutationObserver(enhance).observe(document.body, {childList:true, subtree:true});
  enhance();
})();
