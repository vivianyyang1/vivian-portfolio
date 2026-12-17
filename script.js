/* Tiny single-page router + the "fish swims you to the next page" transition.
   Pages are the <template> blocks in index.html. Projects come from projects.js. */
(() => {
  const ROUTES = [
    { path: 'home',     tpl: 'tpl-home',     title: 'Vivian Yang | Product & Program Management' },
    { path: 'work',     tpl: 'tpl-work',     title: 'Work Experience | Vivian Yang' },
    { path: 'projects', tpl: 'tpl-projects', title: 'Projects | Vivian Yang' },
    { path: 'inventory', tpl: 'tpl-inventory', nav: 'projects', title: 'Office Inventory Management App | Vivian Yang' },
    { path: 'inventory-room', tpl: 'tpl-inventory-room', nav: 'projects', title: 'Toronto Inventory Overhaul | Vivian Yang' },
    { path: 'ops-agent', tpl: 'tpl-ops-agent', nav: 'projects', title: 'AI Ops Ticket Agent | Vivian Yang' },
    { path: 'dashboard', tpl: 'tpl-dashboard', nav: 'projects', title: 'NPI Clear to Build Dashboard | Vivian Yang' },
    { path: 'about',    tpl: 'tpl-about',    title: 'About | Vivian Yang' },
  ];
  const $ = (id) => document.getElementById(id);
  const stage = $('stage'), view = $('view'), layer = $('layer'), swimmer = $('swimmer');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = -1, busy = false, pending = null;

  const hashPath = (hash) => hash.replace(/^#\/?/, '').replace(/\/$/, '');
  const routeFromHash = (hash) => {
    const i = ROUTES.findIndex((r) => r.path === hashPath(hash));
    return i < 0 ? 0 : i;
  };
  // empty hash = home; otherwise only react to our own page names (not e.g. the skip link)
  const isRoute = (hash) => hashPath(hash) === '' || ROUTES.some((r) => r.path === hashPath(hash));

  /* ---------- building pages ---------- */
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  function projectCard(p) {
    const a = el('article', 'proj');
    const tape = el('span', 'tape'); tape.style.cssText = 'left:24px;top:-16px;transform:rotate(-7deg)';
    const cover = el('div', 'cover c-' + (p.color || 'peach'));
    if (p.image) {
      const im = el('img'); im.src = p.image; im.alt = p.imageAlt || ''; im.width = 1400; im.height = 984;
      cover.classList.add('has-img'); cover.append(im);
    } else {
      cover.append(el('b', '', p.metric || ''), el('i', '', p.metricLabel || ''));
    }
    a.append(tape, cover, el('h2', '', p.title), el('p', 'where', [p.org, p.year].filter(Boolean).join(' · ')), el('p', 'blurb', p.blurb));
    if (p.tags && p.tags.length) {
      const ul = el('ul', 'tags');
      p.tags.forEach((t) => ul.append(el('li', '', t)));
      a.append(ul);
    }
    if (p.link) {
      const l = el('a', 'more', p.linkText || 'Read more →'); l.href = p.link;
      if (/^https?:/.test(p.link)) l.rel = 'noopener';
      a.append(l);
    }
    return a;
  }

  function build(i) {
    const frag = $(ROUTES[i].tpl).content.cloneNode(true);
    const grid = frag.querySelector('[data-projects]');
    if (grid) {
      (window.PROJECTS || []).forEach((p) => grid.append(projectCard(p)));
      const soon = el('article', 'proj soon');
      const img = el('img'); img.src = 'images/fish.png'; img.alt = '';
      soon.append(img, el('h2', '', 'next project loading…'), el('p', 'blurb', 'More work from my co-ops is on its way.'));
      grid.append(soon);
    }
    return frag;
  }

  function commit(i, focus) {
    view.replaceChildren(build(i));
    current = i;
    document.title = ROUTES[i].title;
    document.querySelectorAll('nav a').forEach((a) => {
      const on = a.dataset.nav === (ROUTES[i].nav || ROUTES[i].path);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (focus) { const h = view.querySelector('h1'); if (h) h.focus({ preventScroll: true }); }
  }

  /* ---------- the swim ---------- */
  const ease = (t) => 0.5 - Math.cos(Math.PI * t) / 2;

  function swim(next) {
    return new Promise((resolve) => {
      const dir = next > current ? 1 : -1;            // 1 = fish swims left→right
      window.scrollTo(0, 0);
      layer.replaceChildren(build(next));
      layer.style.display = 'block';
      layer.style.backgroundPosition = '0 ' + (-(stage.getBoundingClientRect().top + window.scrollY)) + 'px';
      stage.style.minHeight = Math.max(view.offsetHeight, layer.offsetHeight) + 'px';
      swimmer.style.display = 'block';
      const W = stage.clientWidth, fw = swimmer.offsetWidth, fh = swimmer.offsetHeight;
      const top = swimmer.offsetTop;
      const start = dir === 1 ? -fh - 40 : W + 40;     // element left edge, start of swim
      const end   = dir === 1 ? W + 40 : -fh - 40;
      const dur = W < 700 ? 1100 : 1500;
      const X = (u) => (dir === 1 ? u : W - u);                    // mirror when swimming right→left

      const t0 = performance.now();
      let lastBub = 0;

      const frame = (now) => {
        const t = Math.min(1, (now - t0) / dur), e = ease(t);
        const x = start + (end - start) * e;
        const bob = Math.sin(t * Math.PI * 6) * 14;
        const rot = dir * (80 + Math.sin(t * Math.PI * 12) * 7);   // head forward, legs trailing, little kick
        swimmer.style.transform = `translate3d(${x}px,${bob}px,0) rotate(${rot}deg)`;
        const uc = dir === 1 ? x + fw / 2 : W - (x + fw / 2);      // fish centre in swim direction
        const edge = x + fw / 2, F = W < 700 ? 44 : 80;              // new page fades in behind the fish (feathered seam)
        const m = dir === 1
          ? `linear-gradient(to right,#000 ${edge - F}px,transparent ${edge}px)`
          : `linear-gradient(to left,#000 ${W - edge - F}px,transparent ${W - edge}px)`;
        layer.style.webkitMaskImage = layer.style.maskImage = m;
        if (now - lastBub > 55 && t < 0.98) {
          lastBub = now;
          const cy = top + fh / 2 + bob;
          for (let n = 0; n < 3; n++) {
            const b = el('i', 'bub');
            const sz = 7 + Math.random() * 20;
            const nearFish = n < 2;
            const ux = uc - 56 + (Math.random() * 120 - 20);
            b.style.width = b.style.height = sz + 'px';
            b.style.left = (X(ux) - sz / 2) + 'px';
            b.style.top = (nearFish ? cy + (Math.random() * 120 - 60) : Math.random() * Math.min(stage.offsetHeight, window.innerHeight)) + 'px';
            b.style.setProperty('--dx', (Math.random() * 40 - 20) + 'px');
            b.style.setProperty('--rise', (50 + Math.random() * 90) + 'px');
            b.style.animationDuration = (0.8 + Math.random() * 0.8) + 's';
            b.addEventListener('animationend', () => b.remove());
            stage.append(b);
          }
        }
        if (t < 1) { requestAnimationFrame(frame); return; }
        commit(next, true);
        layer.style.display = 'none'; layer.style.clipPath = ''; layer.style.webkitMaskImage = layer.style.maskImage = ''; layer.replaceChildren();
        swimmer.style.display = 'none';
        stage.style.minHeight = '';
        resolve();
      };
      requestAnimationFrame(frame);
    });
  }

  async function navigate(i) {
    if (busy) { pending = i; return; }
    if (i === current) return;
    if (current < 0 || reduceMotion.matches) { commit(i, current >= 0); window.scrollTo(0, 0); return; }
    busy = true;
    await swim(i);
    busy = false;
    if (pending != null && pending !== current) { const p = pending; pending = null; navigate(p); }
    pending = null;
  }

  /* ---------- wiring ---------- */
  window.addEventListener('hashchange', () => {
    if (!isRoute(location.hash)) return;
    navigate(routeFromHash(location.hash));
  });
  document.querySelector('.skip').addEventListener('click', (e) => { e.preventDefault(); view.focus(); });

  const boot = () => navigate(routeFromHash(location.hash));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
