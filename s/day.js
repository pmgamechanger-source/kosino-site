(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = n => Math.round(n).toLocaleString('uk-UA').replace(/\s/g, '\u00a0');
  const val = n => { const e = $(`input[name=${n}]:checked`); return e && e.value; };
  const want = () => $$('input[name=x]:checked').map(e => e.value);
  function plan() {
    const w = val('w'), l = val('l'), d = val('d'), x = want(), T = [];
    const ppl = w === 'solo' ? 1 : w === 'friends' ? 4 : 2, kids = w === 'kids';
    let cost = 0;
    const add = (t, b, p, a, h) => T.push({ t, b, p, a, h });
    if (l === 'stay') add('14:00', 'Заселення в Grand Hotel', 'Басейни, SPA & Wellness і повний пансіон уже входять у вартість.', 'Обрати номер', '/hotel/');
    else add('10:00', 'Приїзд і перший захід у воду', 'Почніть зі Смарагдового басейну, +38 °C: 15–20 хвилин, потім відпочинок на лежаку.', 'Як купатися', '/vidnovlennia/#how');
    const st = l === 'stay' ? 15 : 10;
    let h = st + (l === 'stay' ? 0 : 1);
    const at = () => String(Math.floor(h)).padStart(2, '0') + ':' + (h % 1 ? '30' : '00');
    if (x.includes('water') || x.includes('heal')) { add(at(), 'Золотий кран здоровʼя', 'Найбільший термальний басейн із джакузі у формі келиха й чашки.', 'Усі басейни', '/#pools'); h += 1; }
    if (kids) { add(at(), 'Дитячий басейн', 'Плавний спуск, гірка-восьминіг і +31 °C.', '', ''); h += 1; }
    if (x.includes('heal')) { add(at(), 'Контраст: Інь-Ян і Кнайпа', 'По кілька хвилин у гарячій і холодній воді, щоб потренувати судини.', 'Чим корисно', '/vidnovlennia/'); h += 1; }
    if (x.includes('food') && h <= 13.5 || (x.includes('food') && l === '3')) { const fh = Math.max(h, 12.5); h = fh; add(at(), 'Обід в Iváncsó Birtok', 'Бограч, гуляш і торгоня. Ресторан працює щодня 07:30–21:00.', 'Ресторани', '/restorany/'); h += 1; if (l !== 'stay') cost += 0; }
    if (x.includes('sauna') && h < 18.5) { add(at(), 'Королівські сауни', 'Римська, травʼяна, хамам, угорська й крижана печера. Щодня 10:00–19:00.', 'Сауни', '/spa/#saunas'); h += 1.5; }
    if (x.includes('massage') && h < 19) { add(at(), 'Масаж, 60 хвилин', 'Найкраще після термальної води. Запис: 067 907 55 00.', 'Ціни на масаж', '/spa/#massage'); h += 1; cost += 1700 * Math.min(ppl, 2); }
    if (l !== '3' && (x.includes('water') || x.includes('heal'))) { add(at(), 'Вечірнє купання', 'Тепла вода за 1–2 години до сну допомагає швидше заснути.', '', ''); h += 1; }
    if (l !== '3' && x.includes('food')) { h = Math.max(h, 19); add(at(), 'Вечеря', l === 'stay' ? 'Входить у повний пансіон.' : 'Угорська кухня в Iváncsó Birtok до 21:00.', '', ''); h += 1; }
    if (x.includes('night')) { if (d === 'we') add('20:00', 'Рок-бар', 'Пʼятниця й субота, 20:00–23:00: локальні коктейлі й рок.', 'Бари', '/restorany/'); else add(at() < '20:00' ? at() : '19:00', 'Лобі-бар', 'Кава чи коктейль до 20:00. Рок-бар працює лише в пт і сб.', 'Бари', '/restorany/'); }
    if (l === 'stay') add('Ранок', 'Сніданок і ранкове купання', 'Виїзд без поспіху: басейни відкриті й у день виїзду.', '', '');
    if (l === '3') cost += 1300 * ppl; else if (l === 'day') cost += 2300 * ppl;
    const hotel = l === 'stay';
    return { T, cost, ppl, hotel, kids };
  }
  function draw() {
    const { T, cost, ppl, hotel, kids } = plan();
    $('#tl').innerHTML = T.map(i => `<li><time>${i.t}</time><span class="dot"></span><div><b>${i.b}</b><p>${i.p}</p>${i.a ? `<a href="${i.h}">${i.a} →</a>` : ''}</div></li>`).join('');
    $('#dsum').innerHTML = hotel
      ? `<p><b>Номер від 13 000 грн за ніч</b> для двох дорослих: басейни, SPA і харчування вже включені.</p><div class="cta"><a class="btn" href="/booking/">Забронювати номер <i aria-hidden="true"></i></a><a class="btn ghost" href="/hotel/">Усі номери</a></div>`
      : `<p>Орієнтовно <b>${fmt(cost)} грн</b> за ${ppl} ${ppl === 1 ? 'дорослого' : 'дорослих'}${kids ? ', діти до 150 см безкоштовно' : ''}. Квитки ${val('l') === '3' ? 'на 3 години' : 'без обмежень часу'}.</p><div class="cta"><a class="btn" href="/booking/?type=day">Забронювати квитки <i aria-hidden="true"></i></a><a class="btn ghost" href="/sertyfikat/">Подарувати такий день</a></div>`;
  }
  $('#df').addEventListener('change', draw); draw();
})();
