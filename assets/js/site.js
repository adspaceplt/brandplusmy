// Years in business: 31 is written in the page for 2027, then goes up by one every January.
document.querySelectorAll('[data-since]').forEach(el => {
  el.textContent = Math.max(+el.textContent, new Date().getFullYear() - el.dataset.since);
});

// Brandplus site behaviour: menu, tabs, slider and motion. No libraries.
{
const root = document.documentElement;
const all = (s, el = document) => [...el.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const onPress = (el, fn) => {
  el.addEventListener('click', fn);
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } });
};

// Mobile menu
const burger = document.querySelector('.menu-button');
const setMenu = open => {
  root.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
  if (open) root.classList.remove('navup');
};
if (burger) {
  // Sustainability folds open on tap; on a Sustainability page it starts open
  const drop = document.querySelector('.nav-dropdown'), fold = drop.querySelector('.nav-dropdown-toggle');
  const setFold = open => { drop.classList.toggle('is-open', open); fold.setAttribute('aria-expanded', open); };
  if (matchMedia('(max-width: 991px)').matches) {
    fold.setAttribute('role', 'button');
    setFold(!!drop.querySelector('.w--current'));
    onPress(fold, () => setFold(!drop.classList.contains('is-open')));
  }
  const close = document.querySelector('.close-menu-button');
  onPress(burger, e => { e.stopPropagation(); setMenu(true); close.focus(); });
  onPress(close, () => { setMenu(false); burger.focus(); });
  document.addEventListener('click', e => { if (!e.target.closest('.nav-menu')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); burger.focus(); } });
}

// Tabs
for (const box of all('.w-tabs')) {
  const tabs = all('.w-tab-link', box), panes = all('.w-tab-pane', box);
  const show = i => {
    tabs.forEach((t, n) => { t.classList.toggle('w--current', n === i); t.setAttribute('aria-selected', n === i); t.tabIndex = n === i ? 0 : -1; });
    panes.forEach((p, n) => p.classList.toggle('w--tab-active', n === i));
  };
  tabs.forEach((t, i) => {
    onPress(t, e => { e.preventDefault(); show(i); });
    t.addEventListener('keydown', e => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault(); const n = (i + step + tabs.length) % tabs.length; show(n); tabs[n].focus();
    });
  });
  show(Math.max(0, tabs.findIndex(t => t.classList.contains('w--current'))));
}

// Slider: a native scroller with arrows, dots and autoplay
for (const box of all('.w-slider')) {
  const mask = box.querySelector('.w-slider-mask'), slides = all('.w-slide', box), nav = box.querySelector('.w-slider-nav');
  let at = 0, hold = false;
  const go = i => { at = (i + slides.length) % slides.length; mask.scrollTo({ left: at * mask.clientWidth, behavior: still ? 'auto' : 'smooth' }); };
  const dots = slides.map((_, i) => {
    const d = document.createElement('button');
    d.type = 'button'; d.className = 'slider-dot'; d.textContent = i + 1; d.setAttribute('aria-label', `Show photo ${i + 1}`);
    d.addEventListener('click', () => go(i)); nav.append(d); return d;
  });
  const mark = () => { at = Math.round(mask.scrollLeft / mask.clientWidth); dots.forEach((d, i) => d.toggleAttribute('aria-current', i === at)); };
  mask.addEventListener('scroll', mark, { passive: true }); mark();
  onPress(box.querySelector('.w-slider-arrow-left'), () => go(at - 1));
  onPress(box.querySelector('.w-slider-arrow-right'), () => go(at + 1));
  for (const [on, off] of [['pointerenter', 'pointerleave'], ['focusin', 'focusout']]) {
    box.addEventListener(on, () => { hold = true; }); box.addEventListener(off, () => { hold = false; });
  }
  if (!still) setInterval(() => { if (!hold && !document.hidden) go(at + 1); }, 4000);
}
if (still) all('video[autoplay]').forEach(v => { v.removeAttribute('autoplay'); v.pause(); });

// Motion: content is hidden only while this script is running
if (!still && 'IntersectionObserver' in window) {
  // Split headlines at their existing line breaks; the words stay the same
  for (const h of all('.banner-full-width h1, .inner .banner-wrapper-left h1, .inner .banner-title-wrapper h1, .kw-hero h1')) {
    const lines = [[]];
    for (const n of [...h.childNodes]) n.nodeName === 'BR' ? lines.push([]) : lines.at(-1).push(n);
    h.replaceChildren(...lines.map((ns, i) => {
      const o = document.createElement('span'), s = document.createElement('span');
      o.className = 'ln'; s.style.setProperty('--d', .15 + i * .14 + 's'); s.append(...ns); o.append(s); return o;
    }));
    h.classList.add('watch');
  }
  const rise = (sel, step = .1) => all(sel).forEach((e, i) => { e.classList.add('rise', 'watch'); e.style.setProperty('--d', i % 5 * step + 's'); });
  rise('.banner-description-white, .banner-description, .banner-link-wtapper, .kw-hero p, .kw-hero a', .15);
  rise('.card-wrapper-small, .services-item');
  rise('.medium-wrapper-title, .number-holder');
  rise('.text-content-wrapper-medium > *, .spark-3-column-flex-row > div, .kw section, .inner .flex-vertical-center > *', .08);
  rise('.text-content-wrapper > *, .right-text-content > *', .08);
  rise('.light-border-bottom h2, .company-logo-wrapper img', .06);
  rise('.footer-brand-wrapper > *', .12);
  for (const i of all('.column-image-medium, .column-image-large, .image-6')) i.parentElement.classList.add('wipe', 'watch');
  root.classList.add('fx');
  const count = el => {
    const end = el.textContent, max = +end.replace(/\D/g, ''), tail = end.replace(/[\d,]/g, ''), t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / 1600), v = Math.round(max * (1 - (1 - p) ** 4));
      el.textContent = p < 1 ? v.toLocaleString('en') + tail : end; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const seen = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) {
    e.target.classList.add('in'); [...(e.target.matches('.number-title')?[e.target]:e.target.querySelectorAll('.number-title'))].filter(n=>/^\s*[\d,]+[+%]?\s*$/.test(n.textContent)).forEach(count); seen.unobserve(e.target); } },
    { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  requestAnimationFrame(() => requestAnimationFrame(() => all('.watch').forEach(e => seen.observe(e))));
}
let last = 0, busy = false;
const hero = document.querySelector('.banner-full-width');
const onScroll = () => { busy = false; const y = Math.max(0, scrollY);
  root.classList.toggle('scrolled', y > 40);
  root.classList.toggle('navup', y > 500 && y > last && !root.classList.contains('menu-open'));
  if (!still && hero && y < hero.offsetHeight) hero.style.setProperty('--hy', Math.min(y * .06, hero.offsetHeight * .055) + 'px');
  last = y; };
addEventListener('scroll', () => { if (!busy) { busy = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();
}
