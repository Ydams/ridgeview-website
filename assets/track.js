/* Click and form tracking for Apply buttons and Formspree submissions.
   Events go to window.dataLayer (Google Tag Manager) and to gtag() if present.
   No names, emails, phone numbers or messages are recorded.
   Add ?rvdebug to a page URL to see events in the browser console. */
(function () {
  if (window.__rvTrack) return;
  window.__rvTrack = true;
  window.dataLayer = window.dataLayer || [];

  function track(name, params) {
    var data = Object.assign({ page_path: location.pathname }, params);
    window.dataLayer.push(Object.assign({ event: name }, data));
    if (typeof window.gtag === 'function') window.gtag('event', name, data);
    if (location.search.indexOf('rvdebug') !== -1) console.log('[track]', name, data);
  }

  // Capture phase, so the click is counted even if another handler stops it
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-rvj-apply], [data-apply], a[href^="apply"]');
    if (!el) return;
    track('apply_click', {
      role: el.getAttribute('data-rvj-apply') || el.getAttribute('data-apply') || 'unspecified'
    });
  }, true);

  function formDetails(body) {
    var get = function () { return ''; };
    if (body instanceof FormData) {
      get = function (k) { return body.get(k) || ''; };
    } else if (typeof body === 'string') {
      try {
        var json = JSON.parse(body);
        get = function (k) { return json[k] || ''; };
      } catch (err) {}
    }
    var details = { form_name: get('form_name') || get('_subject') || 'unnamed_form' };
    var role = get('Role') || get('role');
    if (role) details.role = role;
    return details;
  }

  // Every site form posts to Formspree with fetch, so one wrapper covers all of them
  var originalFetch = window.fetch;
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    if (url.indexOf('https://formspree.io/') !== 0) return originalFetch.apply(this, arguments);

    var details = formDetails(init && init.body);
    track('form_submit_attempt', details);
    return originalFetch.apply(this, arguments).then(function (res) {
      track(res.ok ? 'form_submit_success' : 'form_submit_error', details);
      return res;
    }, function (err) {
      track('form_submit_error', details);
      throw err;
    });
  };
})();
