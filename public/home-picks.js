/*
 * "今日の必読3件！" tiles on the entry page.
 *
 * Reads /picks.json (rewritten every morning by the scheduled task
 * "myna-daily-picks") and renders up to three tiles into #picks.
 * Each tile is a link to the primary source or the news article.
 * All text is inserted with textContent; URLs must be http(s).
 */
(function () {
  'use strict';

  var root = document.getElementById('picks');
  if (!root) return;
  var list = root.querySelector('.picks-list');
  var meta = root.querySelector('.picks-meta');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function safeUrl(u) {
    try {
      var url = new URL(u);
      return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
    } catch (e) {
      return null;
    }
  }

  function todayJst() {
    var d = new Date(Date.now() + 9 * 3600 * 1000);
    return d.toISOString().slice(0, 10);
  }

  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
    if (!m) return '';
    var wd = '日月火水木金土'.charAt(new Date(+m[1], +m[2] - 1, +m[3]).getDay());
    return +m[2] + '月' + +m[3] + '日（' + wd + '）';
  }

  function tile(item, i) {
    var href = safeUrl(item.url);
    var a = el(href ? 'a' : 'div', 'pick tone-' + (item.tone || 'info'));
    if (href) {
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }

    var head = el('div', 'pick-head');
    head.appendChild(el('span', 'pick-no', String(i + 1)));
    if (item.tag) head.appendChild(el('span', 'pick-tag', item.tag));
    if (item.date) head.appendChild(el('span', 'pick-date', item.date));
    a.appendChild(head);

    a.appendChild(el('h3', 'pick-title', item.title || ''));
    if (item.summary) a.appendChild(el('p', 'pick-summary', item.summary));
    if (item.why) {
      var why = el('p', 'pick-why');
      why.appendChild(el('strong', null, 'なぜ必読：'));
      why.appendChild(document.createTextNode(item.why));
      a.appendChild(why);
    }

    var foot = el('div', 'pick-foot');
    var type = item.sourceType === '報道' ? '報道' : '一次情報';
    foot.appendChild(el('span', 'pick-type ' + (type === '報道' ? 'is-news' : 'is-primary'), type));
    foot.appendChild(el('span', 'pick-src', (item.sourceLabel || '出典') + (href ? ' ↗' : '')));
    a.appendChild(foot);
    return a;
  }

  function fail() {
    root.hidden = true;
  }

  fetch('/picks.json', { cache: 'no-cache' })
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .then(function (data) {
      var items = (data && data.items) || [];
      if (!items.length) return fail();
      items.slice(0, 3).forEach(function (it, i) {
        list.appendChild(tile(it, i));
      });
      var stale = data.date && data.date !== todayJst();
      meta.textContent =
        fmtDate(data.date) + 'の選定' + (stale ? '（今日の分はまだ選んでいません）' : '') +
        '｜タイルを押すと、元の発表・記事が開きます';
      root.hidden = false;
    })
    .catch(fail);
})();
