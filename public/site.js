/* NHCA NorCal dev site: flag language picker and shared English/Spanish text.
   US flag = English. Every other flag = shared Spanish ("es") for now.
   Later each country can get its own file that overrides only the words that differ. */
(function () {
  var FLAGS = [
    ['us', 'English', 'United States'], ['mx', 'Español', 'México'], ['gt', 'Español', 'Guatemala'],
    ['sv', 'Español', 'El Salvador'], ['hn', 'Español', 'Honduras'], ['ni', 'Español', 'Nicaragua'],
    ['cr', 'Español', 'Costa Rica'], ['pa', 'Español', 'Panamá'], ['cu', 'Español', 'Cuba'],
    ['do', 'Español', 'República Dominicana'], ['pr', 'Español', 'Puerto Rico'], ['co', 'Español', 'Colombia'],
    ['ve', 'Español', 'Venezuela'], ['ec', 'Español', 'Ecuador'], ['pe', 'Español', 'Perú'],
    ['bo', 'Español', 'Bolivia'], ['cl', 'Español', 'Chile'], ['ar', 'Español', 'Argentina'],
    ['uy', 'Español', 'Uruguay'], ['py', 'Español', 'Paraguay'], ['es', 'Español', 'España'],
    ['gq', 'Español', 'Guinea Ecuatorial']
  ];
  var KEY = 'nhca-flag';
  function getFlag() { try { return localStorage.getItem(KEY) || 'us'; } catch (e) { return 'us'; } }
  function setFlag(f) { try { localStorage.setItem(KEY, f); } catch (e) {} }
  function dict() { return window.I18N || { en: {}, es: {} }; }
  function lang() { return getFlag() === 'us' ? 'en' : 'es'; }
  function t(k) { var d = dict()[lang()] || {}; return d[k] != null ? d[k] : (dict().en[k] || ''); }
  window.NHCA = { t: t, lang: lang, onChange: [] };

  function apply() {
    var l = lang();
    document.documentElement.lang = l === 'en' ? 'en' : 'es';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n')); if (v) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-placeholder')); if (v) el.placeholder = v;
    });
    var f = getFlag();
    document.querySelectorAll('.lang-btn img').forEach(function (img) { img.src = 'flags/' + f + '.svg'; });
    document.querySelectorAll('.lang-btn .lang-code').forEach(function (s) { s.textContent = l.toUpperCase(); });
    document.querySelectorAll('.lang-list [role=option]').forEach(function (o) {
      var on = o.getAttribute('data-flag') === f;
      o.setAttribute('aria-selected', on ? 'true' : 'false');
      o.style.background = on ? '#e0f0ef' : 'transparent';
    });
    window.NHCA.onChange.forEach(function (fn) { fn(l); });
  }

  function build(host) {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'lang-btn';
    btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Choose your country / Elige tu país');
    btn.innerHTML = '<img alt="" width="24" height="18"><span class="lang-code">EN</span>' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    host.appendChild(btn);
    var list = document.createElement('div');
    list.className = 'lang-list'; list.setAttribute('role', 'listbox'); list.hidden = true;
    list.innerHTML = '<p class="lang-title">Choose your country · Elige tu país</p>' + FLAGS.map(function (x) {
      return '<button type="button" role="option" data-flag="' + x[0] + '"><img src="flags/' + x[0] + '.svg" alt="" width="28" height="21">' +
        '<span><strong>' + x[2] + '</strong><small>' + x[1] + '</small></span></button>';
    }).join('');
    var anchor = host.closest('header') || host.parentNode;
    anchor.appendChild(list);
    btn.addEventListener('click', function (e) {
      e.stopPropagation(); list.hidden = !list.hidden; btn.setAttribute('aria-expanded', String(!list.hidden));
    });
    list.addEventListener('click', function (e) {
      var o = e.target.closest('[role=option]'); if (!o) return;
      setFlag(o.getAttribute('data-flag')); list.hidden = true; btn.setAttribute('aria-expanded', 'false'); apply();
    });
    document.addEventListener('click', function (e) { if (!list.hidden && !list.contains(e.target)) { list.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { list.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang-picker').forEach(build);
    apply();
  });
})();
