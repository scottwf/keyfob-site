// Keyfob page: data-driven roadmap/changelog plus two looping, scripted demos.
(function () {
  const $ = (id) => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const LABEL = { 'in-progress': 'In progress', planned: 'Planned', idea: 'Idea', done: 'Done' };

  // ---- Roadmap and changelog (edit roadmap.json / changelog.json) ----
  fetch('roadmap.json').then((r) => r.json()).then((items) => {
    $('road').innerHTML = items.map((i) =>
      `<li class="glass st-${esc(i.status)}"><div class="h"><span>${esc(i.title)}</span><span class="pill st-${esc(i.status)}">${esc(LABEL[i.status] || i.status)}</span></div><p>${esc(i.detail || '')}</p></li>`).join('');
  }).catch(() => { $('road').innerHTML = '<li class="glass">Roadmap unavailable.</li>'; });
  fetch('changelog.json').then((r) => r.json()).then((items) => {
    $('log').innerHTML = items.map((e) =>
      `<article class="glass entry"><h3>${esc(e.version)}: ${esc(e.title)}</h3><time datetime="${esc(e.date)}">${esc(e.date)}</time><ul>${(e.notes || []).map((n) => `<li>${esc(n)}</li>`).join('')}</ul></article>`).join('');
  }).catch(() => { $('log').innerHTML = '<div class="glass entry">Changelog unavailable.</div>'; });

  // ---- Demo helpers ----
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const SECRETS = [
    ['STRIPE_API_KEY', '/payments', 'sk_live'], ['STRIPE_WEBHOOK_SECRET', '/payments', 'whsec'],
    ['DATABASE_URL', '/backend', 'postgres'], ['SMTP_PASSWORD', '/mail', 'hunter'],
    ['SENTRY_DSN', '/backend', 'https'], ['S3_ACCESS_KEY', '/storage', 'AKIA'],
  ];
  const visible = { mac: false, phone: false };
  const watch = (el, key) => new IntersectionObserver((e) => { visible[key] = e[0].isIntersecting; }, { threshold: 0.2 }).observe(el);
  async function waitVisible(key) { while (!visible[key] || document.hidden) await sleep(300); }

  // ---- Mac menu bar demo ----
  const pop = $('pop'), q = $('q'), res = $('res'), toast = $('toast'), fp = $('fp'), mkh = $('mkh');
  function renderResults(term, sel) {
    const list = SECRETS.filter((s) => s[0].toLowerCase().includes(term.toLowerCase())).slice(0, 4);
    res.innerHTML = list.map((s, i) => `<li class="${i === sel ? 'sel' : ''}"><span>${esc(s[0])}</span><small>${esc(s[1])}</small></li>`).join('');
  }
  function macFinal() {
    pop.dataset.state = 'unlocked'; mkh.classList.add('on'); q.textContent = 'stripe'; renderResults('stripe', 0); toast.classList.add('show');
  }
  async function macLoop() {
    if (reduce.matches) return macFinal();
    for (;;) {
      await waitVisible('mac');
      if (reduce.matches) return macFinal();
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
  }

  // ---- iPhone demo ----
  const screen = document.querySelector('.screen'), rows = $('rows'), fid = $('fid');
  const mask = '••••••';
  function buildRows() {
    rows.innerHTML = SECRETS.map((s) => `<li><b>${esc(s[0])}</b><small>${esc(s[1])}</small><span class="v">${mask}</span></li>`).join('');
  }
  function phoneFinal() { screen.dataset.state = 'unlocked'; buildRows(); [...rows.children].forEach((l) => l.classList.add('in')); }
  async function phoneLoop() {
    if (reduce.matches) return phoneFinal();
    for (;;) {
      await waitVisible('phone');
      if (reduce.matches) return phoneFinal();
      screen.dataset.state = 'locked'; buildRows(); fid.classList.remove('scan');
      await sleep(900); fid.classList.add('scan'); await sleep(1600);
      screen.dataset.state = 'unlocked'; await sleep(500);
      for (const li of rows.children) { li.classList.add('in'); await sleep(160); }
      await sleep(1000);
      const li = rows.children[2];
      li.classList.add('rev'); li.querySelector('.v').textContent = 'postgres://…'; await sleep(1500);
      li.classList.add('copied'); await sleep(1400);
      li.classList.remove('rev', 'copied'); li.querySelector('.v').textContent = mask; await sleep(1200);
    }
  }

  watch($('mac'), 'mac'); watch(document.getElementById('phone'), 'phone');
  macLoop(); phoneLoop();
  reduce.addEventListener && reduce.addEventListener('change', () => location.reload());
})();
