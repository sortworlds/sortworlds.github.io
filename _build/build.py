#!/usr/bin/env python3
"""Sort Worlds sitesini üretir (statik HTML, 8 dil).

    python3 _build/build.py            # siteyi depo köküne yazar
    SITE_URL=https://sortworlds.com python3 _build/build.py   # alan adı değişince

Girdi: _build/content.py (arayüz, SSS) + _build/data/*.json (oyun deposundan:
dünya adları/süre metinleri, App Store açıklamaları). Görseller: img/ (oyun deposundaki
tools/site_shots.py üretir). Oyun: play/ (tools/build_web.py üretir).
"""
import html
import json
import os
import re
import sys
from datetime import date

sys.path.insert(0, os.path.dirname(__file__))
from content import DETAIL, FAQ, HARD, HREFLANG, LANG_NAME, LANGS, LOCAL, ORDER, UI, WAIT  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SITE = os.environ.get('SITE_URL', 'https://sortworlds.github.io').rstrip('/')
APP = 'https://apps.apple.com/app/id6841484048'
APP_ID = '6841484048'
EMAIL = 'sortworlds.help@gmail.com'
SOCIAL = {'Instagram': 'https://www.instagram.com/sortworlds/', 'Threads': 'https://www.threads.net/@sortworlds',
          'YouTube': 'https://www.youtube.com/@SortWorlds'}
TODAY = date.today().isoformat()

NAMES = json.load(open(os.path.join(HERE, 'data', 'worlds_i18n.json'), encoding='utf-8'))
LIST = json.load(open(os.path.join(HERE, 'data', 'listing.json'), encoding='utf-8'))
PRIVACY = {'tr': '/tr/gizlilik.html'}
SUPPORT = {'tr': '/tr/destek.html'}
e = html.escape


def pre(lang):
    return '' if lang == 'en' else '/' + lang


def url(lang, path=''):
    return SITE + pre(lang) + '/' + path


def worlds_for(lang):
    loc = LOCAL[lang]
    return ['dracula', loc] + [w for w in ORDER if w not in ('dracula', loc)]


def cap(t):
    return t[:1].upper() + t[1:]


def timer(lang, wid, n=20):
    return re.sub(r'\bN\b', str(n), NAMES[lang][wid]['timer'])


def para(text, drop_first=False):
    """App Store metnindeki BÜYÜK BAŞLIK + paragraf yapısını HTML'e çevirir."""
    out = []
    for bi, block in enumerate(text.strip().split('\n\n')):
        lines = block.strip().split('\n')
        if len(lines) > 1 and lines[0].isupper():
            if not (drop_first and bi == 0):
                out.append('<h3>%s</h3>' % e(lines[0].capitalize()))
            lines = lines[1:]
        items = [l[1:].strip() for l in lines if l.startswith('•')]
        rest = [l for l in lines if not l.startswith('•')]
        if rest:
            out.append('<p>%s</p>' % e(' '.join(rest)))
        if items:
            out.append('<ul>%s</ul>' % ''.join('<li>%s</li>' % e(i) for i in items))
    return '\n'.join(out)


def cta(lang, small=False):
    u = UI[lang]
    cls = 'cta small' if small else 'cta'
    return f'''<div class="{cls}" data-cta>
<a class="btn ios" href="{APP}" data-k="ios"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-1.9-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.3.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1.1-2.8-4.3zM13.9 5.4c.7-.8 1.2-2 1-3.2-1 .1-2.2.7-3 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.3-.6 3-1.4z"/></svg>{e(u['appstore'])}</a>
<a class="btn play" href="/play/?lang={lang}" data-k="play"><span data-desk>{e(u['play'])}</span><span data-mob hidden>{e(u['play5'])}</span></a>
<a class="btn and" href="/android/?lang={lang}" data-k="and">{e(u['android'])}</a>
</div>'''


