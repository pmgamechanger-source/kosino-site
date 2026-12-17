/* Kosino test site: shared interactions for inner pages */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const H = document.documentElement, reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const refresh = () => window.ScrollTrigger && ScrollTrigger.refresh();

  /* header state for sticky tabs */
  const hd = $('#hd');
  if (hd) new MutationObserver(() => H.classList.toggle('hd-up', hd.classList.contains('up'))).observe(hd, { attributes: true, attributeFilter: ['class'] });

  /* reveal */
  const ins = $$('[data-in]');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    ins.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else ins.forEach(el => el.classList.add('in'));

  /* swipe galleries */
  $$('.gal').forEach(g => {
    const t = $('.track', g), items = [...t.children], cnt = $('.cnt', g), p = $('.gnav.p', g), n = $('.gnav.n', g);
    if (items.length < 2) return;
    let dots = null;
    if (!cnt) { dots = document.createElement('div'); dots.className = 'dots'; dots.innerHTML = items.map(() => '<i></i>').join(''); g.append(dots); }
    const per = () => Math.max(1, Math.round(t.clientWidth / items[0].getBoundingClientRect().width));
    const upd = () => {
      const w = items[0].getBoundingClientRect().width + 10, i = Math.round(t.scrollLeft / w), k = per();
      if (cnt) cnt.textContent = Math.min(items.length, i + 1) + (k > 1 ? '–' + Math.min(items.length, i + k) : '') + ' / ' + items.length;
      if (dots) [...dots.children].forEach((d, j) => d.classList.toggle('on', j === i));
      if (p) p.disabled = t.scrollLeft < 4;
      if (n) n.disabled = t.scrollLeft > t.scrollWidth - t.clientWidth - 4;
    };
    const step = d => t.scrollBy({ left: d * (items[0].getBoundingClientRect().width + 10), behavior: reduce ? 'auto' : 'smooth' });
    p && (p.onclick = () => step(-1)); n && (n.onclick = () => step(1));
    t.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); addEventListener('resize', upd); upd();
    t.tabIndex = 0; t.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  });

  /* generic tab filter helper */
  const filterTabs = (tabs, onSel) => {
    const bs = $$('[role=tab]', tabs);
    bs.forEach(b => b.addEventListener('click', () => { bs.forEach(x => x.setAttribute('aria-selected', x === b)); onSel(b.dataset.f, b); }));
  };
  const keepInView = list => { const r = list.getBoundingClientRect(); if (r.top < 0) { const y = r.top + scrollY - 140; window.KS && KS.lenis ? KS.lenis.scrollTo(y, { duration: .8 }) : scrollTo({ top: y, behavior: 'smooth' }); } };

  /* ---- hotel ---- */
  const rlist = $('#rlist');
  if (rlist) {
    let f = 'all';
    const apply = () => { $$('.room', rlist).forEach(r => r.hidden = !(f === 'all' || r.dataset.cat.split(' ').includes(f))); refresh(); };
    filterTabs($('#rtabs'), v => { f = v; apply(); keepInView(rlist); });
    const sb = $('#rsort'), orig = $$('.room', rlist);
    sb.onclick = () => { const on = sb.getAttribute('aria-pressed') !== 'true'; sb.setAttribute('aria-pressed', on); (on ? [...orig].sort((a, b) => a.dataset.price - b.dataset.price) : orig).forEach(r => rlist.append(r)); refresh(); };
    const dlg = $('#rdlg');
    let R = null;
    fetch('/s/rooms.json').then(r => r.json()).then(j => R = j);
    rlist.addEventListener('click', e => {
      const b = e.target.closest('[data-room]'); if (!b || !R) return; const r = R[b.dataset.room];
      $('.rdh', dlg).innerHTML = `<p class="eyebrow">Grand Hotel Kosino</p><h3 class="h2">${r.name}</h3><p class="rmeta" style="margin-top:12px"><span>${r.guests}</span><span>${r.area} м²</span><span><b>${r.price.toLocaleString('uk-UA')} грн</b> за ніч</span></p><a class="btn" href="/booking/?room=${b.dataset.room}">Забронювати <i aria-hidden="true"></i></a>`;
      $('.rdp', dlg).innerHTML = r.img.map((u, i) => `<img src="${u}" alt="${r.name}, фото ${i + 1}" loading="lazy">`).join('');
      dlg.showModal(); window.KS && KS.lenis && KS.lenis.stop();
    });
    const close = () => { dlg.close(); };
    $('.x', dlg).onclick = close; dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
    dlg.addEventListener('close', () => window.KS && KS.lenis && KS.lenis.start());
  }

  /* ---- tabbed panels (spa massage) ---- */
  $$('.mtabs').forEach(m => { const bs = $$('[role=tab]', m); bs.forEach(b => b.onclick = () => { bs.forEach(x => x.setAttribute('aria-selected', x === b)); $$('.tpanel', m).forEach(p => p.hidden = p.id !== b.dataset.t); refresh(); }); });

  /* ---- restaurants: intent tabs + open now (Kyiv time, summer = Jun–Aug) ---- */
  const vlist = $('#vlist');
  if (vlist) {
    const now = () => { const d = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Kyiv' })); return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes(), summer: [5, 6, 7].includes(d.getMonth()) }; };
    const st = v => {
      const [days, time, kind] = v.dataset.rule.split('|');
      if (kind === 'closed') return ['off', v.querySelector('.vsub').textContent.includes('реконструк') ? 'На реконструкції' : 'Не працює'];
      if (kind === 'call') return ['', 'За телефоном'];
      const N = now();
      if (kind === 'summer' && !N.summer) return ['off', 'Улітку'];
      const ds = days.includes('-') ? [0, 1, 2, 3, 4, 5, 6] : days.split(',').map(Number);
      const [a, b] = time.split('-').map(x => { const [h, m] = x.split(':'); return h * 60 + +m; });
      return ds.includes(N.day) && N.min >= a && N.min < b ? ['ok', 'Відкрито'] : ['off', 'Зачинено зараз'];
    };
    const vs = $$('.venue', vlist);
    vs.forEach(v => { const [c, t] = st(v), ch = $('.vst', v); ch.className = 'chip vst ' + c; ch.textContent = t; v.dataset.open = c === 'ok' ? 1 : 0; });
    let f = 'all', open = false;
    const apply = () => { let n = 0; vs.forEach(v => { const show = (f === 'all' || v.dataset.tags.split(' ').includes(f)) && (!open || v.dataset.open === '1'); v.hidden = !show; n += show; }); $('#vempty').hidden = n > 0; refresh(); };
    filterTabs($('#vtabs'), v => { f = v; apply(); keepInView(vlist); });
    const ob = $('#vopen'); ob.onclick = () => { open = !open; ob.setAttribute('aria-pressed', open); apply(); };
  }

  /* ---- aquapark: intensity tabs ---- */
  const slist = $('#slist');
  if (slist) filterTabs($('#stabs'), v => { $$('.slide', slist).forEach(s => { s.hidden = v !== '0' && s.dataset.lv !== v; s.classList.add('in'); }); refresh(); keepInView(slist); });

  /* ---- demo forms ---- */
  $$('form[data-demo]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); const m = $('.msg', f), bad = $$('[required]', f).find(i => !i.value.trim() || (i.type === 'tel' && i.value.replace(/\D/g, '').length < 9));
    if (bad) { m.textContent = bad.type === 'tel' ? 'Перевірте номер телефону.' : 'Заповніть, будь ласка, усі поля.'; bad.focus(); return; }
    m.textContent = 'Дякуємо! Це демоверсія, тому заявку не надіслано. Зателефонуйте: 067 903 55 00.'; f.reset();
  }));
  /* phone mask: 0XX XXX XX XX */
  $$('input[type=tel]').forEach(i => i.addEventListener('input', () => { let d = i.value.replace(/\D/g, ''); if (d.startsWith('380')) d = d.slice(2); d = d.slice(0, 10); i.value = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 8), d.slice(8, 10)].filter(Boolean).join(' '); }));

  /* ---- route page: hash #from=City ---- */
  const go = () => { const m = decodeURIComponent(location.hash).match(/from=([^&]+)/); if (!m) return; const b = $$('.chips [data-c]').find(x => x.dataset.c === m[1]); if (b) setTimeout(() => b.click(), 400); };
  if ($('#vmap')) { addEventListener('load', go); addEventListener('hashchange', go); }
  const cg = $('#copyg'); if (cg) cg.onclick = async () => { const t = '48.25943, 22.49210'; try { await navigator.clipboard.writeText(t); cg.textContent = 'GPS скопійовано'; } catch (e) { cg.textContent = t; } setTimeout(() => cg.textContent = 'Скопіювати GPS', 2600); };

  /* ---- videos: play only on screen ---- */
  $$('video[autoplay]').forEach(v => { if (reduce) { v.removeAttribute('autoplay'); v.pause(); return; } new IntersectionObserver(e => e[0].isIntersecting ? v.play().catch(() => {}) : v.pause()).observe(v); });

  /* ---- counters ---- */
  $$('[data-count]').forEach(el => { const v = +el.dataset.count; if (reduce || !('IntersectionObserver' in window)) return; el.textContent = '0'; const io = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; io.disconnect(); const t0 = performance.now(); const f = t => { const k = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(v * e).toLocaleString('uk-UA').replace(/\s/g, '\u00a0'); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }); io.observe(el); });
})();
