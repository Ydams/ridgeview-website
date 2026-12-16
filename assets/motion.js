/* Site-wide motion layer: scroll progress, staggered reveals, FAQ accordion,
   stat count-up, card spotlight. Safe to load on every page. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }

  ready(function () {
    /* 1. Reveal more of each page and stagger siblings.
          Classes are added before the window 'load' event, which is when shared.js
          starts observing .fade-up elements. */
    var autoReveal = '.sh,.pc,.step,.avb,.gc,.pb-card,.faq-item,.citem,.cform,.contact-img,.ci-info,.si,.hiw .steps,.cta-band>div,.fcol';
    document.querySelectorAll(autoReveal).forEach(function (el) { el.classList.add('fade-up'); });
    var groups = '.prog-grid,.steps,.faq-list,.stats,.citems,.avblocks,.fg-grid';
    document.querySelectorAll(groups).forEach(function (g) {
      Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--d', Math.min(i * 0.09, 0.5) + 's'); });
    });
    document.addEventListener('transitionend', function (e) {
      if (e.propertyName === 'transform' && e.target.classList && e.target.classList.contains('in')) e.target.classList.add('mo-settled');
    });

    /* 2. FAQ accordion */
    var items = document.querySelectorAll('.faq-item');
    items.forEach(function (item, i) {
      var h = item.querySelector('h4'), p = item.querySelector('p');
      if (!h || !p) return;
      var id = 'faq-a-' + i;
      var q = document.createElement('button');
      q.type = 'button'; q.className = 'faq-q';
      q.setAttribute('aria-expanded', 'false'); q.setAttribute('aria-controls', id);
      q.appendChild(h);
      var ico = document.createElement('span');
      ico.className = 'faq-ico'; ico.setAttribute('aria-hidden', 'true');
      ico.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';
      q.appendChild(ico);
      var a = document.createElement('div'); a.className = 'faq-a'; a.id = id;
      var inner = document.createElement('div'); inner.className = 'faq-a-in';
      inner.appendChild(p); a.appendChild(inner);
      item.appendChild(q); item.appendChild(a);
      q.addEventListener('click', function () {
        var open = !item.classList.contains('open');
        items.forEach(function (o) { o.classList.remove('open'); var b = o.querySelector('.faq-q'); if (b) b.setAttribute('aria-expanded', 'false'); });
        if (open) { item.classList.add('open'); q.setAttribute('aria-expanded', 'true'); }
      });
    });
    if (items.length && items[0].querySelector('.faq-q')) items[0].querySelector('.faq-q').click();

    /* 3. Cursor spotlight on cards (mouse only) */
    if (!reduce && matchMedia('(hover:hover)').matches) {
      document.addEventListener('mousemove', function (e) {
        var c = e.target.closest ? e.target.closest('.pc') : null;
        if (!c) return;
        var r = c.getBoundingClientRect();
        c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        c.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }, { passive: true });
    }

    if (reduce) return;

    /* 4. Scroll progress bar */
    var bar = document.createElement('div');
    bar.className = 'mo-progress'; bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var ticking = false;
    function upd() {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(scrollY / h, 1) : 0) + ')';
      ticking = false;
    }
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();

    /* 5. Count-up for stat numbers like 7+, 100%, 3yr */
    var nums = document.querySelectorAll('.si .n');
    if (nums.length && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          io.unobserve(en.target);
          var el = en.target, m = /^(\d+)(.*)$/.exec(el.textContent.trim());
          if (!m) return;
          var end = +m[1], suf = m[2], t0 = performance.now(), dur = 1200;
          (function step(t) {
            var k = Math.min((t - t0) / dur, 1), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
            el.textContent = v + suf;
            if (k < 1) requestAnimationFrame(step);
          })(t0);
        });
      }, { threshold: 0.6 });
      nums.forEach(function (n) { io.observe(n); });
    }
  });
})();
