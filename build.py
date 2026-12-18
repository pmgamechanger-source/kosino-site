#!/usr/bin/env python3
"""Builds the Kosino test site (branch `test`) from src/ into page folders.
Each page = shared head + header + page body (src/p_<slug>.html) + footer + scripts."""
import os, re, json

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src')
V = '8'  # cache-buster for shared assets

PAGES = [
    # slug, file, title, description, nav key
    ('', 'home', 'Косино: термальні басейни, Grand Hotel і SPA на Закарпатті', 'Сім басейнів із гарячою водою з глибини 1 200 метрів, Grand Hotel 5★, SPA, ресторани й аквапарк у 200-річному дубовому гаю.', 'home'),
    ('vidnovlennia', 'recovery', 'Відновлення: термальна вода Косино', 'Чим корисна термальна вода Косино: висновок МОЗ №99, показання, протипоказання, як купатися правильно і що кажуть дослідження.', 'recovery'),
    ('hotel', 'hotel', 'Grand Hotel Kosino 5★: номери й ціни', 'Номери Grand Hotel Kosino з цінами. У вартість входять басейни, SPA & Wellness, повний пансіон і паркінг.', 'hotel'),
    ('spa', 'spa', 'SPA & Wellness Косино: сауни, Wellness, масаж', 'Сім Королівських саун, територія Wellness і масаж після термальної води. Ціни та години роботи.', 'spa'),
    ('restorany', 'food', 'Ресторани й бари Косино', 'Угорська кухня, лобі-бар, рок-бар, аква-бар і винний льох. Знайдіть, де поїсти чи випити зараз.', 'food'),
    ('aquapark', 'aqua', 'Аквапарк Косино: 11 гірок і басейн-хвиля', 'Одинадцять гірок до 135 метрів, басейн «Хвиля» 1 280 м² і аквазона для малечі. Сезонний аквапарк на Закарпатті.', 'aqua'),
    ('yak-doikhaty', 'visit', 'Як доїхати до Косино: маршрут і контакти', 'Прокладіть маршрут до Косино прямо на сайті: від міста або вашої адреси. Телефони, адреса, трансфер.', 'visit'),
    ('booking', 'booking', 'Бронювання Косино', 'Забронюйте номер у Grand Hotel Kosino або вхід до басейнів за хвилину.', 'booking'),
    ('sertyfikat', 'gift', 'Подарунковий сертифікат Косино', 'Подаруйте день у термальних водах, SPA чи ніч у Grand Hotel Kosino.', 'gift'),
    ('miy-den', 'day', 'Мій день у Косино: планувальник', 'Складіть план дня в Косино: басейни, сауни, масаж і ресторани з реальними годинами роботи.', 'day'),
]

NAV = [('hotel', '/hotel/', 'Готель'), ('recovery', '/vidnovlennia/', 'Відновлення'), ('spa', '/spa/', 'SPA'),
       ('food', '/restorany/', 'Ресторани'), ('aqua', '/aquapark/', 'Аквапарк'), ('visit', '/yak-doikhaty/', 'Як доїхати')]
MORE = [('/#prices', 'Ціни'), ('/miy-den/', 'Мій день'), ('/sertyfikat/', 'Сертифікат')]


def head(title, desc, extra_css):
    css = ''.join('<link rel="stylesheet" href="%s?v=%s">' % (c, V) for c in extra_css)
    return f'''<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#f6f3ec">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="/assets/9e260c37db.webp">
<link rel="icon" href="/assets/dd24ad9490.png">
<link rel="preload" href="/assets/63154d5cc1.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/ea5ee8bfa2.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preconnect" href="https://kosino.ua">
<script>if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.documentElement.classList.add('anim')</script>
<link rel="stylesheet" href="/s/base.css?v={V}"><link rel="stylesheet" href="/s/site.css?v={V}">{css}
</head>
<body>
'''


def header(key):
    nav = ''.join('<a href="%s"%s>%s</a>' % (h, ' aria-current="page"' if k == key else '', t) for k, h, t in NAV)
    menu = ''.join('<a href="%s"%s>%s</a>' % (h, ' aria-current="page"' if k == key else '', t) for k, h, t in NAV)
    more = ''.join('<a href="%s">%s</a>' % (h, t) for h, t in MORE)
    return f'''<div class="cur" id="cur" aria-hidden="true"></div>
<a class="skip" href="#main">До змісту</a>
<header class="hd" id="hd">
  <a class="logo" href="/" aria-label="Косино, на головну"><img src="/assets/dd24ad9490.png" width="170" height="240" alt="" decoding="async" fetchpriority=high><span>Косино</span></a>
  <nav aria-label="Основна навігація">{nav}</nav>
  <div class="lang" role="group" aria-label="Мова"><button type="button" data-l="uk" aria-pressed="true">UA</button><button type="button" data-l="en" aria-pressed="false">EN</button><button type="button" data-l="hu" aria-pressed="false">HU</button></div>
  <a class="btn" href="/booking/">Забронювати</a>
  <button class="burger" id="burger" aria-label="Меню" aria-expanded="false" aria-controls="menu"><i></i><i></i></button>
</header>
<div class="menu" id="menu" aria-label="Меню"><a href="/"{' aria-current="page"' if key == 'home' else ''}>Головна</a>{menu}<div class="more">{more}</div><div class="mtel"><a href="tel:+380679075500"><small>Готель</small>067 907 55 00</a><a href="tel:+380679035500"><small>Басейни</small>067 903 55 00</a></div><a class="btn" href="/booking/">Забронювати <i aria-hidden="true"></i></a></div>
<div class="ruler" id="ruler" aria-hidden="true"><b></b><span>0 м</span></div>
'''


