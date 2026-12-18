/* =====================================================================
   RIDGEVIEW CLICK TRACKING
   Records Apply clicks and form submissions so engagement can be measured.

   Every event is pushed to window.dataLayer (Google Tag Manager format)
   and sent to Google Analytics 4 through gtag() when GA4 is on the page.
   Until GA4 or GTM is added, events stay in the browser and nothing is sent.

   No personal details are ever recorded: no names, emails, phone numbers
   or messages. Only the page, the button, the role/course and the form name.

   Events
     apply_click          someone clicks an Apply / Enroll button
     form_submit          a form passed validation and is being sent
     form_submit_success  Formspree accepted the submission
     form_submit_error    the submission failed (server or network error)

   Debugging: add ?track_debug=1 to any page URL to see events in the console.
   Full notes: docs/click-tracking.md
   ===================================================================== */
(function () {
  if (window.__rvTrack) return;
  window.__rvTrack = true;

  window.dataLayer = window.dataLayer || [];
  var debug = /[?&]track_debug=1/.test(location.search);
  var page = location.pathname.split('/').pop().replace('.html', '') || 'index';

  function track(name, params) {
    params = params || {};
    params.page = page;
    window.dataLayer.push(Object.assign({ event: name }, params));
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
    if (debug && window.console) console.log('[track]', name, params);
  }
  window.rvTrack = track;

  function clean(text) {
    return (text || '').replace(/\s+/g, ' ').replace(/[→←]/g, '').trim().slice(0, 60);
  }

  // ----- Apply clicks -----
  // Careers role cards (data-rvj-apply), course cards (data-enroll),
  // the job pop-up trigger (data-apply) and any link to the apply page.
  var APPLY = '[data-rvj-apply], [data-enroll], [data-apply], a[href^="apply"], a[href*="?apply="]';

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest(APPLY);
    if (!el) return;
    var kind = el.hasAttribute('data-enroll') || /\?apply=/.test(el.getAttribute('href') || '') ? 'course' : 'job';
    var item = el.getAttribute('data-rvj-apply') || el.getAttribute('data-enroll') ||
               el.getAttribute('data-apply') || ((el.getAttribute('href') || '').split('?apply=')[1]) || '';
    track('apply_click', {
      apply_type: kind,                     // job or course
      apply_item: item || 'general',        // role or course id, e.g. data-analyst-intern, swe
      button_text: clean(el.textContent),
      button_location: (el.closest('[id]') || {}).id || ''   // nearest section id, e.g. roles, programs
    });
  }, true);

  // ----- Form submissions -----
  function formName(form) {
    var hidden = form.querySelector('input[name="form_name"]');
    return (hidden && hidden.value) || form.id || form.getAttribute('class') || 'form';
  }

  var lastForm = null;
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || form.tagName !== 'FORM') return;
    // forms with novalidate fire submit even when invalid: only count valid ones
    if (form.noValidate && typeof form.checkValidity === 'function' && !form.checkValidity()) return;
    var roleField = form.querySelector('[name="role"], [name="Role"], [name="Course"]');
    lastForm = { form_name: formName(form), form_item: roleField ? clean(roleField.value) : '' };
    track('form_submit', lastForm);
  }, true);

  // Success / error: watch the forms' requests to Formspree.
  if (typeof window.fetch === 'function') {
    var realFetch = window.fetch;
    window.fetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var result = realFetch.apply(this, arguments);
      if (/formspree\.io/.test(url)) {
        var info = Object.assign({}, lastForm || { form_name: 'form', form_item: '' });
        result.then(function (res) {
          track(res.ok ? 'form_submit_success' : 'form_submit_error', Object.assign(info, res.ok ? {} : { error_type: 'server_' + res.status }));
        }, function () {
          track('form_submit_error', Object.assign(info, { error_type: 'network' }));
        });
      }
      return result;
    };
  }
})();
