/* site.js: vanilla JS for the static TVL Tech site (no framework, no build step). */
(function () {
  var d = document;
  d.documentElement.classList.add('js');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Reveal on scroll */
  var rv = [].slice.call(d.querySelectorAll('.rv'));
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, dl = el.getAttribute('data-d');
        if (dl) el.style.transitionDelay = dl + 'ms';
        el.classList.add('in'); io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('in'); }); }

  /* Mobile menu */
  var btn = d.getElementById('menu-btn'), nav = d.getElementById('mnav');
  function setMenu(open) {
    if (!btn || !nav) return;
    nav.hidden = !open; btn.setAttribute('aria-expanded', String(open));
    d.body.classList.toggle('menu-open', open);
  }
  if (btn && nav) {
    btn.addEventListener('click', function () { setMenu(nav.hidden); });
    nav.addEventListener('click', function (e) { if (e.target === nav || e.target.closest('a')) setMenu(false); });
  }

  /* Modals: contact form and project previews */
  var lastFocus = null;
  function openModal(m) {
    lastFocus = d.activeElement; setMenu(false);
    m.hidden = false; d.body.style.overflow = 'hidden';
    var f = m.querySelector('input, textarea, [data-close]'); if (f) f.focus();
  }
  function closeModal(m) {
    m.hidden = true; d.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  d.addEventListener('click', function (e) {
    var t = e.target;
    var c = t.closest('[data-contact]'), cm = d.getElementById('contact-modal');
    if (c && cm) { e.preventDefault(); openModal(cm); return; }
    var p = t.closest('[data-project]');
    if (p) {
      var pm = d.querySelector('[data-project-modal="' + p.getAttribute('data-project') + '"]');
      if (pm) { e.preventDefault(); openModal(pm); return; }
    }
    var m = t.closest('.modal-wrap');
    if (m && (t === m || t.closest('[data-close]'))) closeModal(m);
  });
  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    [].forEach.call(d.querySelectorAll('.modal-wrap:not([hidden])'), closeModal);
    if (nav && !nav.hidden) setMenu(false);
  });

  /* Contact form: compose an email; nothing is sent from this page */
  var form = d.getElementById('contact-form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (n) { var el = form.elements[n]; return el ? el.value.trim() : ''; };
    var body = v('brief') + '\n\n' + v('name') + (v('email') ? ' <' + v('email') + '>' : '');
    location.href = 'mailto:contact@tvl.technology?subject=' +
      encodeURIComponent((form.getAttribute('data-subject') || 'Contact') + (v('name') ? ': ' + v('name') : '')) +
      '&body=' + encodeURIComponent(body);
  });

  /* Blog: category filter and search */
  var cards = [].slice.call(d.querySelectorAll('a[data-cat]'));
  var filters = [].slice.call(d.querySelectorAll('[data-filter]'));
  var search = d.getElementById('blog-search');
  var active = null;
  function applyBlog() {
    var q = search ? search.value.trim().toLowerCase() : '';
    cards.forEach(function (c) {
      var okCat = !active || c.getAttribute('data-cat') === active;
      var okQ = !q || c.textContent.toLowerCase().indexOf(q) !== -1;
      c.hidden = !(okCat && okQ);
    });
  }
  filters.forEach(function (b) {
    b.addEventListener('click', function () {
      active = b.getAttribute('data-filter') || null;
      filters.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      applyBlog();
    });
  });
  if (search) search.addEventListener('input', applyBlog);

  /* Hero background: slowly drifting squares (ported from FloatingSquares.jsx) */
  [].forEach.call(d.querySelectorAll('canvas.tvl-squares'), function (canvas) {
    if (reduce || !canvas.getContext) return;
    var ctx = canvas.getContext('2d'), w = 0, h = 0, sqs = [];
    var density = 28, intensity = 0.35, orangeRatio = 0.18, speed = 1;
    function seed() {
      var sizes = [16, 24, 32, 48, 72, 96]; sqs = [];
      for (var i = 0; i < density; i++) {
        var o = Math.random() < orangeRatio;
        sqs.push({ x: Math.random() * w, y: Math.random() * h, size: sizes[Math.floor(Math.random() * sizes.length)],
          vx: (Math.random() - 0.5) * 0.12, vy: -0.08 - Math.random() * 0.18, rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.0008, o: o, a: o ? 0.55 + Math.random() * 0.35 : 0.06 + Math.random() * 0.18,
          ph: Math.random() * Math.PI * 2, phs: 0.0006 + Math.random() * 0.001, fill: o ? Math.random() < 0.5 : Math.random() < 0.35 });
      }
      sqs.sort(function (a, b) { return a.size - b.size; });
    }
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2), r = canvas.getBoundingClientRect();
      w = Math.max(1, r.width); h = Math.max(1, r.height);
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); seed();
    }
    resize();
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
    var last = performance.now();
    function tick(now) {
      var dt = Math.min(48, now - last); last = now; ctx.clearRect(0, 0, w, h);
      sqs.forEach(function (s) {
        s.x += s.vx * speed * dt * 0.06; s.y += s.vy * speed * dt * 0.06; s.rot += s.vrot * speed * dt; s.ph += s.phs * dt;
        var m = s.size + 20;
        if (s.y < -m) { s.y = h + m; s.x = Math.random() * w; }
        if (s.y > h + m) s.y = -m;
        if (s.x < -m) s.x = w + m;
        if (s.x > w + m) s.x = -m;
        var alpha = Math.max(0, Math.min(1, s.a * (0.75 + 0.25 * Math.sin(s.ph)) * intensity));
        ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot); ctx.globalAlpha = alpha;
        var c = s.o ? '#FF4931' : '#FFFFFF', half = s.size / 2;
        if (s.fill) { ctx.fillStyle = c; ctx.fillRect(-half, -half, s.size, s.size); }
        else { ctx.strokeStyle = c; ctx.lineWidth = s.o ? 1.5 : 1; ctx.strokeRect(-half, -half, s.size, s.size); }
        ctx.restore();
      });
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
})();
