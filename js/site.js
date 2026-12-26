/* leoAIToons: the reader, the archive and the enlarged viewer.
   Every cartoon has its own link (#toon-12), so Back, sharing and bookmarks work. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const toons = window.CARTOONS, latest = toons[0];
  const file = t => 'leoAIToons-' + String(t.n).padStart(2, '0');
  const link = t => '#toon-' + t.n;
  const siteTitle = document.title;
  let now = latest;

  /* ---------- the cartoon on show ---------- */
  function setLink(a, t) {
    if (t) { a.href = link(t); a.removeAttribute('aria-disabled'); }
    else { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); }
  }
  function paint(img, t) {
    if (t.size) { img.width = t.size[0]; img.height = t.size[1]; }
    else { img.removeAttribute('width'); img.removeAttribute('height'); }
    img.src = file(t) + '.jpg';
    img.alt = t.title + '. ' + t.text;
  }
  function show(t) {
    now = t;
    const i = toons.indexOf(t), older = toons[i + 1], newer = toons[i - 1];
    paint($('toon'), t);
    $('toonNo').textContent = 'No. ' + t.n + (t === latest ? ', the latest' : '');
    $('toonTitle').textContent = t.title;
    $('toonText').textContent = t.text;
    $('backLatest').hidden = t === latest;
    [['older', older], ['newer', newer], ['vOlder', older], ['vNewer', newer]].forEach(([id, x]) => setLink($(id), x));
    const others = toons.filter(x => x !== t);
    setLink($('random'), others[Math.floor(Math.random() * others.length)]);
    document.title = t === latest ? siteTitle : t.title + ' — leoAIToons no. ' + t.n;
    document.querySelectorAll('#grid a').forEach(a => a.hash === link(t) ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    if ($('viewer').open) paintViewer();
    if (older) new Image().src = file(older) + '.jpg';
  }
  function fromHash() {
    const m = /^#toon-(\d+)$/.exec(location.hash);
    return m ? toons.find(t => t.n === +m[1]) || latest : null;
  }
  window.addEventListener('hashchange', () => {
    const t = fromHash() || (/^#(latest)?$/.test(location.hash) ? latest : null);
    if (!t) return;
    show(t);
    const top = $('latest').getBoundingClientRect().top;
    if (!$('viewer').open && (top < -40 || top > innerHeight / 2)) $('latest').scrollIntoView({ behavior: 'instant' });
  });

  /* ---------- archive ---------- */
  let topic = '';
  $('grid').innerHTML = toons.map(t => `<li><a href="${link(t)}"><span class="thumb"><img src="thumbs/${file(t)}.webp" alt="" loading="lazy" decoding="async" ${t.size ? `width="${t.size[0]}" height="${t.size[1]}"` : ''}></span><span class="cap"><b></b> <small>No. ${t.n}</small></span></a></li>`).join('');
  [...$('grid').children].forEach((li, i) => {
    li.querySelector('b').textContent = toons[i].title;
    const img = li.querySelector('img');
    const full = () => { img.onerror = null; img.src = file(toons[i]) + '.jpg'; }; // no small copy made yet
    img.onerror = full;
  });
  const plain = s => s.toLowerCase().replace(/[’‘]/g, "'").normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function filter() {
    const q = plain($('search').value.trim());
    let shown = 0;
    [...$('grid').children].forEach((li, i) => {
      const t = toons[i];
      const ok = (!topic || t.topic === topic) && (!q || plain(t.title + ' ' + t.text + ' no. ' + t.n).includes(q));
      li.hidden = !ok; shown += ok;
    });
    $('none').hidden = shown > 0;
    $('none').textContent = shown ? '' : 'No cartoon matches. Try another word, or choose Everything.';
  }
  $('search').oninput = filter;
  document.querySelectorAll('[data-topic]').forEach(b => b.onclick = () => {
    topic = b.dataset.topic;
    document.querySelectorAll('[data-topic]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    filter();
  });

  /* ---------- enlarged viewer ---------- */
  const viewer = $('viewer');
  function zoom(on) {
    viewer.classList.toggle('zoomed', on);
    $('viewerZoom').setAttribute('aria-pressed', String(on));
    $('viewerZoom').textContent = on ? 'Fit' : 'Zoom in';
    const p = $('viewerPan');
    p.scrollTo((p.scrollWidth - p.clientWidth) / 2, 0);
  }
  function paintViewer() { paint($('viewerImg'), now); $('viewerTitle').textContent = now.title; zoom(false); }
  $('enlarge').onclick = () => { viewer.showModal(); document.documentElement.classList.add('locked'); paintViewer(); };
  $('viewerZoom').onclick = $('viewerImg').onclick = () => zoom(!viewer.classList.contains('zoomed'));
  $('viewerClose').onclick = () => viewer.close();
  $('viewerPan').onclick = e => { if (e.target === e.currentTarget) viewer.close(); };
  viewer.onclose = () => { document.documentElement.classList.remove('locked'); $('enlarge').focus({ preventScroll: true }); };

  /* ---------- arrow keys and swipes: left is newer to older, as on the page ---------- */
  const go = id => { if ($(id).hasAttribute('href')) $(id).click(); };
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input') || viewer.classList.contains('zoomed')) return;
    if (e.key === 'ArrowLeft') go('older');
    if (e.key === 'ArrowRight') go('newer');
  });
  [$('enlarge'), $('viewerPan')].forEach(el => {
    let x = null, y = 0;
    el.addEventListener('touchstart', e => { x = e.touches.length === 1 ? e.touches[0].clientX : null; y = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchend', e => {
      if (x === null || viewer.classList.contains('zoomed') || (window.visualViewport && visualViewport.scale > 1.05)) return;
      const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) { e.preventDefault(); go(dx > 0 ? 'older' : 'newer'); }
    });
  });

  /* ---------- share ---------- */
  let timer;
  const say = msg => { $('toast').textContent = msg; $('toast').classList.add('on'); clearTimeout(timer); timer = setTimeout(() => $('toast').classList.remove('on'), 2600); };
  $('share').onclick = async () => {
    const url = location.href.split('#')[0] + link(now);
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ title: now.title + ' — leoAIToons', url }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(url); say('Link copied'); } catch (e) { window.prompt('Copy this link', url); }
  };

  /* ---------- mobile, tablet and desktop views ---------- */
  const choices = [...document.querySelectorAll('[data-view-choice]')];
  const mark = () => choices.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.viewChoice === document.documentElement.dataset.view)));
  choices.forEach(b => b.onclick = () => { window.LEOAITOONS_VIEW.set(b.dataset.viewChoice); window.scrollTo(0, 0); });
  document.addEventListener('leoaitoons:view', mark);
  mark();

  show(fromHash() || latest);
})();
