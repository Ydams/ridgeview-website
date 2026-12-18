/* =====================================================================
   RIDGEVIEW COURSE ENROLMENT
   - "Apply now" button on every course card (programs page + homepage)
   - Each of the six tracks opens its OWN form (shared details + questions
     specific to that course), submitted to Formspree
   - Deep links:  programs?apply=swe   (uiux | swe | data | cyber | marketing | ai)
   - Any element with  data-enroll="swe"  opens that course;  data-enroll=""  opens
     the form with a course picker.

   TO RECEIVE COURSE APPLICATIONS IN A SEPARATE FORMSPREE INBOX:
   create a new form at formspree.io and paste its URL into ENDPOINT below.
   ===================================================================== */
(function () {
  if (window.__rvEnroll) return;
  window.__rvEnroll = true;

  var ENDPOINT = 'https://formspree.io/f/xdezdgoq';
  var WA = '2348108991625';

  var COMMON_HOW = ['Instagram', 'WhatsApp', 'X (Twitter)', 'LinkedIn', 'Facebook', 'Friend or family', 'Google search', 'Event or school', 'Other'];

  var COURSES = {
    uiux: {
      title: 'UI/UX Design', accent: '#FF5C8D', duration: '3–6 months', level: 'Beginner friendly',
      match: /ui\s*\/?\s*ux/i,
      fields: [
        { name: 'Laptop', label: 'Do you have a laptop?', type: 'select', req: 1, options: ['Yes', 'Not yet, planning to get one', 'No'] },
        { name: 'Design experience', label: 'Design experience', type: 'select', req: 1, options: ['Complete beginner', 'I have used Figma or Canva', 'I have designed real projects'] },
        { name: 'Portfolio link', label: 'Portfolio or Behance link (optional)', type: 'url', placeholder: 'https://', full: 1 }
      ]
    },
    swe: {
      title: 'Software Engineering', accent: '#00B8D9', duration: '3–6 months', level: 'Frontend · Backend · Fullstack',
      match: /software/i,
      fields: [
        { name: 'Preferred track', label: 'Which track do you want?', type: 'select', req: 1, options: ['Frontend', 'Backend', 'Fullstack', 'Not sure yet, advise me'] },
        { name: 'Coding experience', label: 'Coding experience', type: 'select', req: 1, options: ['None, starting from zero', 'I know some HTML/CSS/JS', 'I have built projects'] },
        { name: 'Laptop', label: 'Do you have a laptop?', type: 'select', req: 1, options: ['Yes', 'Not yet, planning to get one', 'No'] },
        { name: 'GitHub link', label: 'GitHub link (optional)', type: 'url', placeholder: 'https://github.com/', full: 0 }
      ]
    },
    data: {
      title: 'Data Analysis', accent: '#33E0A0', duration: '3–4 months', level: 'Excel · SQL · Python',
      match: /data/i,
      fields: [
        { name: 'Current skill level', label: 'Current skill level', type: 'select', req: 1, options: ['Complete beginner', 'I use Excel regularly', 'I know some SQL or Python'] },
        { name: 'Main goal', label: 'Main goal', type: 'select', req: 1, options: ['Start a data career', 'Grow in my current job', 'Make better business decisions', 'Academic or research use'] },
        { name: 'Laptop', label: 'Do you have a laptop?', type: 'select', req: 1, options: ['Yes', 'Not yet, planning to get one', 'No'], full: 1 }
      ]
    },
    cyber: {
      title: 'Cybersecurity', accent: '#7DD3FC', duration: '4–6 months', level: 'High demand skill',
      match: /cyber/i,
      fields: [
        { name: 'Background', label: 'Your background', type: 'select', req: 1, options: ['Complete beginner', 'IT or networking basics', 'Developer or engineer', 'Other'] },
        { name: 'Area of interest', label: 'Area of interest', type: 'select', req: 1, options: ['Ethical hacking', 'Security audits and compliance', 'Threat detection and response', 'Not sure yet'] },
        { name: 'Laptop', label: 'Do you have a laptop?', type: 'select', req: 1, options: ['Yes', 'Not yet, planning to get one', 'No'], full: 1 }
      ]
    },
    marketing: {
      title: 'Digital Marketing', accent: '#FFC61A', duration: '2–3 months', level: 'SME focused',
      match: /marketing/i,
      fields: [
        { name: 'Learning for', label: 'You are learning this for', type: 'select', req: 1, options: ['My own business or brand', 'A job or freelancing', 'My employer or organisation'] },
        { name: 'Experience', label: 'Marketing experience', type: 'select', req: 1, options: ['None', 'I run social media pages', 'I have run campaigns or ads'] },
        { name: 'Business or brand', label: 'Business or brand name (optional)', type: 'text', placeholder: 'e.g. Zara Bakes', full: 1 }
      ]
    },
    ai: {
      title: 'AI Tools & No-Code', accent: '#8B7CFF', duration: '6–8 weeks', level: 'AI-powered',
      match: /\bai\b|no-?code/i,
      fields: [
        { name: 'AI experience', label: 'Experience with AI tools', type: 'select', req: 1, options: ['Never used them', 'I use ChatGPT or similar casually', 'I use them daily for work'] },
        { name: 'What to build', label: 'What would you like to build or automate?', type: 'textarea', req: 1, placeholder: 'e.g. a booking app for my salon, or automate my invoices', full: 1 }
      ]
    }
  };
  var ORDER = ['uiux', 'swe', 'data', 'cyber', 'marketing', 'ai'];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function fieldHtml(f, id) {
    var req = f.req ? ' required' : '';
    var lab = '<label for="' + id + '">' + esc(f.label) + '</label>';
    var ctl;
    if (f.type === 'select') {
      ctl = '<select id="' + id + '" name="' + esc(f.name) + '"' + req + '><option value="">Select…</option>' +
        f.options.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select>';
    } else if (f.type === 'textarea') {
      ctl = '<textarea id="' + id + '" name="' + esc(f.name) + '"' + req + ' placeholder="' + esc(f.placeholder || '') + '"></textarea>';
    } else {
      ctl = '<input id="' + id + '" type="' + f.type + '" name="' + esc(f.name) + '"' + req + ' placeholder="' + esc(f.placeholder || '') + '">';
    }
    return '<div class="fg' + (f.full ? ' enr-full' : '') + '">' + lab + ctl + '</div>';
  }

  var ov, panel, form, specific, titleEl, chipsEl, statusEl, btn, bodyEl, doneEl, opener;

  function build() {
    ov = document.createElement('div');
    ov.className = 'enr-ov';
    ov.hidden = true;
    ov.innerHTML =
      '<div class="enr-panel" role="dialog" aria-modal="true" aria-labelledby="enrTitle">' +
        '<div class="enr-head">' +
          '<span class="enr-tag">Course application</span>' +
          '<h3 id="enrTitle">Apply for a course</h3>' +
          '<div class="enr-chips"></div>' +
          '<p>Takes about two minutes. Our admissions team replies with cohort dates, fees and payment options.</p>' +
          '<button type="button" class="enr-x" aria-label="Close application form"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>' +
        '</div>' +
        '<div class="enr-body">' +
          '<form action="' + ENDPOINT + '" method="POST" novalidate>' +
            '<input type="hidden" name="_subject" value="New course application">' +
            '<input type="hidden" name="form_name" value="Course Application">' +
            '<input type="hidden" name="page_url" value="">' +
            '<input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">' +
            '<div class="fg"><label for="enrCourse">Course</label><select id="enrCourse" name="Course" required>' +
              '<option value="">Choose a course…</option>' +
              ORDER.map(function (k) { return '<option value="' + k + '">' + esc(COURSES[k].title) + '</option>'; }).join('') +
            '</select></div>' +
            '<div class="enr-sec">About you</div>' +
            '<div class="frow">' +
              '<div class="fg"><label for="enrName">Full name</label><input id="enrName" name="Full name" type="text" autocomplete="name" required></div>' +
              '<div class="fg"><label for="enrEmail">Email</label><input id="enrEmail" name="email" type="email" autocomplete="email" required></div>' +
            '</div>' +
            '<div class="frow">' +
              '<div class="fg"><label for="enrPhone">Phone (WhatsApp)</label><input id="enrPhone" name="Phone" type="tel" autocomplete="tel" placeholder="+234 800 000 0000" required pattern="[0-9+\\(\\)\\s\\-]{7,20}" title="Enter a phone number, e.g. +234 801 234 5678"></div>' +
              '<div class="fg"><label for="enrLoc">City / State</label><input id="enrLoc" name="Location" type="text" placeholder="e.g. Ikeja, Lagos" required></div>' +
            '</div>' +
            '<div class="enr-sec enr-sec-course">About your course</div>' +
            '<div class="frow enr-specific"><p class="enr-hint">Pick a course above to see its questions.</p></div>' +
            '<div class="enr-sec">Your plan</div>' +
            '<div class="frow">' +
              '<div class="fg"><label for="enrMode">Preferred class mode</label><select id="enrMode" name="Class mode" required><option value="">Select…</option><option>Physical (Lagos)</option><option>Virtual (online)</option><option>Either works for me</option></select></div>' +
              '<div class="fg"><label for="enrStart">When do you want to start?</label><select id="enrStart" name="Start" required><option value="">Select…</option><option>Next available cohort</option><option>Within 1 month</option><option>In 2–3 months</option><option>Just exploring</option></select></div>' +
            '</div>' +
            '<div class="frow">' +
              '<div class="fg"><label for="enrPay">Payment preference</label><select id="enrPay" name="Payment" required><option value="">Select…</option><option>Full payment</option><option>Instalments</option><option>Not sure yet</option></select></div>' +
              '<div class="fg"><label for="enrHow">How did you hear about us?</label><select id="enrHow" name="Heard about us"><option value="">Select…</option>' + COMMON_HOW.map(function (h) { return '<option>' + esc(h) + '</option>'; }).join('') + '</select></div>' +
            '</div>' +
            '<div class="fg"><label for="enrMsg">Anything else we should know? <span class="enr-opt">(optional)</span></label><textarea id="enrMsg" name="Message"></textarea></div>' +
            '<button type="submit" class="fsub enr-sub">Submit application</button>' +
            '<p class="enr-status" role="status" aria-live="polite"></p>' +
          '</form>' +
        '</div>' +
        '<div class="enr-done" hidden>' +
          '<div class="enr-done-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>' +
          '<h3>Application received</h3>' +
          '<p class="enr-done-msg">Thank you. Our admissions team will contact you by email or WhatsApp within 2–3 working days.</p>' +
          '<a class="enr-wa" target="_blank" rel="noopener" href="https://wa.me/' + WA + '">Chat with admissions on WhatsApp</a>' +
          '<button type="button" class="fsub enr-done-close">Close</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(ov);

    panel = ov.querySelector('.enr-panel');
    form = ov.querySelector('form');
    specific = ov.querySelector('.enr-specific');
    titleEl = ov.querySelector('#enrTitle');
    chipsEl = ov.querySelector('.enr-chips');
    statusEl = ov.querySelector('.enr-status');
    btn = ov.querySelector('.enr-sub');
    bodyEl = ov.querySelector('.enr-body');
    doneEl = ov.querySelector('.enr-done');

    ov.querySelector('.enr-x').addEventListener('click', close);
    ov.querySelector('.enr-done-close').addEventListener('click', close);
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ov.hidden) close(); });
    form.elements.Course.addEventListener('change', function (e) { setCourse(e.target.value); });
    form.addEventListener('submit', submit);
  }

  function setCourse(key) {
    var c = COURSES[key];
    form.elements.Course.value = c ? key : '';
    panel.style.setProperty('--enr-accent', c ? c.accent : '#ff6b2b');
    titleEl.textContent = c ? c.title : 'Apply for a course';
    chipsEl.innerHTML = c ? '<span>' + esc(c.duration) + '</span><span>' + esc(c.level) + '</span>' : '';
    form.elements._subject.value = 'New course application: ' + (c ? c.title : 'Not chosen');
    if (!c) { specific.innerHTML = '<p class="enr-hint">Pick a course above to see its questions.</p>'; return; }
    specific.innerHTML = c.fields.map(function (f, i) { return fieldHtml(f, 'enrF' + i); }).join('');
    specific.classList.remove('enr-swap'); void specific.offsetWidth; specific.classList.add('enr-swap');
  }

  function open(key, trigger) {
    if (!ov) build();
    opener = trigger || document.activeElement;
    bodyEl.hidden = false; doneEl.hidden = true;
    statusEl.textContent = ''; statusEl.className = 'enr-status';
    form.elements.page_url.value = location.href;
    setCourse(COURSES[key] ? key : '');
    ov.hidden = false;
    requestAnimationFrame(function () { ov.classList.add('open'); });
    document.body.classList.add('rva-locked');
    setTimeout(function () { (COURSES[key] ? form.elements['Full name'] : form.elements.Course).focus(); }, 120);
  }

  function close() {
    ov.classList.remove('open');
    document.body.classList.remove('rva-locked');
    setTimeout(function () { ov.hidden = true; }, 200);
    if (opener && opener.focus) try { opener.focus(); } catch (e) {}
  }

  function submit(e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    btn.disabled = true; btn.textContent = 'Sending…';
    statusEl.textContent = ''; statusEl.className = 'enr-status';
    var courseKey = form.elements.Course.value;
    // send the readable course name, not the internal key
    var fd = new FormData(form);
    fd.set('Course', COURSES[courseKey].title);

    fetch(form.action, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (res.ok) {
          form.reset(); setCourse('');
          bodyEl.hidden = true; doneEl.hidden = false;
          doneEl.querySelector('.enr-done-msg').textContent = 'Thank you. Your ' + COURSES[courseKey].title + ' application is with our admissions team. We will contact you by email or WhatsApp within 2–3 working days.';
          doneEl.querySelector('.enr-done-close').focus();
          return;
        }
        return res.json().catch(function () { return {}; }).then(function (d) {
          statusEl.textContent = (d.errors && d.errors.map(function (x) { return x.message; }).join(', ')) || 'Your application could not be sent. Check the fields and try again.';
          statusEl.classList.add('err');
        });
      })
      .catch(function () {
        statusEl.innerHTML = 'No connection. Check your internet and try again, or <a target="_blank" rel="noopener" href="https://wa.me/' + WA + '?text=' + encodeURIComponent('Hello Ridgeview, I want to apply for ' + COURSES[courseKey].title) + '">apply on WhatsApp</a>.';
        statusEl.classList.add('err');
      })
      .then(function () { btn.disabled = false; btn.textContent = 'Submit application'; });
  }

  function keyForCard(card) {
    if (card.id && COURSES[card.id]) return card.id;
    var h = card.querySelector('h3');
    var t = h ? h.textContent : '';
    for (var i = 0; i < ORDER.length; i++) if (COURSES[ORDER[i]].match.test(t)) return ORDER[i];
    return '';
  }

  function injectButtons() {
    document.querySelectorAll('.pc').forEach(function (card) {
      if (card.querySelector('.pc-apply')) return;
      var key = keyForCard(card);
      if (!key) return;
      var a = document.createElement('a');
      a.className = 'pc-apply';
      a.href = 'programs?apply=' + key;
      a.setAttribute('data-enroll', key);
      a.innerHTML = 'Apply now <span aria-hidden="true">→</span>';
      var chip = card.querySelector('.pchip');
      if (chip) { chip.parentNode.replaceChild(a, chip); } else { card.appendChild(a); }
    });
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-enroll]') : null;
    if (!t) return;
    e.preventDefault();
    open(t.getAttribute('data-enroll'), t);
  });

  function init() {
    injectButtons();
    var q = new URLSearchParams(location.search).get('apply');
    if (q && COURSES[q]) setTimeout(function () { open(q); }, 350);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.openEnrollForm = function (k) { open(k); };
})();
