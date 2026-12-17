// Enquiry forms: validation, line items, file checks and honest submission.
// The visitor is only told an enquiry was sent if the endpoint confirms it.
(function () {
  var MAX_ITEMS = 20;
  var ALLOWED = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'csv', 'jpg', 'jpeg', 'png'];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function labelText(el) {
    var group = el.closest('fieldset.choice-group');
    var node = group && (el.type === 'radio' || el.type === 'checkbox') ? $('legend', group) : $('label[for="' + el.id + '"]');
    if (!node) return el.name;
    var clone = node.cloneNode(true);
    $$('.req, .opt, a', clone).forEach(function (n) { n.remove(); });
    return clone.textContent.replace(/\s+/g, ' ').trim();
  }

  function errorTarget(el) {
    var group = el.type === 'radio' ? el.closest('fieldset.choice-group') : null;
    return group || el;
  }

  function errorNode(el) {
    var t = errorTarget(el);
    return document.getElementById(t.id + '-error');
  }

  function setError(el, msg) {
    var node = errorNode(el);
    var t = errorTarget(el);
    if (msg) {
      if (node) { node.textContent = msg; node.hidden = false; }
      if (t.tagName === 'FIELDSET') $$('input', t).forEach(function (i) { i.setAttribute('aria-invalid', 'true'); });
      else el.setAttribute('aria-invalid', 'true');
    } else {
      if (node) { node.textContent = ''; node.hidden = true; }
      if (t.tagName === 'FIELDSET') $$('input', t).forEach(function (i) { i.removeAttribute('aria-invalid'); });
      else el.removeAttribute('aria-invalid');
    }
  }

  function filesOf(form) {
    var files = [];
    $$('input[type="file"]', form).forEach(function (i) { files = files.concat(Array.prototype.slice.call(i.files || [])); });
    return files;
  }

  function validateField(el, form) {
    var name = labelText(el).toLowerCase();
    var v = (el.value || '').trim();
    if (el.type === 'radio') {
      if (!el.required) return '';
      return $$('input[name="' + el.name + '"]', form).some(function (r) { return r.checked; }) ? '' : 'Please choose ' + name + '.';
    }
    if (el.type === 'checkbox') {
      if (el.required && !el.checked) return el.name === 'consent' ? 'Please confirm you agree so we can respond.' : 'Please tick this box.';
      return '';
    }
    if (el.type === 'file') {
      var max = parseFloat(el.getAttribute('data-max-mb') || '4') * 1024 * 1024;
      var bad = Array.prototype.slice.call(el.files || []).filter(function (f) {
        return ALLOWED.indexOf(f.name.split('.').pop().toLowerCase()) === -1;
      });
      if (bad.length) return bad[0].name + ' is not an accepted file type. Use PDF, Word, Excel, CSV, JPG or PNG.';
      var total = filesOf(form).reduce(function (s, f) { return s + f.size; }, 0);
      if (total > max) return 'Attachments total ' + (total / 1048576).toFixed(1) + ' MB. Please keep them under ' + el.getAttribute('data-max-mb') + ' MB in total, or email larger files.';
      return '';
    }
    if (!v) {
      if (!el.required) return '';
      return (el.tagName === 'SELECT' ? 'Please choose ' : 'Please enter ') + name + '.';
    }
    if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Enter a valid email address, like name@example.com.';
    if (el.type === 'tel' && v.replace(/\D/g, '').length < 7) return 'Enter a valid phone number, like 0785 170 918.';
    if (el.type === 'url' && !/^https?:\/\/\S+\.\S+/.test(v)) return 'Enter a full website address starting with https://';
    if (el.type === 'date') {
      var today = new Date(); today.setHours(0, 0, 0, 0);
      var d = new Date(v + 'T00:00:00');
      if (isNaN(d)) return 'Enter a valid date.';
      if (d < today) return 'Choose a date that is today or later.';
    }
    return '';
  }

  function fields(form) {
    return $$('input, select, textarea', form).filter(function (el) {
      // Disabled controls belong to sections hidden for the chosen category.
      return el.name && el.type !== 'hidden' && el.name.charAt(0) !== '_' && !el.disabled;
    });
  }

  function validate(form) {
    var errors = [];
    var seen = {};
    fields(form).forEach(function (el) {
      if (el.type === 'radio' || el.type === 'checkbox' && el.closest('fieldset.choice-group')) {
        if (seen[el.name]) return;
        seen[el.name] = true;
      }
      var msg = validateField(el, form);
      setError(el, msg);
      if (msg) errors.push({ el: el, msg: msg });
    });
    var summary = $('.error-summary', form);
    var list = $('ul', summary);
    list.innerHTML = '';
    if (errors.length) {
      errors.forEach(function (e) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        var target = e.el.type === 'radio' ? $('input[name="' + e.el.name + '"]', form) : e.el;
        a.href = '#' + target.id;
        a.textContent = e.msg;
        a.addEventListener('click', function (ev) { ev.preventDefault(); target.focus(); });
        li.appendChild(a);
        list.appendChild(li);
      });
      summary.hidden = false;
      summary.focus();
    } else {
      summary.hidden = true;
    }
    return errors.length === 0;
  }

  // Plain-text version of the form for email/WhatsApp fallback.
  function summaryText(form) {
    var lines = [form.getAttribute('data-form-name') + ' – Axisax website', ''];
    var done = {};
    fields(form).forEach(function (el) {
      if (el.type === 'file' || el.name === 'consent' || done[el.name + el.value]) return;
      if ((el.type === 'radio' || el.type === 'checkbox') && !el.checked) return;
      var v = el.tagName === 'SELECT' && el.value ? el.options[el.selectedIndex].text : (el.value || '').trim();
      if (!v) return;
      done[el.name + el.value] = true;
      var label = labelText(el);
      if (el.type === 'checkbox' && KEY_OVERRIDES[el.name]) v = 'Yes';
      lines.push(label + ': ' + v);
    });
    var files = filesOf(form);
    if (files.length) {
      lines.push('');
      lines.push('Attachments to send separately: ' + files.map(function (f) { return f.name; }).join(', '));
    }
    return lines.join('\n');
  }

  function fallbackButtons(form) {
    var text = summaryText(form);
    var subject = ($('input[name="_subject"]', form) || {}).value || 'Website enquiry';
    var email = form.getAttribute('data-email');
    var wa = form.getAttribute('data-whatsapp');
    var mail = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
    var html = '<a class="btn btn-primary" href="' + mail + '">Send by email</a>';
    if (wa) {
      var waUrl = wa.split('?')[0] + '?text=' + encodeURIComponent(text.slice(0, 1800));
      html += '<a class="btn btn-secondary" href="' + waUrl + '" rel="noopener">Send by WhatsApp</a>';
    }
    if (navigator.clipboard) html += '<button class="btn btn-secondary" type="button" data-copy>Copy details</button>';
    return { html: html, text: text };
  }

  function showStatus(form, type, title, body, withFallback, detail) {
    var status = $('.form-status', form);
    var fb = withFallback ? fallbackButtons(form) : null;
    var hasFiles = filesOf(form).length > 0;
    status.innerHTML =
      '<div class="notice notice-' + type + '" tabindex="-1" role="' + (type === 'success' ? 'status' : 'alert') + '">' +
      '<h2 class="notice-title"></h2><p class="notice-body"></p>' +
      (detail ? '<p class="small notice-detail"></p>' : '') +
      (fb ? '<p>' + fb.html + '</p>' + (hasFiles ? '<p class="small">Please attach your files to the email yourself; they cannot be added automatically.</p>' : '') : '') +
      '</div>';
    $('.notice-title', status).textContent = title;
    $('.notice-body', status).textContent = body;
    if (detail) $('.notice-detail', status).textContent = 'Technical details: ' + detail;
    var copy = $('[data-copy]', status);
    if (copy) {
      copy.addEventListener('click', function () {
        navigator.clipboard.writeText(fb.text).then(function () { copy.textContent = 'Copied'; }, function () { copy.textContent = 'Copy failed'; });
      });
    }
    $('.notice', status).focus();
  }

  // Fields are sent with readable labels (e.g. "Customer type") and option
  // text instead of codes, so the notification email is easy to read.
  var KEY_OVERRIDES = { consent: 'Agreed to Privacy Notice', request_documents: 'Include company documents', nda_requested: 'NDA requested' };

  function readableKey(el) {
    if (KEY_OVERRIDES[el.name]) return KEY_OVERRIDES[el.name];
    var label = labelText(el);
    var item = el.name.match(/^item_(\d+)_/);
    return item ? 'Item ' + item[1] + ': ' + label : label;
  }

  // Ordered [label, value] pairs for every filled-in field (files excluded).
  function readablePairs(form) {
    var pairs = [];
    var index = {};
    fields(form).forEach(function (el) {
      if (el.type === 'file') return;
      if ((el.type === 'radio' || el.type === 'checkbox') && !el.checked) return;
      var v = el.tagName === 'SELECT' ? (el.value ? el.options[el.selectedIndex].text : '') : (el.value || '').trim();
      if (el.type === 'checkbox' && KEY_OVERRIDES[el.name]) v = 'Yes';
      if (el.type === 'date' && /^\d{4}-\d{2}-\d{2}$/.test(v)) {
        v = new Date(v + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
      }
      if (!v) return;
      var key = readableKey(el);
      if (key in index) pairs[index[key]][1] += ' | ' + v;
      else index[key] = pairs.push([key, v]) - 1;
    });
    return pairs;
  }

  function fieldValue(form, name) {
    var el = $('[name="' + name + '"]', form);
    return el ? (el.value || '').trim() : '';
  }

  // Primary route: the site's own enquiry handler (branded emails, attachments).
  function primaryRequest(form) {
    var body = new FormData();
    body.append('_form', form.getAttribute('data-form-name'));
    body.append('_honey', fieldValue(form, '_honey'));
    body.append('_payload', JSON.stringify(readablePairs(form)));
    body.append('_reply_name', fieldValue(form, 'name'));
    body.append('_reply_email', fieldValue(form, 'email'));
    body.append('_consent', ($('input[name="consent"]', form) || {}).checked ? 'yes' : '');
    filesOf(form).forEach(function (f) { body.append('attachments', f, f.name); });
    return { method: 'POST', body: body, headers: { Accept: 'application/json' } };
  }

  // Fallback route: FormSubmit's AJAX endpoint takes JSON. FormSubmit's email
  // design is fixed, so the content is condensed to read well: one row per
  // item, no consent row, and a descriptive subject line.
  function condensedPairs(form) {
    var items = {};
    var out = [];
    readablePairs(form).forEach(function (p) {
      var m = p[0].match(/^Item (\d+): (.+)$/);
      if (!m) {
        if (p[0] !== KEY_OVERRIDES.consent) out.push(p);
        return;
      }
      if (!items[m[1]]) {
        items[m[1]] = {};
        out.push(['Item ' + m[1], items[m[1]]]);
      }
      var row = items[m[1]];
      if (/needed/i.test(m[2])) row.item = p[1];
      else if (/quantity/i.test(m[2])) row.qty = p[1];
      else if (/unit/i.test(m[2])) row.unit = p[1];
      else row.spec = p[1];
    });
    return out.map(function (p) {
      if (typeof p[1] === 'string') return p;
      var r = p[1];
      var text = (r.item || 'Item') + (r.qty ? ': ' + r.qty + (r.unit ? ' ' + r.unit : '') : '') + (r.spec ? ' (' + r.spec + ')' : '');
      return [p[0], text];
    });
  }

  function subjectFor(form, pairs) {
    var get = function (k) {
      var f = pairs.filter(function (p) { return p[0] === k; })[0];
      return f ? f[1] : '';
    };
    var who = fieldValue(form, 'name');
    var kind = form.getAttribute('data-form-name');
    if (kind === 'Request a Quote') return 'Quote request – ' + (get('Product category or service') ? get('Product category or service') + ' – ' : '') + who;
    if (kind === 'Tender or RFQ') return 'Tender / RFQ – ' + (fieldValue(form, 'tender_reference') ? fieldValue(form, 'tender_reference') + ' – ' : '') + (fieldValue(form, 'organisation') || who);
    if (kind === 'Foods interest') return 'Axisax Foods interest – ' + (get('Type of buyer') ? get('Type of buyer') + ' – ' : '') + who;
    if (kind === 'VAPT scoping request') return 'VAPT scoping request – ' + (fieldValue(form, 'organisation') ? fieldValue(form, 'organisation') + ' – ' : '') + who;
    if (kind === 'Supplier enquiry') return 'Supplier enquiry – ' + (fieldValue(form, 'company') || who);
    return 'Contact message – ' + (get('Topic') ? get('Topic') + ' – ' : '') + who;
  }

  function formSubmitRequest(form) {
    var pairs = condensedPairs(form);
    var json = {};
    new FormData(form).forEach(function (v, k) {
      if (typeof v === 'string' && k.charAt(0) === '_') json[k] = v;
    });
    json._template = 'box';
    json._subject = subjectFor(form, pairs);
    pairs.forEach(function (p) { json[p[0]] = p[1]; });
    var email = fieldValue(form, 'email');
    if (email) json._replyto = email;
    return { method: 'POST', body: JSON.stringify(json), headers: { 'Content-Type': 'application/json', Accept: 'application/json' } };
  }

  function readJson(res) {
    return res.json().catch(function () { return {}; });
  }

  function sendViaFormSubmit(form, endpoint) {
    // Files can't go through FormSubmit's AJAX endpoint: submit the form
    // normally instead. FormSubmit only redirects to our thank-you page once
    // it has accepted the submission.
    if (filesOf(form).length) {
      $('input[name="_next"]', form).value = new URL(form.getAttribute('data-thanks'), window.location.href).href;
      HTMLFormElement.prototype.submit.call(form);
      return new Promise(function () {}); // the page is navigating away
    }
    return fetch(endpoint, formSubmitRequest(form)).then(function (res) {
      return readJson(res).then(function (data) {
        // FormSubmit answers 200 with success "false" e.g. before activation.
        if (!res.ok || data.success === false || data.success === 'false') throw new Error(data.message || 'HTTP ' + res.status);
        return {};
      });
    });
  }

  function send(form) {
    var primary = form.getAttribute('data-primary');
    var fallback = form.getAttribute('data-endpoint');
    if (!primary) return sendViaFormSubmit(form, fallback);
    return fetch(primary, primaryRequest(form))
      .then(
        function (res) {
          return readJson(res).then(function (data) { return { res: res, data: data }; });
        },
        function () {
          return { res: { ok: false, status: 0 }, data: {} }; // network failure
        },
      )
      .then(function (r) {
        // Handler unavailable, not set up, overloaded or unable to deliver
        // (any 5xx, too-large 413, missing 404, or no response): the enquiry
        // was not sent, so use FormSubmit and it still arrives.
        var s = r.res.status;
        // 405: a host that only serves static files rejects the POST.
        var unavailable = s === 0 || s === 404 || s === 405 || s === 413 || s >= 500;
        if (unavailable && fallback) return sendViaFormSubmit(form, fallback);
        if (!r.res.ok || r.data.ok !== true) throw new Error(r.data.message || 'HTTP ' + s);
        return r.data;
      });
  }

  function submit(form) {
    var btn = $('button[type="submit"]', form);
    var label = btn.textContent;

    if (!form.getAttribute('data-primary') && !form.getAttribute('data-endpoint')) {
      showStatus(
        form,
        'warn',
        'Your enquiry has not been sent yet',
        'Online sending is not available at the moment, so nothing has been submitted. Please send your details by email or WhatsApp using the buttons below – we have prepared the message for you.',
        true,
      );
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Sending…';
    $('.form-status', form).innerHTML = '';

    send(form)
      .then(function (result) {
        form.reset();
        $$('[data-line-item]', form).slice(1).forEach(function (n) { n.remove(); });
        syncItems(form);
        applyConditions(form);
        var ref = result && result.reference ? ' Your reference is ' + result.reference + '.' : '';
        if (window.axisaxTrack) window.axisaxTrack('form_sent', { f: form.getAttribute('data-form-name') });
        showStatus(form, 'success', 'Thank you – your enquiry has been sent', 'We have received your details and will contact you using the information you provided.' + ref, false);
      })
      .catch(function (err) {
        // Show the service's own reason (e.g. activation pending) to help diagnose problems.
        showStatus(
          form,
          'error',
          'Sorry, your enquiry could not be sent',
          'Nothing has been submitted. Please check your connection and try again, or send your details by email or WhatsApp instead.',
          true,
          err && err.message ? String(err.message).slice(0, 300) : '',
        );
      })
      .then(function () {
        btn.disabled = false;
        btn.textContent = label;
      });
  }

  // ----- Repeatable RFQ line items -----
  function renumber(node, n) {
    $$('[name], [id], [for], [aria-describedby]', node).forEach(function (el) {
      ['name', 'id', 'for', 'aria-describedby'].forEach(function (attr) {
        var v = el.getAttribute(attr);
        if (v) el.setAttribute(attr, v.replace(/item_\d+_/g, 'item_' + n + '_'));
      });
    });
    var num = $('[data-item-num]', node);
    if (num) num.textContent = n;
  }

  function syncItems(form) {
    var items = $$('[data-line-item]', form);
    items.forEach(function (node, i) {
      renumber(node, i + 1);
      var rm = $('[data-remove-item]', node);
      if (rm) rm.hidden = items.length === 1;
    });
    var add = $('[data-add-item]', form);
    if (add) add.hidden = items.length >= MAX_ITEMS;
  }

  function initItems(form) {
    var wrap = $('[data-line-items]', form);
    var add = $('[data-add-item]', form);
    if (!wrap || !add) return;
    add.addEventListener('click', function () {
      var items = $$('[data-line-item]', wrap);
      var clone = items[0].cloneNode(true);
      $$('input, textarea, select', clone).forEach(function (el) {
        el.value = '';
        el.required = false;
        el.removeAttribute('aria-invalid');
      });
      $$('.field-error', clone).forEach(function (e) { e.hidden = true; e.textContent = ''; });
      $$('.req', clone).forEach(function (r) {
        var opt = document.createElement('span');
        opt.className = 'opt';
        opt.textContent = '(optional)';
        r.replaceWith(opt);
      });
      wrap.appendChild(clone);
      syncItems(form);
      $('input', clone).focus();
    });
    wrap.addEventListener('click', function (e) {
      var rm = e.target.closest('[data-remove-item]');
      if (!rm) return;
      rm.closest('[data-line-item]').remove();
      syncItems(form);
      add.focus();
    });
    syncItems(form);
  }

  // ----- Questions that depend on earlier answers -----
  // data-show-for="group-or-category-slug ...": shown for matching categories.
  // data-show-when="field=value|value": shown when that field has one of the
  // values. Sections inside a hidden section stay hidden. Controls in hidden
  // sections are disabled, so they are neither validated nor sent. Without
  // JavaScript every section shows.
  function applyConditions(form) {
    var sel = $('select[name="category"][data-groups]', form);
    var groups = {};
    if (sel) try { groups = JSON.parse(sel.getAttribute('data-groups')); } catch (e) { /* default to supply */ }
    var cat = sel ? sel.value : '';
    var group = groups[cat] || 'supply';
    $$('[data-show-for], [data-show-when]', form).forEach(function (section) {
      var show = true;
      var forAttr = section.getAttribute('data-show-for');
      if (forAttr) {
        var tokens = forAttr.split(/\s+/);
        show = tokens.indexOf(group) !== -1 || (cat !== '' && tokens.indexOf(cat) !== -1);
      }
      var when = section.getAttribute('data-show-when');
      if (show && when) {
        var eq = when.indexOf('=');
        var wanted = when.slice(eq + 1).split('|');
        show = $$('[name="' + when.slice(0, eq) + '"]', form).some(function (el) {
          if ((el.type === 'radio' || el.type === 'checkbox') && !el.checked) return false;
          return wanted.indexOf(el.value) !== -1;
        });
      }
      var parent = section.parentElement.closest('[data-show-for], [data-show-when]');
      if (parent && parent.hidden) show = false;
      section.hidden = !show;
    });
    $$('input, select, textarea', form).forEach(function (el) {
      var off = !!el.closest('[data-show-for][hidden], [data-show-when][hidden]');
      el.disabled = off;
      if (off) setError(el, '');
    });
  }

  function prefill(form) {
    var params = new URLSearchParams(window.location.search);
    var cat = params.get('category');
    var sel = $('select[name="category"]', form);
    if (cat && sel && $$('option', sel).some(function (o) { return o.value === cat; })) sel.value = cat;
    var type = { 'special-projects': 'Discuss a project', 'construction-property': 'Discuss a project', 'institutional-contract': 'Set up contract or recurring supply', 'business-consultancy': 'Book a service', 'technology-software': 'Book a service' }[cat];
    var radio = type && $('input[name="request_type"][value="' + type + '"]', form);
    if (radio) radio.checked = true;
    var service = params.get('service');
    var svc = $('select[name="consultancy_service"]', form);
    if (service && svc && $$('option', svc).some(function (o) { return o.value === service; })) svc.value = service;
  }

  // Old links to the general quote form for services that now have their own form.
  var MOVED = { 'cybersecurity-vapt': 'request-a-vapt-quote/', foods: 'foods/register-interest/' };
  var movedCat = new URLSearchParams(window.location.search).get('category');
  if (MOVED[movedCat] && $('#quote-form')) {
    window.location.replace(window.location.pathname.replace(/request-a-quote\/?$/, MOVED[movedCat]));
    return;
  }

  $$('form.enquiry-form').forEach(function (form) {
    initItems(form);
    prefill(form);
    applyConditions(form);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hp = $('input[name="_honey"]', form);
      if (hp && hp.value) return; // likely spam
      if (validate(form)) submit(form);
    });

    // Re-check a field once the visitor corrects it.
    form.addEventListener('change', function (e) {
      var el = e.target;
      if (!el.name || el.name.charAt(0) === '_') return;
      applyConditions(form);
      if (el.getAttribute('aria-invalid') === 'true' || el.type === 'file') setError(el, validateField(el, form));
    });
  });
})();
