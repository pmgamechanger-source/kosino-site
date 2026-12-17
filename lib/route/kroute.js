/* Kosino route map: own styled map, address search and driving route inside the page.
   Map: MapLibre GL (self-hosted) + OpenFreeMap vector tiles (OSM data), restyled to the site palette.
   Search: Nominatim (OSM) with address-level suggestions. Route: OSRM (OSM).
   Fallback without WebGL or when a service is down: Google Maps embed in the same block (no new tab). */
(function () {
  'use strict';
  var BASE = (document.currentScript && document.currentScript.src || '/lib/route/kroute.js').replace(/kroute\.js.*$/, '');
  var DEST = { lon: 22.49210, lat: 48.25943 };
  var DEST_LABEL = 'Термальні води Косино';
  var DEST_ADDR = 'Закарпатська область, Берегівський район, село Косонь, Урочище 1';
  var CITIES = {
    'Ужгород': [22.2879, 48.6208], 'Мукачево': [22.7178, 48.4393], 'Берегове': [22.6440, 48.2057],
    'Львів': [24.0297, 49.8397], 'Київ': [30.5234, 50.4501], 'Будапешт': [19.0402, 47.4979],
    'Івано-Франківськ': [24.7111, 48.9226], 'Хуст': [23.2895, 48.1793], 'Тернопіль': [25.5948, 49.5535],
    'Дебрецен': [21.6273, 47.5316], 'Одеса': [30.7233, 46.4825], 'Чоп': [22.2047, 48.4344]
  };
  var libP = null;
  function loadLib() {
    if (window.maplibregl) return Promise.resolve(window.maplibregl);
    if (libP) return libP;
    libP = new Promise(function (res, rej) {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = BASE + 'maplibre-gl.css'; document.head.appendChild(l);
      var s = document.createElement('script'); s.src = BASE + 'maplibre-gl.js'; s.async = true;
      s.onload = function () { window.maplibregl ? res(window.maplibregl) : rej(new Error('no lib')); };
      s.onerror = rej; document.head.appendChild(s);
    });
    return libP;
  }
  function webgl() { try { var c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
  function fmtKm(m) { var k = m / 1000; return (k < 10 ? k.toFixed(1).replace('.', ',') : Math.round(k).toLocaleString('uk-UA').replace(/\s/g, '\u00a0')) + '\u00a0км'; }
  function fmtT(s) { var m = Math.round(s / 60), h = Math.floor(m / 60); m = m % 60; return h ? h + '\u00a0год' + (m ? ' ' + m + '\u00a0хв' : '') : m + '\u00a0хв'; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function gEmbed(o) {
    return 'https://www.google.com/maps?' + (o ? 'saddr=' + encodeURIComponent(o) + '&daddr=' + DEST.lat + ',' + DEST.lon : 'q=' + DEST.lat + ',' + DEST.lon) + '&hl=uk&output=embed';
  }
  function gNav(o) { return 'https://www.google.com/maps/dir/?api=1&destination=' + DEST.lat + ',' + DEST.lon + (o ? '&origin=' + encodeURIComponent(o) : '') + '&travelmode=driving'; }

  function restyle(style, C) {
    style.layers.forEach(function (L) {
      var id = L.id, p = L.paint = L.paint || {}, ly = L.layout = L.layout || {};
      if (L.type === 'background') p['background-color'] = C.paper;
      else if (L.type === 'fill') {
        if (/water/.test(id)) { p['fill-color'] = C.water; delete p['fill-pattern']; }
        else if (/park|wood|forest|grass|landcover|green|scrub|farm/.test(id)) { p['fill-color'] = C.green; p['fill-opacity'] = .55; delete p['fill-pattern']; }
        else if (/building/.test(id)) { p['fill-color'] = C.build; p['fill-opacity'] = .6; delete p['fill-outline-color']; }
        else if (/landuse|residential|urban|place/.test(id)) { p['fill-color'] = C.urban; p['fill-opacity'] = .7; }
        else if (/aeroway|airport/.test(id)) p['fill-color'] = C.urban;
      } else if (L.type === 'line') {
        if (/water|river|stream|canal/.test(id)) p['line-color'] = C.water;
        else if (/boundary|admin/.test(id)) { p['line-color'] = C.border; }
        else if (/rail/.test(id)) p['line-color'] = C.rail;
        else if (/casing/.test(id)) p['line-color'] = C.casing;
        else if (/motorway|trunk/.test(id)) p['line-color'] = C.major;
        else if (/highway|road|street|tunnel|bridge|path|minor|primary|secondary|tertiary|service|track/.test(id)) p['line-color'] = '#ffffff';
      } else if (L.type === 'symbol') {
        if (ly['text-field'] && /name/.test(JSON.stringify(ly['text-field']))) ly['text-field'] = ['coalesce', ['get', 'name:uk'], ['get', 'name']];
        if (ly['text-field']) { p['text-color'] = /water|river|sea|lake/.test(id) ? C.waterText : C.text; p['text-halo-color'] = C.paper; p['text-halo-width'] = 1.4; }
        if (ly['icon-image'] && /poi/.test(id)) ly.visibility = 'none';
      }
    });
    return style;
  }

  function KRoute(o) {
    var C = Object.assign({ paper: '#f3efe6', water: '#bcd9d4', waterText: '#3f7a74', green: '#dfe6d4', build: '#e4ddd0', urban: '#ece6da', border: '#7f8b84', rail: '#d6cfc2', casing: '#ddd5c6', major: '#fbe6d6', text: '#26322c', accent: '#b04e1d', ink: '#14201b' }, o.colors || {});
    var input = o.input, form = o.form, st = o.status, mapEl = o.map, res = o.result, chips = o.chips || [], geoBtn = o.geo;
    var map = null, ready = null, gframe = null, origin = null, destMk = null, oriMk = null, anim = 0, mode = 'map';
    mapEl.classList.add('kr-map');

    /* ---------- map ---------- */
    function fallback() {
      mode = 'google';
      if (map) { try { map.remove(); } catch (e) { } map = null; }
      mapEl.innerHTML = ''; gframe = document.createElement('iframe');
      gframe.title = 'Карта проїзду до Косино'; gframe.loading = 'lazy'; gframe.src = gEmbed(origin && origin.q);
      gframe.className = 'kr-gframe'; mapEl.appendChild(gframe);
    }
    function initMap() {
      if (ready) return ready;
      if (!webgl()) { fallback(); return ready = Promise.resolve(false); }
      mapEl.classList.add('kr-loading');
      ready = loadLib().then(function (ml) {
        return fetch('https://tiles.openfreemap.org/styles/positron').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (style) {
          return new Promise(function (resolve) {
            map = new ml.Map({
              container: mapEl, style: restyle(style, C), center: [DEST.lon, DEST.lat], zoom: 6,
              attributionControl: { compact: true }, cooperativeGestures: true, dragRotate: false, pitchWithRotate: false, touchPitch: false,
              locale: {
                'CooperativeGesturesHandler.WindowsHelpText': 'Ctrl + прокрутка — масштаб карти',
                'CooperativeGesturesHandler.MacHelpText': '⌘ + прокрутка — масштаб карти',
                'CooperativeGesturesHandler.MobileHelpText': 'Рухайте карту двома пальцями',
                'NavigationControl.ZoomIn': 'Наблизити', 'NavigationControl.ZoomOut': 'Віддалити'
              }
            });
            map.touchZoomRotate.disableRotation();
            map.addControl(new ml.NavigationControl({ showCompass: false }), 'bottom-right');
            map.fitBounds([[19.0, 47.35], [25.4, 50.05]], { padding: 24, duration: 0 });
            var el = document.createElement('div'); el.className = 'kr-dest'; el.innerHTML = '<span>К</span>';
            destMk = new ml.Marker({ element: el, anchor: 'bottom' }).setLngLat([DEST.lon, DEST.lat])
              .setPopup(new ml.Popup({ offset: 30, closeButton: false }).setHTML('<b>' + DEST_LABEL + '</b><br>' + DEST_ADDR)).addTo(map);
            map.on('load', function () {
              map.addSource('kr', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
              map.addLayer({ id: 'kr-casing', type: 'line', source: 'kr', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': ['interpolate', ['linear'], ['zoom'], 5, 6, 12, 11] } });
              map.addLayer({ id: 'kr-line', type: 'line', source: 'kr', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': C.accent, 'line-width': ['interpolate', ['linear'], ['zoom'], 5, 3, 12, 6] } });
              mapEl.classList.remove('kr-loading'); resolve(true);
            });
            map.on('error', function (e) { if (e && e.error && /style|Failed to fetch/i.test(String(e.error.message || ''))) { } });
          });
        });
      }).catch(function () { mapEl.classList.remove('kr-loading'); fallback(); return false; });
      return ready;
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); initMap(); } }, { rootMargin: '700px 0px' });
      io.observe(mapEl);
    } else initMap();

    /* ---------- route ---------- */
    function say(t) { if (st) st.textContent = t; }
    function drawLine(coords) {
      cancelAnimationFrame(anim);
      var src = map.getSource('kr'), n = coords.length, t0 = performance.now(), D = Math.min(1400, 500 + n / 4);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { src.setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: coords } }); return; }
      (function step(t) {
        var k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3), m = Math.max(2, Math.round(n * e));
        src.setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: coords.slice(0, m) } });
        if (k < 1) anim = requestAnimationFrame(step);
      })(t0);
    }
    function showResult(r, label) {
      if (!res) return;
      res.hidden = false;
      res.innerHTML = '<div class="kr-res"><div class="kr-n"><b>' + fmtKm(r.distance) + '</b><span>відстань</span></div><div class="kr-n"><b>' + fmtT(r.duration) + '</b><span>у дорозі</span></div>' +
        '<p class="kr-from">Від «' + esc(label) + '» до Косино. Орієнтовно, без заторів' + (r.cross ? ' і черги на кордоні' : '') + '.</p>' +
        '<a class="kr-nav" href="' + gNav(origin && origin.q) + '" target="_blank" rel="noopener">Вести в навігаторі</a></div>';
    }
    function route(pt, label, q) {
      origin = { lon: pt[0], lat: pt[1], label: label, q: q || (pt[1].toFixed(5) + ',' + pt[0].toFixed(5)) };
      say('Прокладаємо маршрут від «' + label + '»…');
      if (res) res.setAttribute('aria-busy', 'true');
      initMap().then(function (ok) {
        if (!ok || mode === 'google') { if (gframe) gframe.src = gEmbed(origin.q); say('Маршрут: ' + label + ' → Косино'); if (res) res.hidden = true; return; }
        var url = 'https://router.project-osrm.org/route/v1/driving/' + pt[0] + ',' + pt[1] + ';' + DEST.lon + ',' + DEST.lat + '?overview=full&geometries=geojson';
        fetch(url).then(function (r) { return r.json(); }).then(function (j) {
          if (!j.routes || !j.routes[0]) throw 0;
          var R = j.routes[0], co = R.geometry.coordinates;
          R.cross = pt[0] < 22.15 || pt[1] < 48.1; /* from Hungary / Slovakia side */
          if (oriMk) oriMk.remove();
          var el = document.createElement('div'); el.className = 'kr-ori';
          oriMk = new maplibregl.Marker({ element: el }).setLngLat(pt).addTo(map);
          var b = co.reduce(function (b, c) { return [[Math.min(b[0][0], c[0]), Math.min(b[0][1], c[1])], [Math.max(b[1][0], c[0]), Math.max(b[1][1], c[1])]]; }, [[pt[0], pt[1]], [pt[0], pt[1]]]);
          var sm = mapEl.clientWidth < 600;
          map.fitBounds(b, { padding: sm ? { top: 50, bottom: 40, left: 30, right: 30 } : 70, duration: 900, maxZoom: 13 });
          drawLine(co); showResult(R, label); say('');
          if (res) res.removeAttribute('aria-busy');
          if (sm) { var rc = mapEl.getBoundingClientRect(); if (rc.top > innerHeight * .7 || rc.bottom < 0) (res || mapEl).scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        }).catch(function () {
          say('Сервіс маршрутів зараз не відповідає, показуємо маршрут Google на цій же карті.');
          if (res) { res.hidden = true; res.removeAttribute('aria-busy'); }
          fallback();
        });
      });
    }

    /* ---------- search (autocomplete) ---------- */
    var box = input.parentNode; if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    var ul = document.createElement('ul'); ul.className = 'kr-sug'; ul.id = 'kr-sug-' + Math.random().toString(36).slice(2, 7); ul.setAttribute('role', 'listbox'); ul.hidden = true; box.appendChild(ul);
    input.setAttribute('role', 'combobox'); input.setAttribute('aria-autocomplete', 'list'); input.setAttribute('aria-controls', ul.id); input.setAttribute('aria-expanded', 'false');
    input.setAttribute('autocomplete', 'off'); input.setAttribute('enterkeyhint', 'search'); input.placeholder = 'Місто, вулиця й номер будинку';
    var items = [], act = -1, tmr = 0, ctrl = null, lastQ = '';
    function label(p) {
      var a = p.street ? p.street + (p.housenumber ? ', ' + p.housenumber : '') : '';
      var t = p.name && p.name !== p.street ? p.name : (a || p.city || p.state || '');
      var sub = [a && t !== a ? a : '', p.city && p.city !== t ? p.city : '', p.state && p.state !== t ? p.state : '', p.country].filter(Boolean);
      return { t: t || p.country, s: sub.filter(function (v, i) { return sub.indexOf(v) === i; }).join(', ') };
    }
    function place() { ul.style.top = (input.offsetTop + input.offsetHeight + 6) + 'px'; ul.style.left = input.offsetLeft + 'px'; ul.style.width = input.offsetWidth + 'px'; }
    function close() { ul.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); act = -1; }
    function render() {
      if (!items.length) { close(); return; }
      ul.innerHTML = items.map(function (f, i) { var L = label(f.properties); return '<li role="option" id="' + ul.id + '-' + i + '" data-i="' + i + '"><b>' + esc(L.t) + '</b>' + (L.s ? '<span>' + esc(L.s) + '</span>' : '') + '</li>'; }).join('');
      place(); ul.hidden = false; input.setAttribute('aria-expanded', 'true');
    }
    function hi(i) { act = i; [].forEach.call(ul.children, function (li, k) { li.classList.toggle('on', k === i); li.setAttribute('aria-selected', k === i); }); if (i >= 0) input.setAttribute('aria-activedescendant', ul.id + '-' + i); }
    function search(q, cb) {
      if (ctrl) ctrl.abort(); ctrl = window.AbortController ? new AbortController() : null;
      fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=6&accept-language=uk&countrycodes=ua,hu,sk,pl,ro,md,at,cz,de&viewbox=18,51.5,32,45.5&q=' + encodeURIComponent(q), ctrl ? { signal: ctrl.signal } : {})
        .then(function (r) { return r.json(); }).then(function (j) {
          cb((j || []).map(function (x) {
            var a = x.address || {};
            return { geometry: { coordinates: [+x.lon, +x.lat] }, properties: { name: x.name || '', street: a.road || a.pedestrian || '', housenumber: a.house_number || '', city: a.city || a.town || a.village || a.hamlet || '', state: a.state || '', country: a.country || '' } };
          }));
        }).catch(function (e) { if (!e || e.name !== 'AbortError') cb(null); });
    }
    input.addEventListener('input', function () {
      var q = input.value.trim(); clearTimeout(tmr); chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
      if (q.length < 3) { items = []; close(); return; }
      tmr = setTimeout(function () { lastQ = q; search(q, function (f) { if (q !== lastQ) return; items = f || []; render(); }); }, 450);
    });
    input.addEventListener('keydown', function (e) {
      if (ul.hidden) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); hi((act + 1) % items.length); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); hi((act - 1 + items.length) % items.length); }
      else if (e.key === 'Escape') close();
    });
    function pick(i) {
      var f = items[i]; if (!f) return; var L = label(f.properties);
      input.value = L.t + (L.s ? ', ' + L.s.split(', ')[0] : ''); close(); input.blur();
      route(f.geometry.coordinates, L.t, input.value);
    }
    ul.addEventListener('mousedown', function (e) { e.preventDefault(); });
    ul.addEventListener('click', function (e) { var li = e.target.closest('li'); if (li) pick(+li.dataset.i); });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) close(); });
    addEventListener('resize', function () { if (!ul.hidden) place(); });

    form.addEventListener('submit', function (e) {
      e.preventDefault(); e.stopImmediatePropagation();
      var q = input.value.trim();
      if (!q) { input.focus(); say('Напишіть місто чи адресу або оберіть місто нижче.'); return; }
      if (!ul.hidden && act >= 0) { pick(act); return; }
      var c = Object.keys(CITIES).filter(function (k) { return k.toLowerCase() === q.toLowerCase(); })[0];
      if (c) { close(); route(CITIES[c], c, c); return; }
      if (items.length && !ul.hidden) { pick(0); return; }
      say('Шукаємо «' + q + '»…');
      search(q, function (f) {
        if (f === null) { say('Пошук адрес зараз недоступний, показуємо маршрут Google.'); origin = { q: q, label: q }; fallback(); return; }
        if (!f.length) { say('Не знайшли «' + q + '». Спробуйте написати місто й вулицю.'); return; }
        items = f; pick(0);
      });
    }, true);
    chips.forEach(function (b) {
      var c = b.dataset.c; if (!c || !CITIES[c]) return;
      b.addEventListener('click', function (e) {
        e.stopImmediatePropagation(); input.value = c; close();
        chips.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); route(CITIES[c], c, c);
      }, true);
    });
    if (geoBtn) geoBtn.addEventListener('click', function (e) {
      e.stopImmediatePropagation();
      if (!navigator.geolocation) { say('Браузер не дає визначити місце. Введіть адресу.'); return; }
      say('Визначаємо, де ви…');
      navigator.geolocation.getCurrentPosition(function (p) {
        input.value = 'Моє місцезнаходження'; chips.forEach(function (x) { x.setAttribute('aria-pressed', x === geoBtn); });
        route([p.coords.longitude, p.coords.latitude], 'вашого місця');
      }, function () { say('Не вдалося визначити місце. Дозвольте доступ або введіть адресу.'); }, { timeout: 9000, maximumAge: 60000 });
    }, true);
    return { route: route, init: initMap };
  }
  KRoute.CITIES = CITIES; KRoute.DEST = DEST;
  window.KRoute = KRoute;
})();
