// Navigation: mobile menu and sub-menus. Keyboard and screen-reader friendly.
(function () {
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.menu-toggle');
  var subToggles = Array.prototype.slice.call(document.querySelectorAll('.sub-toggle'));
  var desktop = window.matchMedia('(min-width: 1100px)');

  function closeSubs(except) {
    subToggles.forEach(function (b) {
      if (b !== except) b.setAttribute('aria-expanded', 'false');
    });
  }

  function setMenu(open) {
    header.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (!open) closeSubs();
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
  }

  subToggles.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      if (desktop.matches) closeSubs(btn);
      btn.setAttribute('aria-expanded', String(!open));
    });
  });

  // Close open menus on Escape or when clicking elsewhere (desktop dropdowns).
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = subToggles.filter(function (b) { return b.getAttribute('aria-expanded') === 'true'; })[0];
    if (open && desktop.matches) { closeSubs(); open.focus(); return; }
    if (header.classList.contains('nav-open')) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (desktop.matches && !e.target.closest('.has-sub')) closeSubs();
  });
  // Close a desktop dropdown once focus leaves it.
  document.addEventListener('focusin', function (e) {
    if (!desktop.matches) return;
    subToggles.forEach(function (b) {
      if (!b.parentNode.contains(e.target)) b.setAttribute('aria-expanded', 'false');
    });
  });
  desktop.addEventListener('change', function () { setMenu(false); });

  // Phones: long sections start collapsed (they stay open on larger screens).
  if (window.matchMedia('(max-width: 759px)').matches) {
    Array.prototype.forEach.call(document.querySelectorAll('details.m-collapse[open]'), function (d) { d.removeAttribute('open'); });
  }

  // Hide the phone quick bar while a form field is being typed into, so it
  // never covers the field above the on-screen keyboard.
  var typing = function (on) {
    return function (e) {
      if (e.target.matches && e.target.matches('input, select, textarea')) document.body.classList.toggle('typing', on);
    };
  };
  document.addEventListener('focusin', typing(true));
  document.addEventListener('focusout', typing(false));

  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();

// Usage statistics: counts clicks on WhatsApp, Call, Email and quote links
// (which button, on which page). No cookies, nothing that identifies the
// visitor. The Cloudflare Worker logs these at /api/event (see README → Traffic).
window.axisaxTrack = function (action, extra) {
  var url = document.body.getAttribute('data-events');
  if (!url || !navigator.sendBeacon) return;
  var data = { a: action, p: location.pathname };
  if (extra) for (var k in extra) data[k] = extra[k];
  try { navigator.sendBeacon(url, new Blob([JSON.stringify(data)], { type: 'text/plain' })); } catch (e) {}
};
(function () {
  function actionFor(a) {
    var href = a.getAttribute('href') || '';
    if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return 'whatsapp';
    if (/^tel:/.test(href)) return 'call';
    if (/^mailto:/.test(href)) return 'email';
    if (/(request-a-quote|request-a-vapt-quote|submit-a-tender)\/?(\?|#|$)/.test(a.pathname || '')) return 'quote_link';
    return '';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    var action = a && actionFor(a);
    if (action) window.axisaxTrack(action);
  });
  // Forms with attachments are sent by FormSubmit, which then opens the thank-you page.
  if (/\/thank-you\/$/.test(location.pathname)) window.axisaxTrack('form_sent', { f: 'FormSubmit' });
})();
