/* Booking: hotel room (dates → guests → room → contacts) or day pass (date → tickets → contacts). Demo, nothing is sent. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = n => Math.round(n).toLocaleString('uk-UA').replace(/\s/g, '\u00a0');
  const MON = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
  const MONN = ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'];
  const WD = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
  const CAP = { royal: [2, 4], lux: [3, 6], mansard2: [6, 8], family2: [4, 6], familydx: [3, 5], mansardfam: [3, 6], family: [3, 4], access: [3, 4], mansard: [2, 4], standart: [2, 3], romantik: [2, 3] };
  const TICK = [['a3', 'Дорослий, 3 години', 1300], ['au', 'Дорослий, без обмежень', 2300], ['k', 'Дитина до 150 см', 0], ['v3', 'Учасник бойових дій, 3 години', 700], ['vu', 'Учасник бойових дій, без обмежень', 1400], ['w3', 'Wellness, дорослий, 3 години', 3000]];
  const S = { m: 'hotel', a: 2, c: 0, ci: null, co: null, day: null, room: null, t: { a3: 2, au: 0, k: 0, v3: 0, vu: 0, w3: 0 }, view: null };
  let R = {};
  const today = new Date(); today.setHours(0, 0, 0, 0);
  S.view = new Date(today.getFullYear(), today.getMonth(), 1);
  const dd = d => d.getDate() + ' ' + MON[d.getMonth()];
  const nights = () => S.ci && S.co ? Math.round((S.co - S.ci) / 864e5) : 0;
  const holiday = () => { if (!S.ci) return false; const end = S.co || S.ci; for (let d = new Date(S.ci); d <= end; d.setDate(d.getDate() + 1)) { const m = d.getMonth(), x = d.getDate(); if ((m === 11 && x >= 31) || (m === 0 && x <= 5)) return true; } return false; };

  /* ---------- calendar ---------- */
  const cal = $('#cal');
  function drawCal() {
    const two = innerWidth > 980, months = [S.view, new Date(S.view.getFullYear(), S.view.getMonth() + 1, 1)].slice(0, two ? 2 : 1);
    const canPrev = S.view > new Date(today.getFullYear(), today.getMonth(), 1);
    cal.innerHTML = `<div class="cnav"><button type="button" class="cp" aria-label="Попередній місяць" ${canPrev ? '' : 'disabled'}></button><button type="button" class="cn" aria-label="Наступний місяць"></button></div><div class="cms">` + months.map(m => {
      const first = (new Date(m.getFullYear(), m.getMonth(), 1).getDay() + 6) % 7, days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
      let h = `<div class="cm"><p class="cmt">${MONN[m.getMonth()]} ${m.getFullYear()}</p><div class="cg">` + WD.map(w => `<span class="wd">${w}</span>`).join('') + '<span></span>'.repeat(first);
      for (let i = 1; i <= days; i++) {
        const d = new Date(m.getFullYear(), m.getMonth(), i), t = +d, past = d < today;
        let cls = '';
        if (S.m === 'hotel') { if (S.ci && t === +S.ci) cls = 's'; if (S.co && t === +S.co) cls = 'e'; if (S.ci && S.co && d > S.ci && d < S.co) cls = 'r'; }
        else if (S.day && t === +S.day) cls = 's e';
        const hol = (m.getMonth() === 11 && i >= 31) || (m.getMonth() === 0 && i <= 5);
        h += `<button type="button" class="cd ${cls}${hol ? ' hol' : ''}" data-t="${t}" ${past ? 'disabled' : ''} aria-label="${i} ${MON[m.getMonth()]}" aria-pressed="${!!cls}">${i}</button>`;
      }
      return h + '</div></div>';
    }).join('') + '</div>';
    $('.cp', cal).onclick = () => { S.view = new Date(S.view.getFullYear(), S.view.getMonth() - 1, 1); drawCal(); };
    $('.cn', cal).onclick = () => { S.view = new Date(S.view.getFullYear(), S.view.getMonth() + 1, 1); drawCal(); };
  }
  cal.addEventListener('click', e => {
    const b = e.target.closest('.cd'); if (!b || b.disabled) return; const d = new Date(+b.dataset.t);
    if (S.m === 'day') S.day = d;
    else if (!S.ci || S.co || d <= S.ci) { S.ci = d; S.co = null; }
    else S.co = d;
    drawCal(); update();
  });
  /* swipe months on touch */
  let sx = 0; cal.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  cal.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 60) { const b = $(dx < 0 ? '.cn' : '.cp', cal); b && !b.disabled && b.click(); } });

  /* ---------- guests & tickets ---------- */
  $('#hguests').addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k, d = +b.dataset.d;
    S[k] = Math.max(k === 'a' ? 1 : 0, Math.min(k === 'a' ? 8 : 6, S[k] + d)); update();
  });
  const tk = $('#tickets');
  tk.innerHTML = TICK.map(([k, n, p]) => `<div class="stp"><div><b>${n}</b><small>${p ? fmt(p) + ' грн' : 'безкоштовно'}</small></div><div class="sb"><button type="button" data-t="${k}" data-d="-1" aria-label="Менше">−</button><output id="t_${k}">0</output><button type="button" data-t="${k}" data-d="1" aria-label="Більше">+</button></div></div>`).join('');
  tk.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b) return; const k = b.dataset.t; S.t[k] = Math.max(0, Math.min(20, S.t[k] + +b.dataset.d)); update(); });

  /* ---------- rooms ---------- */
  const rp = $('#rpick');
  function drawRooms() {
    const n = Math.max(1, nights()), list = Object.entries(R).filter(([k]) => CAP[k] && S.a <= CAP[k][0] && S.a + S.c <= CAP[k][1]).sort((a, b) => a[1].price - b[1].price);
    if (S.room && !list.find(([k]) => k === S.room)) S.room = null;
    const idx = list.findIndex(([k]) => k === S.room), lim = S.all || idx > 4 ? list.length : 5, more = list.length - lim;
    rp.innerHTML = list.length ? list.slice(0, lim).map(([k, r]) => `<label class="rc${S.room === k ? ' on' : ''}"><input type="radio" name="room" value="${k}" ${S.room === k ? 'checked' : ''}><img src="${r.img[0]}" alt="" loading="lazy"><span class="rcb"><b>${r.name}</b><small>${r.guests} · ${r.area} м²</small></span><span class="rcp"><b>${fmt(r.price * n)} грн</b><small>${nights() ? n + ' ' + (n === 1 ? 'ніч' : n < 5 ? 'ночі' : 'ночей') : 'за ніч'}</small></span></label>`).join('') + (more > 0 ? `<button type="button" class="btn ghost rmore" id="rmore">Ще ${more} ${more < 5 ? 'номери' : 'номерів'}</button>` : '')
      : '<p class="muted">Для такої кількості гостей підійде кілька номерів. Залиште контакти, менеджер підбере варіант.</p>';
  }
  rp.addEventListener('click', e => { if (e.target.closest('#rmore')) { S.all = true; drawRooms(); } });
  rp.addEventListener('change', e => { S.room = e.target.value; update(); if (innerWidth < 980) $('#t4').scrollIntoView({ behavior: 'smooth', block: 'start' }); });

  /* ---------- summary ---------- */
  function lines() {
    const L = [];
    if (S.m === 'hotel') {
      if (S.ci) L.push(['Дати', S.co ? dd(S.ci) + ' – ' + dd(S.co) : 'заїзд ' + dd(S.ci)]);
      L.push(['Гості', S.a + ' дор.' + (S.c ? ' + ' + S.c + ' діт.' : '')]);
      if (S.room) L.push(['Номер', R[S.room].name]);
      return { L, total: S.room ? R[S.room].price * Math.max(1, nights()) : 0 };
    }
    if (S.day) L.push(['Дата', dd(S.day)]);
    let total = 0; TICK.forEach(([k, n, p]) => { if (S.t[k]) { L.push([n, S.t[k] + ' × ' + (p ? fmt(p) : '0') + ' грн']); total += S.t[k] * p; } });
    return { L, total };
  }
  function update() {
    const H = S.m === 'hotel';
    $('#t1t').textContent = H ? 'Дати' : 'Дата'; $('#srooms').hidden = !H; $('#hguests').hidden = !H; tk.hidden = H; $('#t4n').textContent = H ? 4 : 3;
    $('#t2').querySelector('b').textContent = H ? 'Гості' : 'Квитки';
    $('#dsum').textContent = H ? (S.ci ? (S.co ? dd(S.ci) + ' – ' + dd(S.co) + ' · ' + nights() + ' ' + (nights() === 1 ? 'ніч' : nights() < 5 ? 'ночі' : 'ночей') : 'оберіть дату виїзду') : 'оберіть дату заїзду') : (S.day ? dd(S.day) : 'оберіть дату');
    $('#gsum').textContent = H ? S.a + ' дор.' + (S.c ? ' + ' + S.c + ' діт.' : '') : '';
    $('#oa').textContent = S.a; $('#oc').textContent = S.c;
    TICK.forEach(([k]) => $('#t_' + k).textContent = S.t[k]);
    const hn = $('#hnote'); hn.hidden = !(H && holiday()); hn.textContent = 'На 31.12–05.01 діють святкові тарифи: менеджер підтвердить точну ціну.';
    if (H) { drawRooms(); $('#rsum').textContent = S.room ? R[S.room].name : ''; }
    const { L, total } = lines();
    $('#bsl').innerHTML = L.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('');
    const ready = H ? S.ci && S.co && S.room : S.day && total > 0 || (S.day && S.t.k > 0);
    const tt = total ? fmt(total) + ' грн' : '—';
    $('#btot').textContent = tt; $('#mtot').textContent = tt;
    $('#mbk').textContent = H && S.room ? R[S.room].name : 'Разом';
    $('#bph').innerHTML = H && S.room ? `<img src="${R[S.room].img[0]}" alt="">` : `<img src="https://kosino.ua/wp-content/uploads/2026/12/${H ? 'wellness-thermal-pool-01' : 'thermal-tappool-05'}-kosino.jpeg.webp" alt="">`;
    [$('#bgo'), $('#mgo')].forEach(b => b.classList.toggle('dim', !ready));
    $('#bsk').textContent = H ? 'Номер у Grand Hotel' : 'Басейни на день';
  }

  /* ---------- submit ---------- */
  function submit() {
    const H = S.m === 'hotel', msg = $('#bmsg');
    const need = H ? (!S.ci ? ['#t1', 'Оберіть дату заїзду'] : !S.co ? ['#t1', 'Оберіть дату виїзду'] : !S.room ? ['#t3', 'Оберіть номер'] : null) : (!S.day ? ['#t1', 'Оберіть дату'] : !Object.values(S.t).some(Boolean) ? ['#t2', 'Додайте квитки'] : null);
    const n = $('#bn'), p = $('#bp');
    const miss = need || (!n.value.trim() ? ['#t4', 'Як до вас звертатися?', n] : p.value.replace(/\D/g, '').length < 10 ? ['#t4', 'Перевірте номер телефону', p] : null);
    if (miss) { msg.textContent = miss[1]; $(miss[0]).scrollIntoView({ behavior: 'smooth', block: 'center' }); miss[2] && setTimeout(() => miss[2].focus(), 400); return; }
    msg.textContent = '';
    const { L, total } = lines();
    $('#dtx').textContent = n.value.trim() + ', менеджер передзвонить на ' + p.value + ' і підтвердить бронювання. Це демоверсія: насправді запит не надіслано.';
    $('#dl').innerHTML = L.concat([['Разом', total ? fmt(total) + ' грн' : '—']]).map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('');
    const d = $('#done'); d.hidden = false; window.KS && KS.lenis && KS.lenis.stop(); $('.btn', d).focus();
  }
  $('#bgo').onclick = submit; $('#mgo').onclick = submit;
  addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#done').hidden) { $('#done').hidden = true; window.KS && KS.lenis && KS.lenis.start(); } });

  /* ---------- mode ---------- */
  const segs = $$('.seg [role=tab]');
  const setMode = m => { S.m = m; segs.forEach(b => b.setAttribute('aria-selected', b.dataset.m === m)); drawCal(); update(); history.replaceState(null, '', m === 'day' ? '?type=day' : location.pathname + (S.room ? '?room=' + S.room : '')); };
  segs.forEach(b => b.onclick = () => setMode(b.dataset.m));
  addEventListener('resize', () => { clearTimeout(drawCal.t); drawCal.t = setTimeout(drawCal, 150); });

  const q = new URLSearchParams(location.search);
  fetch('/s/rooms.json').then(r => r.json()).then(j => {
    R = j; const rm = q.get('room'); if (rm && R[rm]) { S.room = rm; S.a = Math.min(S.a, CAP[rm][0]); }
    setMode(q.get('type') === 'day' ? 'day' : 'hotel');
  });
  drawCal(); update();
})();
