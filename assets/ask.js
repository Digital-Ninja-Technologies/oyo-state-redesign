/* AI assistant on the homepage search box. */
(function () {
  var T = {
    en: { thinking: 'Finding an answer…', error: 'Sorry, the assistant could not answer just now. Please try again, or use the menu above.', busy: 'Too many questions in a short time. Please wait a minute and try again.', empty: 'Type a question first.', label: 'Answer from the AI assistant', pages: 'Related pages' },
    yo: { thinking: 'À ń wá ìdáhùn…', error: 'Má bínú, olùrànlọ́wọ́ náà kò lè dáhùn báyìí. Jọ̀wọ́ gbìyànjú lẹ́ẹ̀kan sí i, tàbí lo àkójọ òkè.', busy: 'Ìbéèrè ti pọ̀ jù láàrin àkókò kúkúrú. Jọ̀wọ́ dúró fún ìṣẹ́jú kan kí o tún gbìyànjú.', empty: 'Kọ ìbéèrè kan ná.', label: 'Ìdáhùn láti ọ̀dọ̀ olùrànlọ́wọ́ AI', pages: 'Àwọn ojú-ìwé tó jọmọ́' }
  };
  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }
  function init() {
    var form = document.querySelector('form[data-ask]');
    if (!form) return;
    var input = form.querySelector('#ask');
    var out = form.querySelector('[data-ask-out]');
    var button = form.querySelector('button[aria-label]:not([type="button"])');
    var busy = false;
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (busy) return;
      var lang = document.documentElement.lang === 'yo' ? 'yo' : 'en';
      var t = T[lang];
      var q = (input.value || '').trim();
      out.hidden = false;
      out.innerHTML = '';
      if (q.length < 2) { out.appendChild(el('p', { style: 'margin:0;color:#5C5C5C' }, t.empty)); input.focus(); return; }
      busy = true;
      if (button) button.setAttribute('aria-busy', 'true');
      out.appendChild(el('p', { style: 'margin:0;color:#5C5C5C' }, t.thinking));
      fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: q, lang: lang }) })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, status: r.status, d: d }; }); })
        .then(function (res) {
          out.innerHTML = '';
          if (!res.ok) { out.appendChild(el('p', { style: 'margin:0;color:#B42318' }, res.status === 429 ? t.busy : t.error)); return; }
          out.appendChild(el('p', { style: 'margin:0 0 4px;font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#007345' }, t.label));
          res.d.answer.split(/\n+/).forEach(function (para) { if (para.trim()) out.appendChild(el('p', { style: 'margin:0 0 8px;font-size:16px;line-height:24px;color:#171717' }, para)); });
          if (res.d.links && res.d.links.length) {
            out.appendChild(el('p', { style: 'margin:8px 0 6px;font-size:13px;font-weight:600;color:#3D3D3D' }, t.pages));
            var ul = el('ul', { style: 'list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px' });
            res.d.links.forEach(function (l) {
              var li = el('li');
              li.appendChild(el('a', { href: l.url, style: 'display:inline-flex;align-items:center;min-height:36px;padding:0 12px;border-radius:4px;background:#E6F5EE;color:#00452A;font-size:14px;font-weight:500;text-decoration:none' }, l.title + ' →'));
              ul.appendChild(li);
            });
            out.appendChild(ul);
          }
        })
        .catch(function () { out.innerHTML = ''; out.appendChild(el('p', { style: 'margin:0;color:#B42318' }, t.error)); })
        .then(function () { busy = false; if (button) button.removeAttribute('aria-busy'); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
