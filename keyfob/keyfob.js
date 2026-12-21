// Keyfob site. Roadmap and changelog render from their JSON; the home page runs the looping Mac demo
// and, where CSS scroll-driven animation is missing, a small IntersectionObserver reveal.
// The scrubbed story and hero motion are pure CSS (keyfob.css).
(function () {
  const $ = (id) => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const LABEL = { 'in-progress': 'In progress', planned: 'Planned', idea: 'Idea', done: 'Done' };

  // ---- Roadmap and changelog (edit roadmap.json / changelog.json) ----
  const road = $('road'), log = $('log');
  if (road) fetch(road.dataset.src).then((r) => r.json()).then((items) => {
    road.innerHTML = items.map((i) =>
      `<li><div class="h"><span>${esc(i.title)}</span><span class="pill st-${esc(i.status)}">${esc(LABEL[i.status] || i.status)}</span></div><p>${esc(i.detail || '')}</p></li>`).join('');
  }).catch(() => { road.innerHTML = '<li>Roadmap unavailable.</li>'; });
  if (log) fetch(log.dataset.src).then((r) => r.json()).then((items) => {
    log.innerHTML = items.map((e) =>
      `<article class="entry"><div><div class="v">${esc(e.version)}</div><time datetime="${esc(e.date)}">${esc(e.date)}</time></div><div><h3>${esc(e.title)}</h3><ul>${(e.notes || []).map((n) => `<li>${esc(n)}</li>`).join('')}</ul></div></article>`).join('');
  }).catch(() => { log.innerHTML = '<div class="entry">Changelog unavailable.</div>'; });

  // ---- Reveal fallback: only when scroll-driven CSS is unsupported ----
  if (!reduce.matches && !CSS.supports('animation-timeline', 'view()')) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));
  }

  // ---- Mac menu bar demo (home page only) ----
  const desk = $('mac');
  if (!desk) return;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const SECRETS = [
    ['STRIPE_API_KEY', '/payments'], ['STRIPE_WEBHOOK_SECRET', '/payments'], ['DATABASE_URL', '/backend'],
    ['SMTP_PASSWORD', '/mail'], ['SENTRY_DSN', '/backend'], ['S3_ACCESS_KEY', '/storage'],
  ];
  let visible = false;
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { threshold: 0.2 }).observe(desk);
  const waitVisible = async () => { while (!visible || document.hidden) await sleep(300); };

  const pop = $('pop'), q = $('q'), res = $('res'), toast = $('toast'), fp = $('fp'), mkh = $('mkh');
  function renderResults(term, sel) {
    const list = SECRETS.filter((s) => s[0].toLowerCase().includes(term.toLowerCase())).slice(0, 4);
    res.innerHTML = list.map((s, i) => `<li class="${i === sel ? 'sel' : ''}"><span>${esc(s[0])}</span><small>${esc(s[1])}</small></li>`).join('');
  }
  function final() {
    pop.dataset.state = 'unlocked'; mkh.classList.add('on'); q.textContent = 'stripe'; renderResults('stripe', 0); toast.classList.add('show');
  }
  (async function loop() {
    if (reduce.matches) return final();
    for (;;) {
      await waitVisible();
      if (reduce.matches) return final();
      toast.classList.remove('show'); q.textContent = ''; res.innerHTML = ''; fp.className = 'fp'; pop.dataset.state = 'closed'; mkh.classList.remove('on');
      await sleep(900);
      mkh.classList.add('on'); pop.dataset.state = 'locked'; await sleep(900);
      fp.classList.add('scan'); await sleep(1000); fp.classList.remove('scan'); fp.classList.add('ok'); await sleep(450);
      pop.dataset.state = 'unlocked'; renderResults('', -1); await sleep(700);
      let t = '';
      for (const ch of 'stripe') { t += ch; q.textContent = t; renderResults(t, 0); await sleep(220); }
      await sleep(900);
      res.firstElementChild.classList.add('flash'); await sleep(250);
      toast.classList.add('show'); await sleep(2600);
      toast.classList.remove('show'); await sleep(500);
      pop.dataset.state = 'closed'; mkh.classList.remove('on'); await sleep(1200);
    }
  })();
  reduce.addEventListener('change', () => location.reload());
})();
