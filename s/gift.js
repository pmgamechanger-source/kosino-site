(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = n => Math.round(n).toLocaleString('uk-UA').replace(/\s/g, '\u00a0');
  const U = 'https://kosino.ua/wp-content/uploads/';
  const O = {
    pool: { l: 'Тривалість', per: true, o: [['3 години', 1300], ['Без обмежень', 2300]], v: o => 'Басейни · ' + o },
    spa: { l: 'Процедура', per: true, o: [['Wellness, 3 години', 3000], ['Wellness без обмежень', 5000], ['Масаж 60 хв', 1700], ['Стоун-масаж 90 хв', 2500]], v: o => o },
    hotel: { l: 'Номер на ніч', per: false, o: [['Мансарда Романтік', 13000], ['Стандарт', 14000], ['Сімейний', 18000], ['Люкс', 22000], ['Королівський', 25000]], v: o => 'Ніч у номері «' + o + '»' },
    sum: { l: 'Сума', per: false, o: [['1 000 грн', 1000], ['2 000 грн', 2000], ['5 000 грн', 5000], ['10 000 грн', 10000]], v: o => o }
  };
  const BG = ['2026/12/thermal-emeraldpool-02-kosino.jpeg.webp', '2026/12/wellness-outdoor-jacuzzi-01-kosino.jpeg.webp', '2026/05/room-royal-bedroom-01-grand-hotel-kosino.jpg.webp', '2026/12/wellness-lake-waterfall-01-kosino.jpeg.webp'];
  let t = 'pool', oi = 0, q = 2;
  $('#gsw').innerHTML = BG.map((b, i) => `<label><input type="radio" name="bg" value="${i}" ${i ? '' : 'checked'} aria-label="Фон ${i + 1}"><img src="${U + b}" alt=""></label>`).join('');
  $('#gno').textContent = 'Сертифікат № ' + String(Math.floor(1000 + Math.random() * 9000));
  const drawOpts = () => { const T = O[t]; $('#glo').textContent = T.l; $('#gopt').innerHTML = T.o.map(([n], i) => `<label><input type="radio" name="o" value="${i}" ${i === oi ? 'checked' : ''}><span>${n}</span></label>`).join(''); $('#gpp').hidden = !T.per; };
  const upd = () => {
    const T = O[t], [n, p] = T.o[oi], to = $('#gto').value.trim(), fr = $('#gfr').value.trim(), ms = $('#gms').value;
    $('#gval').textContent = T.v(n) + (T.per && q > 1 ? ' · ' + q + ' особи' : '');
    $('#gfor').textContent = (to ? 'Для ' + to : 'Для вас') + (fr ? ' · від ' + fr : '');
    $('#gmsg').textContent = ms; $('#gcn').textContent = ms.length + ' / 120';
    $('#gsum').textContent = fmt(p * (T.per ? q : 1)) + ' грн';
  };
  $('#gtype').addEventListener('change', e => { t = e.target.value; oi = 0; drawOpts(); upd(); });
  $('#gopt').addEventListener('change', e => { oi = +e.target.value; upd(); });
  $('#gpp').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; q = Math.max(1, Math.min(10, q + +b.dataset.d)); $('#gq').textContent = q; upd(); });
  $('#gsw').addEventListener('change', e => { const im = $('#gbg'); im.style.opacity = 0; setTimeout(() => { im.src = U + BG[+e.target.value]; im.style.opacity = 1; }, 180); });
  ['#gto', '#gfr', '#gms'].forEach(s => $(s).addEventListener('input', upd));
  $('#gbg').style.transition = 'opacity .3s';
  $('#gf').addEventListener('submit', e => {
    e.preventDefault(); const m = $('#gmsgx'), n = $('#gn'), p = $('#gp');
    if (!n.value.trim()) { m.textContent = 'Як до вас звертатися?'; n.focus(); return; }
    if (p.value.replace(/\D/g, '').length < 10) { m.textContent = 'Перевірте номер телефону.'; p.focus(); return; }
    m.style.color = 'var(--mineral)'; m.textContent = 'Дякуємо! Це демоверсія, тому замовлення не надіслано. Менеджер зазвичай передзвонює протягом 15 хвилин.';
  });
  const pre = new URLSearchParams(location.search).get('type'); if (O[pre]) { t = pre; $(`#gtype input[value=${pre}]`).checked = true; }
  drawOpts(); upd();
})();
