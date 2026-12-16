/*
 * Shared site menu for myna-monitoring-jp.github.io.
 *
 * Every page (the entry page and each daily-generated watch page) loads this
 * one file with:
 *   <script src="/site-nav.js" defer></script>
 * The menu items live only here, so adding a page means editing MENU below;
 * the generators of the watch pages never need to change again.
 *
 * Layout: a fixed sidebar on wide screens, a sticky top bar on narrow screens.
 */
(function () {
  'use strict';

  var MENU = [
    { href: '/', label: 'ホーム', icon: '🏠' },
    { href: '/policy-watch/', label: '政策の行き先ウォッチ', short: '政策ウォッチ', icon: '🧭' },
    { href: '/opinion-watch/', label: '世論・炎上ウォッチ', short: '世論ウォッチ', icon: '📣' },
    { href: '/basics/', label: '基本の解説', short: '解説動画', icon: '🎬' },
  ];

  if (document.getElementById('site-nav')) return; // loaded twice

  var SIDEBAR_W = 220;
  var css = [
    '#site-nav{box-sizing:border-box;font-family:"Meiryo UI","Meiryo","Yu Gothic UI","Hiragino Sans",system-ui,sans-serif;z-index:1000;background:#1d2a3a;color:#fff}',
    '#site-nav *{box-sizing:border-box}',
    '#site-nav .sn-title{display:block;font-weight:700;font-size:15px;color:#fff;text-decoration:none;padding:18px 18px 14px;border-bottom:1px solid rgba(255,255,255,.15)}',
    '#site-nav ul{list-style:none;margin:0;padding:8px 0}',
    '#site-nav a.sn-item{display:flex;gap:10px;align-items:center;color:#dfe6ee;text-decoration:none;padding:10px 18px;font-size:14px;line-height:1.4;border-left:4px solid transparent}',
    '#site-nav a.sn-item:hover{background:rgba(255,255,255,.08);color:#fff}',
    '#site-nav a.sn-item[aria-current="page"]{background:rgba(255,255,255,.12);color:#fff;font-weight:700;border-left-color:#ffd166}',
    '#site-nav a:focus-visible{outline:3px solid #ffd166;outline-offset:-3px}',
    '#site-nav .sn-short{display:none}',
    '@media (max-width:959.98px){#site-nav .sn-short{display:inline}}',
    '#site-nav .sn-note{font-size:11px;color:#9fb0c2;padding:12px 18px;line-height:1.6}',
    '@media (min-width:960px){',
    '  #site-nav{position:fixed;top:0;left:0;bottom:0;width:' + SIDEBAR_W + 'px;overflow-y:auto}',
    '  body.has-site-nav{padding-left:' + SIDEBAR_W + 'px}',
    '}',
    '@media (max-width:959.98px){',
    '  #site-nav{position:sticky;top:0;display:flex;align-items:center;overflow-x:auto;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.15)}',
    '  #site-nav .sn-title{display:none}',
    '  #site-nav ul{display:flex;padding:0}',
    '  #site-nav a.sn-item{padding:12px 9px;gap:5px;border-left:0;border-bottom:3px solid transparent;font-size:13px}',
    '  #site-nav a.sn-item[aria-current="page"]{border-bottom-color:#ffd166}',
    '  #site-nav .sn-note{display:none}',
    '  #site-nav .sn-long{display:none}',
    '  html{scroll-padding-top:56px}',
    '}',
    '@media print{#site-nav{display:none}body.has-site-nav{padding-left:0}}',
  ].join('\n');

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

    var title = document.createElement('a');
    title.className = 'sn-title';
    title.href = '/';
    title.textContent = 'マイナ関連ウォッチ';
    nav.appendChild(title);

    var ul = document.createElement('ul');
    var path = location.pathname;
    MENU.forEach(function (m) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.className = 'sn-item';
      a.href = m.href;
      if (isCurrent(m.href, path)) a.setAttribute('aria-current', 'page');
      var icon = document.createElement('span');
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = m.icon;
      a.appendChild(icon);
      var long = document.createElement('span');
      long.className = 'sn-long';
      long.textContent = m.label;
      a.appendChild(long);
      if (m.short) {
        var short = document.createElement('span');
        short.className = 'sn-short';
        short.textContent = m.short;
        a.appendChild(short);
      } else {
        long.className = '';
      }
      li.appendChild(a);
      ul.appendChild(li);
    });
    nav.appendChild(ul);

    var note = document.createElement('p');
    note.className = 'sn-note';
    note.textContent = 'AIによる要約です。政府の公式の情報ではありません。';
    nav.appendChild(note);

    document.body.insertBefore(nav, document.body.firstChild);
    document.body.classList.add('has-site-nav');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
