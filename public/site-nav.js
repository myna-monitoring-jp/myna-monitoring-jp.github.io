/*
 * Shared site menu for myna-monitoring-jp.github.io.
 *
 * Every page (the entry page and each daily-generated watch page) loads this
 * one file with:
 *   <script src="/site-nav.js" defer></script>
 * The menu items live only here, so adding a page means editing MENU below;
 * the generators of the watch pages never need to change again.
 *
 * Layout: a fixed sidebar on wide screens (with a QR code to open the site on
 * a phone at the bottom), a sticky top bar with a menu button on narrow screens.
 *
 * Icons: inline SVG paths from Lucide (https://lucide.dev, ISC License,
 * Copyright (c) Lucide Contributors). No external requests.
 */
(function () {
  'use strict';

  var ICON = {
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    landmark: '<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M12 2 20 7H4z"/>',
    megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    play: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  };

  var MENU = [
    { href: '/', label: 'ホーム', icon: 'home' },
    { href: '/policy-watch/', label: '政策の行き先ウォッチ', icon: 'landmark' },
    { href: '/opinion-watch/', label: '世論・炎上ウォッチ', icon: 'megaphone' },
    { href: '/basics/', label: '基本の解説', icon: 'play' },
  ];
  var SITE_URL = 'https://myna-monitoring-jp.github.io/';

  if (document.getElementById('site-nav')) return; // loaded twice

  var SIDEBAR_W = 220;
  var css = [
    '#site-nav{box-sizing:border-box;font-family:"Meiryo UI","Meiryo","Yu Gothic UI","Hiragino Sans",system-ui,sans-serif;z-index:1000;background:#1d2a3a;color:#fff}',
    '#site-nav *{box-sizing:border-box}',
    '#site-nav svg.sn-i{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '#site-nav .sn-bar{display:flex;align-items:center}',
    '#site-nav .sn-title{display:block;flex:1;font-weight:700;font-size:15px;letter-spacing:.02em;color:#fff;text-decoration:none;padding:18px 18px 14px}',
    '#site-nav .sn-toggle{display:none;align-items:center;gap:6px;font:inherit;font-size:13px;color:#fff;background:transparent;border:1px solid rgba(255,255,255,.35);border-radius:4px;padding:6px 10px;margin-right:12px;cursor:pointer}',
    '#site-nav ul{list-style:none;margin:0;padding:6px 0;border-top:1px solid rgba(255,255,255,.14)}',
    '#site-nav a.sn-item{display:flex;gap:10px;align-items:center;color:#d5dde6;text-decoration:none;padding:10px 18px;font-size:14px;line-height:1.4;border-left:3px solid transparent}',
    '#site-nav a.sn-item:hover{background:rgba(255,255,255,.06);color:#fff}',
    '#site-nav a.sn-item[aria-current="page"]{background:rgba(255,255,255,.09);color:#fff;font-weight:700;border-left-color:#9cc0ec}',
    '#site-nav a:focus-visible,#site-nav button:focus-visible{outline:2px solid #9cc0ec;outline-offset:-2px}',
    '#site-nav .sn-note{font-size:11px;color:#9fb0c2;padding:10px 18px;line-height:1.6;margin:0}',
    '#site-nav .sn-qr{margin:auto 14px 16px;padding:12px;border:1px solid rgba(255,255,255,.18);border-radius:4px;text-align:center}',
    '#site-nav .sn-qr img{display:block;width:112px;height:112px;margin:0 auto 8px;background:#fff;padding:4px}',
    '#site-nav .sn-qr p{margin:0;font-size:11.5px;line-height:1.5;color:#c9d3de}',
    '#site-nav .sn-qr b{display:block;font-size:12px;color:#fff;margin-bottom:2px}',
    '@media (min-width:960px){',
    '  #site-nav{position:fixed;top:0;left:0;bottom:0;width:' + SIDEBAR_W + 'px;overflow-y:auto;display:flex;flex-direction:column}',
    '  body.has-site-nav{padding-left:' + SIDEBAR_W + 'px}',
    '}',
    '@media (min-width:960px) and (max-height:560px){#site-nav .sn-qr{display:none}}',
    '@media (max-width:959.98px){',
    '  #site-nav{position:sticky;top:0;box-shadow:0 1px 4px rgba(0,0,0,.18)}',
    '  #site-nav .sn-title{padding:12px 16px;font-size:15px}',
    '  #site-nav .sn-toggle{display:inline-flex}',
    '  #site-nav .sn-panel{display:none;border-top:1px solid rgba(255,255,255,.14)}',
    '  #site-nav.is-open .sn-panel{display:block}',
    '  #site-nav ul{border-top:0}',
    '  #site-nav a.sn-item{padding:13px 18px;font-size:15px}',
    '  #site-nav .sn-qr{display:none}',
    '  html{scroll-padding-top:60px}',
    '}',
    '@media print{#site-nav{display:none}body.has-site-nav{padding-left:0}}',
  ].join('\n');

  function svg(name) {
    return '<svg class="sn-i" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICON[name] + '</svg>';
  }

  // "/policy-watch/2026-12-15.html" belongs to "/policy-watch/"; "/" matches only the home page.
  function isCurrent(href, path) {
    if (href === '/') return path === '/' || path === '/index.html';
    return path.indexOf(href) === 0;
  }

  function build() {
    var style = document.createElement('style');
    style.id = 'site-nav-style';
    style.textContent = css;
    document.head.appendChild(style);

    var nav = document.createElement('nav');
    nav.id = 'site-nav';
    nav.setAttribute('aria-label', 'サイトのメニュー');

    var bar = document.createElement('div');
    bar.className = 'sn-bar';
    var title = document.createElement('a');
    title.className = 'sn-title';
    title.href = '/';
    title.textContent = 'マイナ関連ウォッチ';
    bar.appendChild(title);

    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'sn-toggle';
    toggle.setAttribute('aria-controls', 'sn-panel');
    function setToggle(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.innerHTML = svg(open ? 'close' : 'menu') + '<span>' + (open ? '閉じる' : 'メニュー') + '</span>';
    }
    toggle.addEventListener('click', function () {
      setToggle(!nav.classList.contains('is-open'));
    });
    bar.appendChild(toggle);
    nav.appendChild(bar);

    var panel = document.createElement('div');
    panel.className = 'sn-panel';
    panel.id = 'sn-panel';

    var ul = document.createElement('ul');
    var path = location.pathname;
    MENU.forEach(function (m) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.className = 'sn-item';
      a.href = m.href;
      if (isCurrent(m.href, path)) a.setAttribute('aria-current', 'page');
      a.innerHTML = svg(m.icon);
      var label = document.createElement('span');
      label.textContent = m.label;
      a.appendChild(label);
      a.addEventListener('click', function () { setToggle(false); });
      li.appendChild(a);
      ul.appendChild(li);
    });
    panel.appendChild(ul);

    var note = document.createElement('p');
    note.className = 'sn-note';
    note.textContent = 'AIによる要約です。政府の公式の情報ではありません。';
    panel.appendChild(note);
    nav.appendChild(panel);

    var qr = document.createElement('div');
    qr.className = 'sn-qr';
    var img = document.createElement('img');
    img.src = '/qr-site.svg';
    img.width = 112;
    img.height = 112;
    img.alt = 'このサイト（' + SITE_URL + '）を開くQRコード';
    qr.appendChild(img);
    var cap = document.createElement('p');
    var b = document.createElement('b');
    b.textContent = 'スマートフォンで見る';
    cap.appendChild(b);
    cap.appendChild(document.createTextNode('カメラで読み取ると、このサイトのトップが開きます'));
    qr.appendChild(cap);
    nav.appendChild(qr);

    setToggle(false);
    document.body.insertBefore(nav, document.body.firstChild);
    document.body.classList.add('has-site-nav');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
