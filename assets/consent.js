/* Cookie consent for Google Analytics 4.
   Google Analytics only loads after the visitor presses "Accept". "Decline" is remembered,
   and any [data-cookie-settings] link (in the footer) brings the banner back.
   Until consent, gtag() calls on the page are ignored, so nothing is queued or sent. */
(function () {
  var ID = 'G-3KVYL80FD3';
  var KEY = 'gv4u-cookies';
  var loaded = false, banner = null;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { if (loaded) window.dataLayer.push(arguments); };

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* private mode */ } }

  function loadGA() {
    if (loaded) return;
    loaded = true;
    window['ga-disable-' + ID] = false;
    window.gtag('js', new Date());
    window.gtag('config', ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  // Withdrawn consent: stop collecting and clear Google Analytics cookies.
  function stopGA() {
    window['ga-disable-' + ID] = true;
    loaded = false;
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').map(function (c) { return c.split('=')[0].trim(); })
      .filter(function (n) { return n === '_ga' || n.indexOf('_ga_') === 0; })
      .forEach(function (n) {
        [host, '.' + host, ''].forEach(function (d) {
          document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
        });
      });
  }

  function choose(v) {
    save(v);
    if (v === 'granted') loadGA(); else stopGA();
    hide();
  }

  var css = '' +
    '.gv-cookies{position:fixed;left:20px;bottom:20px;z-index:10000;max-width:380px;' +
    'background:#0A1930;color:rgba(255,255,255,.86);border:1px solid rgba(217,190,134,.28);' +
    'border-radius:14px;padding:18px 20px;box-shadow:0 18px 50px rgba(10,25,48,.35);' +
    "font:400 14px/1.55 'Montserrat',system-ui,sans-serif;" +
    'opacity:0;transform:translateY(12px);transition:opacity .25s cubic-bezier(.23,1,.32,1),transform .25s cubic-bezier(.23,1,.32,1);}' +
    '.gv-cookies.is-open{opacity:1;transform:none;}' +
    '.gv-cookies p{margin:0 0 14px;}' +
    '.gv-cookies a{color:#D9BE86;text-decoration:underline;text-underline-offset:2px;}' +
    '.gv-cookies__actions{display:flex;gap:10px;justify-content:flex-end;}' +
    '.gv-cookies button{font:600 13px/1 inherit;font-family:inherit;padding:11px 18px;border-radius:999px;cursor:pointer;' +
    'transition:transform .16s ease-out,background-color .2s ease,color .2s ease;}' +
    '.gv-cookies button:active{transform:scale(.97);}' +
    '.gv-cookies [data-choice=denied]{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.3);}' +
    '.gv-cookies [data-choice=denied]:hover{border-color:#fff;}' +
    '.gv-cookies [data-choice=granted]{background:#B8934A;color:#0A1930;border:1px solid #B8934A;}' +
    '.gv-cookies [data-choice=granted]:hover{background:#D9BE86;border-color:#D9BE86;}' +
    '.gv-cookies button:focus-visible{outline:2px solid #D9BE86;outline-offset:3px;}' +
    '@media (max-width:600px){.gv-cookies{left:12px;right:12px;bottom:12px;max-width:none;}}' +
    '@media (prefers-reduced-motion:reduce){.gv-cookies{transition:none;}}' +
    '.cookie-settings-link{background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer;text-align:left;}' +
    '.cookie-settings-link:hover{text-decoration:underline;}';

  function show() {
    if (!banner) {
      var st = document.createElement('style');
      st.textContent = css;
      document.head.appendChild(st);
      banner = document.createElement('div');
      banner.className = 'gv-cookies';
      banner.setAttribute('role', 'dialog');
      banner.setAttribute('aria-label', 'Cookie settings');
      banner.innerHTML =
        '<p>We use Google Analytics cookies to understand how visitors use this site. They are only set if you accept. ' +
        '<a href="privacy-policy.html#cookies">Privacy Policy</a></p>' +
        '<div class="gv-cookies__actions">' +
        '<button type="button" data-choice="denied">Decline</button>' +
        '<button type="button" data-choice="granted">Accept</button></div>';
      banner.querySelectorAll('[data-choice]').forEach(function (b) {
        b.addEventListener('click', function () { choose(b.getAttribute('data-choice')); });
      });
      document.body.appendChild(banner);
    }
    banner.hidden = false;
    void banner.offsetWidth; // commit the closed state so the entrance transitions
    banner.classList.add('is-open');
  }

  function hide() {
    if (!banner) return;
    banner.classList.remove('is-open');
    setTimeout(function () { banner.hidden = true; }, 260);
  }

  function init() {
    document.querySelectorAll('[data-cookie-settings]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); show(); });
    });
    var c = read();
    if (c === 'granted') loadGA();
    else if (c !== 'denied') show();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
