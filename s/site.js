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
/* ===== v3 additions ===== */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const H = document.documentElement, reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const stopL = () => window.KS && KS.lenis && KS.lenis.stop(), startL = () => window.KS && KS.lenis && KS.lenis.start();

  /* quick request */
  const qd = $('#qdlg');
  if (qd) {
    document.addEventListener('click', e => { if (e.target.closest('[data-quick]')) { e.preventDefault(); qd.showModal(); stopL(); setTimeout(() => $('input', qd).focus(), 50); } });
    $('.x', qd).onclick = () => qd.close(); qd.addEventListener('click', e => { if (e.target === qd) qd.close(); }); qd.addEventListener('close', startL);
    const onS = () => H.classList.toggle('qon', scrollY > innerHeight * .8); addEventListener('scroll', onS, { passive: true }); onS();
  }

  /* autoplay galleries: every 4 s while visible, pause on hover / touch / focus */
  if (!reduce && 'IntersectionObserver' in window) $$('.gal').forEach(g => {
    const t = $('.track', g); if (!t || t.children.length < 2) return; g.classList.add('auto');
    let vis = false, hold = false, last = Date.now();
    new IntersectionObserver(e => vis = e[0].isIntersecting, { threshold: .6 }).observe(g);
    ['mouseenter', 'touchstart', 'focusin'].forEach(ev => g.addEventListener(ev, () => { hold = true; }, { passive: true }));
    ['mouseleave', 'focusout'].forEach(ev => g.addEventListener(ev, () => { hold = false; last = Date.now(); }));
    t.addEventListener('scroll', () => last = Date.now(), { passive: true });
    setInterval(() => {
      if (!vis || hold || document.hidden || Date.now() - last < 3800) return;
      const w = t.children[0].getBoundingClientRect().width + 10, end = t.scrollLeft >= t.scrollWidth - t.clientWidth - 4;
      t.scrollTo({ left: end ? 0 : t.scrollLeft + w, behavior: 'smooth' }); last = Date.now();
    }, 1000);
  });

  /* day track arrows */
  const dt = $('#dtrack');
  if (dt) $$('.dynav .gnav2').forEach(b => b.onclick = () => dt.scrollBy({ left: (b.classList.contains('n') ? 1 : -1) * (dt.children[0].getBoundingClientRect().width + 16), behavior: 'smooth' }));

  /* genplan pins */
  const gd = $('#gpdata');
  if (gd) {
    const P = JSON.parse(gd.textContent), card = $('#gpcard'), pins = $$('.gpin'), w = $('.gpw');
    const show = i => { const p = P[i]; pins.forEach(x => x.classList.toggle('on', +x.dataset.i === i)); $('img', card).src = p.im; $('img', card).alt = p.t; $('h3', card).textContent = p.t; $('p', card).textContent = p.d; const a = $('a', card); a.href = p.u; $('span', a).textContent = p.l; card.classList.add('on'); w.classList.add('on'); };
    pins.forEach(b => { b.addEventListener('click', () => show(+b.dataset.i)); b.addEventListener('mouseenter', () => innerWidth > 860 && show(+b.dataset.i)); });
    show(2);
    const sc = $('#gpscroll'); if (sc && innerWidth <= 860) requestAnimationFrame(() => sc.scrollLeft = (sc.scrollWidth - sc.clientWidth) * .3);
  }

  /* winter popup (aquapark) */
  const wp = $('#wpop');
  if (wp) {
    const k = 'kWpop'; let st = null; try { st = sessionStorage.getItem(k); } catch (e) { }
    if (st === 'min') wp.classList.add('min');
    $('.wmin', wp).onclick = () => { wp.classList.toggle('min'); try { sessionStorage.setItem(k, wp.classList.contains('min') ? 'min' : 'open'); } catch (e) { } };
    const mob = matchMedia('(max-width:860px)');
    let user = false; $('.wmin', wp).addEventListener('click', () => user = true);
    const onS = () => { wp.classList.toggle('gone', mob.matches && scrollY > innerHeight * .6); if (!mob.matches && !user) wp.classList.toggle('min', scrollY > innerHeight * .9 || st === 'min'); }; addEventListener('scroll', onS, { passive: true }); onS();
  }

  /* instagram reels: load embed only when near the viewport */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const el = e.target; io.unobserve(el); const f = document.createElement('iframe'); f.src = 'https://www.instagram.com/' + el.dataset.ig + '/embed/'; f.loading = 'lazy'; f.title = 'Instagram @kosino_termal'; f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture'); f.setAttribute('scrolling', 'no'); el.querySelector('.rf').append(f); }), { rootMargin: '400px' });
    $$('[data-ig]').forEach(el => io.observe(el));
  }

  /* languages: UA (source) / EN / HU for the interface and key headings */
  const T = {
    'Готель': ['Hotel', 'Szálloda'], 'Відновлення': ['Recovery', 'Gyógyulás'], 'SPA': ['SPA', 'SPA'], 'Ресторани': ['Restaurants', 'Éttermek'], 'Аквапарк': ['Aquapark', 'Aquapark'], 'Як доїхати': ['Getting here', 'Megközelítés'],
    'Забронювати': ['Book now', 'Foglalás'], 'Головна': ['Home', 'Főoldal'], 'Ціни': ['Prices', 'Árak'], 'Мій день': ['My day', 'Az én napom'], 'Сертифікат': ['Gift card', 'Ajándékkártya'],
    'Передзвоніть мені': ['Call me back', 'Hívjanak vissza'], 'Передзвонити': ['Call me', 'Visszahívás'], 'Квиток на день': ['Day ticket', 'Napijegy'], 'Номер з басейнами': ['Room with pools', 'Szoba fürdőkkel'], 'термальних басейнів': ['thermal pools', 'termálmedence'], 'вода цілий рік': ['water all year', 'víz egész évben'], 'Grand Hotel поруч': ['Grand Hotel next door', 'Grand Hotel a közelben'], 'Косино · Закарпаття': ['Kosino · Transcarpathia', 'Kosino · Kárpátalja'], 'Подивіться, як тут': ['See what it is like', 'Nézze meg'], 'Сторінки': ['Pages', 'Oldalak'], 'Телефони': ['Phones', 'Telefonok'], 'Адреса': ['Address', 'Cím'], 'Прокласти маршрут': ['Plan the route', 'Útvonaltervezés'],
    'Тепло, що піднялось з 1 200 метрів': ['Warmth that rose from 1,200 metres', 'Melegség 1200 méter mélyről'],
    'Забронювати номер': ['Book a room', 'Szobafoglalás'], 'Скільки коштує': ['How much is it', 'Mennyibe kerül'],
    'Від першого купання до сну': ['From the first swim to sleep', 'Az első fürdéstől az alvásig'], 'Ваш день у Косино': ['Your day at Kosino', 'Egy nap Kosinóban'],
    'Усе поруч, усе пішки': ['Everything within walking distance', 'Minden gyalog elérhető'], 'Генплан': ['Site map', 'Helyszínrajz'],
    'Зараз вигідно': ['Current offers', 'Aktuális ajánlatok'], 'Акції': ['Offers', 'Akciók'], 'Що кажуть ті, хто вже був': ['What our guests say', 'Mit mondanak a vendégek'], 'Відгуки гостей': ['Guest reviews', 'Vendégvélemények'],
    'Приїздіть': ['Come visit', 'Látogasson el'], 'Дорога': ['The road', 'Az út'], 'Спуск': ['Descent', 'Leereszkedés'],
    'Новий рік 2027 у Grand Hotel': ['New Year 2027 at the Grand Hotel', 'Szilveszter 2027 a Grand Hotelben'], 'Забронювати свято': ['Book the holiday', 'Ünnep foglalása'],
    'Швидка заявка': ['Quick request', 'Gyors ajánlatkérés'], 'Передзвонимо за 15 хвилин': ['We will call back in 15 minutes', '15 percen belül visszahívjuk'], 'Імʼя': ['Name', 'Név'], 'Телефон': ['Phone', 'Telefon'],
    'Номери поруч із гарячою водою': ['Rooms next to the hot water', 'Szobák a meleg víz mellett'], 'Оберіть свій номер': ['Choose your room', 'Válassza ki szobáját'],
    'Власне море в серці Закарпаття': ['A sea of your own in the heart of Transcarpathia', 'Saját tenger Kárpátalja szívében'],
    'Ресторани й бари': ['Restaurants & bars', 'Éttermek és bárok'], 'Тепло, яке залишається надовго': ['Warmth that stays with you', 'Tartós melegség'],
    'Вода, яка відновлює': ['Water that restores', 'Gyógyító víz'], 'Як доїхати до Косино': ['How to get to Kosino', 'Hogyan jut el Kosinóba'],
    'Забронюйте за хвилину': ['Book in a minute', 'Foglaljon egy perc alatt'], 'Подаруйте тепло': ['Give the gift of warmth', 'Ajándékozzon melegséget'], 'Мій день у Косино': ['My day at Kosino', 'Az én napom Kosinóban']
  };
  const nodes = () => $$('.uhf span,.uhvid small,.hd nav a,.hd .btn,.menu a,.menu .btn,.bar .btn,.qfab span,.ft .eyebrow,.ftp a,.ft .lnk,h1,h2,.eyebrow,.btn,.qdlg label,.lead');
  const setL = l => {
    const ix = l === 'en' ? 0 : l === 'hu' ? 1 : -1;
    nodes().forEach(el => {
      el.querySelectorAll ? null : null;
      const tn = [...el.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
      const src = el.dataset.ua || (el.querySelector('.w') ? el.textContent.replace(/\s+/g, ' ').trim() : tn ? tn.textContent.trim() : (el.children.length ? null : el.textContent.trim()));
      if (!src) return;
      const key = src.replace(/[\s\u00a0]+/g, ' ').trim();
      const hit = T[src] || T[key]; if (!hit && !el.dataset.ua) return;
      if (!el.dataset.ua) el.dataset.ua = src;
      const val = ix < 0 ? el.dataset.ua : (hit ? hit[ix] : el.dataset.ua);
      if (el.querySelector('.w')) { el.textContent = val; return; } // split headings: plain text
      if (tn) tn.textContent = tn.textContent.replace(tn.textContent.trim(), val); else el.textContent = val;
    });
    $$('[data-en]').forEach(el => { if (!el.dataset.uah) el.dataset.uah = el.innerHTML; el.innerHTML = ix < 0 ? el.dataset.uah : (ix ? el.dataset.hu : el.dataset.en) || el.dataset.uah; });
    H.lang = l === 'en' ? 'en' : l === 'hu' ? 'hu' : 'uk';
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
    try { localStorage.setItem('kLang', l); } catch (e) { }
  };
  $$('.lang button').forEach(b => b.onclick = () => setL(b.dataset.l));
  let l0 = 'uk'; try { l0 = localStorage.getItem('kLang') || 'uk'; } catch (e) { }
  if (l0 !== 'uk') addEventListener('load', () => setTimeout(() => setL(l0), 1500));
})();
(() => { const b = document.getElementById('uhvid'), d = document.getElementById('vdlg'); if (!b || !d) return; const v = d.querySelector('video');
  b.onclick = () => { d.showModal(); window.KS && KS.lenis && KS.lenis.stop(); v.play().catch(() => { }); };
  const c = () => d.close(); d.querySelector('.x').onclick = c; d.addEventListener('click', e => { if (e.target === d) c(); });
  d.addEventListener('close', () => { v.pause(); window.KS && KS.lenis && KS.lenis.start(); }); })();
(() => { const h = document.querySelector('.uhero,.ahero2,.ahero'); if (!h) return; const H = document.documentElement;
  const f = () => H.classList.toggle('onhero', scrollY < h.offsetHeight - 90); addEventListener('scroll', f, { passive: true }); f(); })();