def footer(key):
    pages = ''.join('<a href="/%s">%s</a>' % (s + '/' if s else '', t) for s, t in [
        ('', 'Головна'), ('hotel', 'Grand Hotel'), ('vidnovlennia', 'Відновлення'), ('spa', 'SPA & Wellness'),
        ('restorany', 'Ресторани й бари'), ('aquapark', 'Аквапарк'), ('yak-doikhaty', 'Як доїхати'),
        ('booking', 'Бронювання'), ('sertyfikat', 'Сертифікат'), ('miy-den', 'Мій день')])
    bar_left = '<button class="btn ghost" type="button" data-quick>Передзвоніть мені</button>'
    bar = '' if key == 'booking' else f'<div class="bar" id="bar">{bar_left}<a class="btn" href="/booking/">Забронювати</a></div>'
    quick = '''<button class="qfab" type="button" data-quick aria-label="Швидка заявка: передзвоніть мені"><span>Передзвоніть мені</span></button>
<dialog class="qdlg" id="qdlg" aria-labelledby="qdt"><form class="dform" id="qform" data-demo novalidate method="dialog"><button class="x" type="button" aria-label="Закрити">×</button><p class="eyebrow">Швидка заявка</p><h2 class="h3" id="qdt">Передзвонимо за 15 хвилин</h2><p class="muted">Підберемо номер чи квитки й відповімо на всі питання.</p><label>Імʼя<input name="n" autocomplete="name" required></label><label>Телефон<input name="p" type="tel" inputmode="tel" autocomplete="tel" placeholder="067 000 00 00" required></label><button class="btn">Передзвоніть мені <i aria-hidden="true"></i></button><p class="msg" role="status"></p></form></dialog>'''
    return f'''{bar}{quick}
<footer class="ft">
  <div class="ftg">
    <div><p class="eyebrow">Сторінки</p><nav class="ftp" aria-label="Усі сторінки">{pages}</nav></div>
    <div><p class="eyebrow">Телефони</p><p class="ftt"><a href="tel:+380679075500"><small>Готель і групи</small>067 907 55 00</a><a href="tel:+380679035500"><small>Відвідування басейнів</small>067 903 55 00</a></p></div>
    <div><p class="eyebrow">Адреса</p><p class="fta">Закарпатська область, Берегівський район, село Косонь, Урочище&nbsp;1</p><p><a class="lnk" href="/yak-doikhaty/">Прокласти маршрут</a></p></div>
  </div>
  <div class="links"><a href="https://kosino.ua/vacancy/" target="_blank" rel="noopener">Вакансії</a><a href="https://kosino.ua/oferta/" target="_blank" rel="noopener">Публічна оферта</a><a href="https://www.instagram.com/kosino_termal/" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/KosinoTermalniVody/" target="_blank" rel="noopener">Facebook</a><a href="https://www.tiktok.com/@kosino2012" target="_blank" rel="noopener">TikTok</a></div>
  <div class="giant" aria-hidden="true">КОСИНО</div>
  <small>Тестова версія нової структури · макет для погодження</small>
</footer>
'''


def scripts(extra):
    ex = ''.join('<script src="%s?v=%s" defer></script>' % (j, V) for j in extra)
    return f'''<script src="/lib/gsap.min.js" defer></script><script src="/lib/ScrollTrigger.min.js" defer></script><script src="/lib/lenis.min.js" defer></script>{ex}<script src="/s/app.js?v={V}" defer></script><script src="/s/site.js?v={V}" defer></script>
</body>
</html>
'''


def inc(m):
    return open(os.path.join(SRC, m.group(1))).read()


EXTRA = {
    'visit': (['/lib/route/kroute.css'], ['/lib/route/kroute.js']),
    'booking': (['/s/book.css'], ['/s/book.js']),
    'gift': (['/s/book.css'], ['/s/gift.js']),
    'day': (['/s/book.css'], ['/s/day.js']),
}

for slug, f, title, desc, key in PAGES:
    body = open(os.path.join(SRC, 'p_%s.html' % f)).read()
    body = re.sub(r'<!--#(\S+?)-->', inc, body)
    css, js = EXTRA.get(f, ([], []))
    html = head(title, desc, css) + header(key) + '<main id="main">\n' + body + '\n</main>\n' + footer(key) + scripts(js)
    d = os.path.join(ROOT, slug)
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w').write(html)
    print('built', '/' + slug, len(html))