CTA_JS = '''<script>(function(){var ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(navigator.maxTouchPoints>1&&/Macintosh/.test(ua)),and=/Android/i.test(ua),mob=ios||and||/Mobile/i.test(ua);
document.querySelectorAll('[data-cta]').forEach(function(c){var o=ios?['ios','play','and']:and?['and','play','ios']:['play','ios','and'];
o.forEach(function(k,i){var b=c.querySelector('[data-k='+k+']');if(!b)return;c.appendChild(b);b.classList.toggle('alt',i>0);if(i==2&&mob)b.hidden=true;});
if(mob)c.querySelectorAll('[data-desk]').forEach(function(x){x.hidden=true;}),c.querySelectorAll('[data-mob]').forEach(function(x){x.hidden=false;});});})();</script>'''


def alternates(path_for):
    out = ['<link rel="alternate" hreflang="%s" href="%s">' % (HREFLANG[l], path_for(l)) for l in LANGS]
    out.append('<link rel="alternate" hreflang="x-default" href="%s">' % path_for('en'))
    return '\n'.join(out)


def page(lang, title, desc, canonical, path_for, body, og='home', ld=None, crumbs=None):
    u = UI[lang]
    lds = list(ld or [])
    if crumbs:
        lds.append({'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': h} for i, (n, h) in enumerate(crumbs)]})
    ldh = '\n'.join('<script type="application/ld+json">%s</script>' % json.dumps(x, ensure_ascii=False) for x in lds)
    nav = ''.join(f'<a href="{pre(lang)}/{p}">{e(t)}</a>' for p, t in (('#worlds', u['worlds']), ('how-to-play/', u['how']), ('faq/', u['faq'])))
    langs = ''.join(f'<a href="{path_for(l)}" hreflang="{HREFLANG[l]}"{" aria-current=\"true\"" if l == lang else ""}>{LANG_NAME[l]}</a>' for l in LANGS)
    social = ' · '.join(f'<a href="{h}" rel="me">{n}</a>' for n, h in SOCIAL.items())
    return f'''<!doctype html>
<html lang="{HREFLANG[lang]}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{canonical}">
{alternates(path_for)}
<meta name="apple-itunes-app" content="app-id={APP_ID}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Sort Worlds">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{canonical}"><meta property="og:image" content="{SITE}/img/og/{og}.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icon.png"><link rel="apple-touch-icon" href="/icon.png">
<link rel="stylesheet" href="/site.css">
{ldh}
</head><body>
<header class="top"><a class="brand" href="{pre(lang)}/"><img src="/icon.png" alt="" width="36" height="36">Sort Worlds</a><nav>{nav}</nav></header>
<main>
{body}
</main>
<footer><div class="langs">{langs}</div>
<div><a href="{SUPPORT.get(lang, '/support.html')}">{e(u['support'])}</a> · <a href="{PRIVACY.get(lang, '/privacy.html')}">{e(u['privacy'])}</a> · {social}</div>
<div class="mut">© 2026 Sort Worlds · <a href="mailto:{EMAIL}">{EMAIL}</a></div></footer>
{CTA_JS}
</body></html>
'''


def app_ld(lang):
    return {'@context': 'https://schema.org', '@type': ['VideoGame', 'MobileApplication'], 'name': 'Sort Worlds',
            'alternateName': LIST[lang]['subtitle'], 'description': LIST[lang]['promo'], 'url': url(lang),
            'image': SITE + '/img/og/home.jpg', 'screenshot': [SITE + '/img/worlds/%s.webp' % w for w in worlds_for(lang)[:4]],
            'applicationCategory': 'GameApplication', 'applicationSubCategory': 'Puzzle',
            'operatingSystem': 'iOS, iPadOS', 'gamePlatform': ['iPhone', 'iPad', 'Web browser'], 'genre': ['Puzzle', 'Sort puzzle'],
            'playMode': 'SinglePlayer', 'numberOfPlayers': {'@type': 'QuantitativeValue', 'value': 1},
            'inLanguage': [HREFLANG[l] for l in LANGS], 'installUrl': APP, 'downloadUrl': APP,
            'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock'},
            'publisher': {'@type': 'Organization', 'name': 'Sort Worlds', 'url': SITE + '/', 'email': EMAIL, 'logo': SITE + '/icon.png'},
            'sameAs': [APP] + list(SOCIAL.values())}


def world_cards(lang, skip=None):
    out = []
    for w in worlds_for(lang):
        if w == skip:
            continue
        n = NAMES[lang][w]['name']
        out.append(f'''<a class="wcard" href="{pre(lang)}/worlds/{w}/"><img src="/img/worlds/{w}.webp" alt="{e(n)}" width="300" height="650" loading="lazy">
<div><b>{e(n)}</b><span>{e(cap(LIST[lang]['w'][w].split('：' if lang == 'ja' else ':', 1)[-1].strip()))}</span></div></a>''')
    return '<div class="worlds">%s</div>' % '\n'.join(out)


def write(rel, text):
    p = os.path.join(ROOT, rel.lstrip('/'))
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf-8').write(text)


def faq_html(lang, items):
    return '\n'.join(f'<details><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q, a in items)


def faq_ld(lang):
    return {'@context': 'https://schema.org', '@type': 'FAQPage', 'inLanguage': HREFLANG[lang], 'mainEntity': [
        {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in FAQ[lang]]}


def home(lang):
    u, L = UI[lang], LIST[lang]
    body = f'''<section class="hero"><img class="icon" src="/icon.png" alt="Sort Worlds" width="112" height="112">
<h1>Sort Worlds</h1><p class="tag">{e(L['subtitle'])}</p><p class="lead">{e(L['promo'])}</p>
{cta(lang)}<p class="mut">{e(u['free'])}</p>
<div class="phones">{''.join(f'<img src="/img/worlds/{w}.webp" alt="{e(NAMES[lang][w]["name"])}" width="300" height="650">' for w in worlds_for(lang)[:3])}</div></section>
<section><p>{e(L['intro'])}</p></section>
<section id="worlds"><h2>{e(u['worlds_h'])}</h2>{world_cards(lang)}</section>
<section><h2>{e(u['how_h'])}</h2>{para(L['body'], True)}<p><a href="{pre(lang)}/how-to-play/">{e(u['how'])} →</a></p></section>
<section>{para(L['music'])}</section>
<section><h2>{e(u['faq_h'])}</h2>{faq_html(lang, FAQ[lang][:4])}<p><a href="{pre(lang)}/faq/">{e(u['all_faq'])} →</a></p></section>
<section class="end"><h2>{e(u['cta_h'])}</h2>{cta(lang)}</section>'''
    write(pre(lang).lstrip('/') + '/index.html' if lang != 'en' else 'index.html',
          page(lang, u['t_home'], u['d_home'], url(lang), lambda l: url(l), body, ld=[app_ld(lang), faq_ld(lang)]))


def world(lang, wid):
    u, L, N = UI[lang], LIST[lang], NAMES[lang][wid]
    line = L['w'][wid]
    rows = [(u['timer'], timer(lang, wid)), ('🏁', N['end'])]
    det = DETAIL.get(lang, {}).get(wid)
    if det:
        rows = [(u['objects'], det[0]), (u['lock'], det[1].capitalize() if lang == 'en' else det[1][0].upper() + det[1][1:]),
                (u['music'], det[2])] + rows
    table = ''.join(f'<tr><th>{e(k)}</th><td>{e(v)}</td></tr>' for k, v in rows)
    body = f'''<nav class="crumbs"><a href="{pre(lang)}/">Sort Worlds</a> › <a href="{pre(lang)}/#worlds">{e(u['worlds'])}</a> › {e(N['name'])}</nav>
<section class="world"><img class="shot" src="/img/worlds/{wid}.webp" alt="{e(N['name'])} – Sort Worlds" width="300" height="650">
<div><h1>{e(N['name'])}</h1><p class="lead">{e(line)}</p><p>{e(N['endText'])}</p>
<h2>{e(u['in_world'])}</h2><table>{table}</table><p class="mut">{e(u['levels'])} · {e(u['hard_h'])}: {HARD}</p>
{cta(lang, True)}</div></section>
<section><h2>{e(u['more'])}</h2>{world_cards(lang, skip=wid)}</section>'''
    title = u['t_world'].format(w=N['name'])
    desc = u['d_world'].format(line=line)
    ld = [{'@context': 'https://schema.org', '@type': 'WebPage', 'name': title, 'description': desc, 'url': url(lang, f'worlds/{wid}/'),
           'inLanguage': HREFLANG[lang], 'primaryImageOfPage': SITE + f'/img/worlds/{wid}.webp',
           'about': {'@type': 'VideoGame', 'name': 'Sort Worlds', 'url': url(lang)}}]
    crumbs = [('Sort Worlds', url(lang)), (N['name'], url(lang, f'worlds/{wid}/'))]
    write(pre(lang).lstrip('/') + f'/worlds/{wid}/index.html',
          page(lang, title, desc, url(lang, f'worlds/{wid}/'), lambda l: url(l, f'worlds/{wid}/'), body, og=wid, ld=ld, crumbs=crumbs))


def how(lang):
    u, L = UI[lang], LIST[lang]
    ex = [f'<li><b>{e(NAMES[lang][w]["name"])}</b>: {e(timer(lang, w))}</li>' for w in worlds_for(lang)[:4]]
    body = f'''<nav class="crumbs"><a href="{pre(lang)}/">Sort Worlds</a> › {e(u['how'])}</nav>
<h1>{e(u['how_h'])}</h1><p class="lead">{e(L['intro'])}</p>
{para(L['body'], True)}
<h2>{e(u['timer'])}</h2><ul>{''.join(ex)}</ul>
<h2>{e(u['hard_h'])}</h2><p>{e(dict(FAQ[lang])[FAQ[lang][5][0]])}</p>
<h2>{e(u['helpers_h'])}</h2><p>{e(FAQ[lang][4][1])}</p>
<section class="end"><h2>{e(u['cta_h'])}</h2>{cta(lang)}</section>'''
    crumbs = [('Sort Worlds', url(lang)), (u['how'], url(lang, 'how-to-play/'))]
    ld = [{'@context': 'https://schema.org', '@type': 'HowTo', 'name': u['t_how'], 'inLanguage': HREFLANG[lang],
           'step': [{'@type': 'HowToStep', 'text': s} for s in re.split(r'(?<=[.!。！])\s*', FAQ[lang][2][1]) if s.strip()]}]
    write(pre(lang).lstrip('/') + '/how-to-play/index.html',
          page(lang, u['t_how'], u['d_how'], url(lang, 'how-to-play/'), lambda l: url(l, 'how-to-play/'), body, ld=ld, crumbs=crumbs))


def faq(lang):
    u = UI[lang]
    body = f'''<nav class="crumbs"><a href="{pre(lang)}/">Sort Worlds</a> › {e(u['faq'])}</nav>
<h1>{e(u['faq_h'])}</h1>{faq_html(lang, FAQ[lang])}
<section class="end"><h2>{e(u['cta_h'])}</h2>{cta(lang)}</section>'''
    crumbs = [('Sort Worlds', url(lang)), (u['faq'], url(lang, 'faq/'))]
    write(pre(lang).lstrip('/') + '/faq/index.html',
          page(lang, u['t_faq'], u['d_faq'], url(lang, 'faq/'), lambda l: url(l, 'faq/'), body, ld=[faq_ld(lang)], crumbs=crumbs))


def sitemap():
    paths = [''] + ['worlds/%s/' % w for w in ORDER] + ['how-to-play/', 'faq/']
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for p in paths:
        for l in LANGS:
            alts = ''.join('<xhtml:link rel="alternate" hreflang="%s" href="%s"/>' % (HREFLANG[x], url(x, p)) for x in LANGS)
            alts += '<xhtml:link rel="alternate" hreflang="x-default" href="%s"/>' % url('en', p)
            out.append(f'<url><loc>{url(l, p)}</loc><lastmod>{TODAY}</lastmod>{alts}</url>')
    for p in ('play/', 'android/', 'privacy.html', 'support.html', 'tr/gizlilik.html', 'tr/destek.html'):
        out.append(f'<url><loc>{SITE}/{p}</loc><lastmod>{TODAY}</lastmod></url>')
    out.append('</urlset>')
    write('sitemap.xml', '\n'.join(out) + '\n')


def robots():
    bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot',
            'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'Bingbot', 'CCBot']
    txt = '# Sort Worlds: search engines and AI assistants are welcome.\nUser-agent: *\nAllow: /\n\n'
    txt += ''.join(f'User-agent: {b}\nAllow: /\n\n' for b in bots)
    txt += f'Sitemap: {SITE}/sitemap.xml\n'
    write('robots.txt', txt)


def llms():
    en, L = UI['en'], LIST['en']
    worlds = '\n'.join(f'- [{NAMES["en"][w]["name"]}]({url("en", f"worlds/{w}/")}): {L["w"][w].split(":", 1)[-1].strip()} '
                       f'Pieces: {DETAIL["en"][w][0]}. Lock: {DETAIL["en"][w][1]}. Music: {DETAIL["en"][w][2]}.' for w in ORDER)
    faq = '\n'.join(f'### {q}\n{a}\n' for q, a in FAQ['en'])
    txt = f'''# Sort Worlds

> Sort Worlds is a free sort puzzle game for iPhone and iPad (also playable in a web browser). Players sort pieces into tubes until every tube holds a single color, across 10 hand-drawn themed worlds with 30 levels each (300 levels), original music and limited moves.

## Key facts
- Name: Sort Worlds
- Genre: sort puzzle (ball sort / water sort style, with themed objects instead of plain colors)
- Platforms: iPhone and iPad (App Store: {APP}); full game in a desktop browser at {SITE}/play/ ; Android version in development (waitlist: {SITE}/android/)
- Price: free, supported by ads; no in-app purchases; no account needed
- Content: 10 worlds × 30 levels = 300 levels; hard levels are {HARD} in each world
- Special rules: hidden pieces (from level 6), a locked tube that opens when any color is completed (from level 10), orders (from level 14)
- Helpers: undo is always free; extra tube and +5 moves cost in-game gold or an optional rewarded ad; first hint is free, then by optional ad
- Offline: the app works without internet
- Languages: {', '.join(LANG_NAME[l] for l in LANGS)}
- Age: general audience (13+)
- Support: {EMAIL}

## Worlds
{worlds}

## Pages
- [Home]({url('en')})
- [How to play]({url('en', 'how-to-play/')})
- [FAQ]({url('en', 'faq/')})
- [Play in the browser]({SITE}/play/)
- [Privacy policy]({SITE}/privacy.html)
- Other languages: {', '.join(f'[{LANG_NAME[l]}]({url(l)})' for l in LANGS if l != 'en')}

## FAQ
{faq}'''
    write('llms.txt', txt)


def get_page():
    write('get/index.html', f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Get Sort Worlds</title><meta name="robots" content="noindex"><link rel="canonical" href="{SITE}/">
<meta property="og:title" content="Sort Worlds: free sort puzzle"><meta property="og:description" content="10 worlds, 300 levels. iPhone, iPad and browser.">
<meta property="og:image" content="{SITE}/img/og/home.jpg"><meta name="twitter:card" content="summary_large_image">
<script>(function(){{var ua=navigator.userAgent,l=(navigator.language||'en').slice(0,2);
if(/iPhone|iPad|iPod/.test(ua)||(navigator.maxTouchPoints>1&&/Macintosh/.test(ua)))location.replace('{APP}');
else if(/Android/i.test(ua))location.replace('/android/?lang='+l);
else location.replace({json.dumps({l: pre(l) + '/' for l in LANGS})}[l]||'/');}})();</script>
<link rel="stylesheet" href="/site.css"></head><body><main><p><a href="{APP}">App Store</a> · <a href="/android/">Android</a> · <a href="/">Sort Worlds</a></p></main></body></html>
''')


FIREBASE = {'apiKey': 'AIzaSyCDIqPpA883Wybu5y3e_LWAPvu3-FMaRt0', 'authDomain': 'sort-worlds.firebaseapp.com',
            'projectId': 'sort-worlds', 'appId': '1:918070375665:web:e4d86d096b28783bc42550'}


def android_page():
    """Android bekleme listesi: e-posta Firestore'a waitlist/{e-posta} olarak yazılır (sadece oluşturma; okuma kapalı)."""
    en = WAIT['en']
    body = f"""<section class="hero"><img class="icon" src="/icon.png" alt="Sort Worlds" width="96" height="96">
<h1 id="h">{e(en['h'])}</h1><p class="lead" id="p">{e(en['p'])}</p>
<form class="wait" id="f"><input type="email" id="m" required autocomplete="email" placeholder="{e(en['ph'])}"><button class="btn" id="b">{e(en['btn'])}</button></form>
<p id="msg" class="lead" role="status"></p><p class="mut" id="note"><a href="/privacy.html" id="pl">{e(en['note'])}</a></p>
<p><a class="btn alt" id="pp" href="/play/">{e(en['play'])}</a></p>
<div class="phones">{''.join(f'<img src="/img/worlds/{w}.webp" alt="" width="300" height="650">' for w in ('dracula', 'istanbul', 'kyoto'))}</div></section>
<script type="module">
const T={json.dumps(WAIT, ensure_ascii=False)};
const q=new URLSearchParams(location.search),l=(q.get('lang')||navigator.language||'en').slice(0,2),t=T[l]||T.en,lang=T[l]?l:'en';
document.documentElement.lang=lang;document.title=t.title;
for(const k of ['h','p'])document.getElementById(k).textContent=t[k];
document.getElementById('m').placeholder=t.ph;document.getElementById('b').textContent=t.btn;
const pl=document.getElementById('pl');pl.textContent=t.note;pl.href=lang==='tr'?'/tr/gizlilik.html#android':'/privacy.html#android';
const pp=document.getElementById('pp');pp.textContent=t.play;pp.href='/play/?lang='+lang;
const msg=document.getElementById('msg'),f=document.getElementById('f');
f.addEventListener('submit',async ev=>{{ev.preventDefault();const em=document.getElementById('m').value.trim().toLowerCase();
  if(!/^[^@\\s/]+@[^@\\s/]+\\.[^@\\s/]+$/.test(em)||em.length>120){{msg.textContent=t.bad;return;}}
  document.getElementById('b').disabled=true;
  try{{const A=await import('/play/vendor/firebase/firebase-app.js'),F=await import('/play/vendor/firebase/firebase-firestore.js');
    const db=F.initializeFirestore(A.initializeApp({json.dumps(FIREBASE)}),{{experimentalAutoDetectLongPolling:true}});
    try{{await F.setDoc(F.doc(db,'waitlist',em),{{email:em,lang,t:F.serverTimestamp()}});}}
    catch(e){{if(!(e&&e.code==='permission-denied'))throw e;}} // zaten kayıtlıysa da teşekkür et
    f.hidden=true;msg.textContent=t.ok;}}
  catch(e){{msg.textContent=t.err;document.getElementById('b').disabled=false;}}}});
</script>"""
    write('android/index.html', page('en', en['title'], en['p'], SITE + '/android/', lambda l: SITE + '/android/?lang=' + l, body))


def not_found():
    write('404.html', page('en', 'Page not found – Sort Worlds', 'This page does not exist.', SITE + '/', lambda l: url(l),
                           f'<section class="hero"><h1>404</h1><p class="lead">This page does not exist.</p><p><a href="/">Sort Worlds</a></p>{cta("en")}</section>'))


def main():
    for lang in LANGS:
        home(lang)
        how(lang)
        faq(lang)
        for w in ORDER:
            world(lang, w)
    sitemap()
    robots()
    llms()
    get_page()
    android_page()
    not_found()
    print('site ->', ROOT, 'SITE_URL =', SITE)


if __name__ == '__main__':
    main()
