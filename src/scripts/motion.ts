import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

export function initMotion() {
  (window as any).__mmMotion = true;
  const html = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  menu();
  accordions();
  priceSwitch();
  if (reduce) { html.classList.remove('motion', 'is-entering'); return; }

  // ── Smooth scroll
  const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as any).__lenis = lenis;
  $$<HTMLAnchorElement>('a[href^="#"], a[href*="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const target = document.querySelector(url.hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -72, duration: 1.4 });
      history.replaceState(null, '', url.hash);
    });
  });

  header(lenis);
  curtain();
  heroIntro();
  reveals();
  photos();
  marquees();
  scrubWords();
  counters();
  stickyIndex();
  horizontalPath();
  containerList();
  hoverPreview();
  if (finePointer) { cursor(); magnetic(); }

  if (location.hash) {
    const t = document.querySelector(location.hash);
    if (t) setTimeout(() => lenis.scrollTo(t as HTMLElement, { offset: -72, immediate: true }), 60);
  }
  window.addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

/* ───────── Header hides on the way down, returns on the way up ───────── */
function header(lenis: Lenis) {
  const h = $('[data-header]');
  if (!h) return;
  let last = 0;
  lenis.on('scroll', ({ scroll }: { scroll: number }) => {
    if (document.documentElement.classList.contains('menu-open')) return;
    const down = scroll > last && scroll > 240;
    h.classList.toggle('is-hidden', down);
    last = scroll;
  });
}

/* ───────── Mobile menu ───────── */
function menu() {
  const btn = $('[data-menu-btn]');
  const m = $('[data-menu]');
  if (!btn || !m) return;
  const links = $$('a', m);
  const set = (open: boolean) => {
    document.documentElement.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    m.setAttribute('aria-hidden', String(!open));
    links.forEach((l) => l.setAttribute('tabindex', open ? '0' : '-1'));
    const lenis = (window as any).__lenis as Lenis | undefined;
    open ? lenis?.stop() : lenis?.start();
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  links.forEach((l) => l.addEventListener('click', () => set(false)));
}

/* ───────── Red curtain between pages ───────── */
function curtain() {
  const c = $('[data-curtain]');
  if (!c) return;
  if (document.documentElement.classList.contains('is-entering')) {
    gsap.set(c, { yPercent: 0 });
    document.documentElement.classList.remove('is-entering');
    c.classList.add('is-on');
    gsap.to(c, { yPercent: -100, duration: 0.9, ease: 'expo.inOut', delay: 0.05, onComplete: () => c.classList.remove('is-on') });
  }
  $$<HTMLAnchorElement>('a[href]').forEach((a) => {
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || a.target === '_blank' || a.hasAttribute('download')) return;
    if (url.pathname === location.pathname) return;
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      sessionStorage.setItem('mm-curtain', '1');
      c.classList.add('is-on');
      gsap.fromTo(c, { yPercent: 100 }, { yPercent: 0, duration: 0.65, ease: 'expo.inOut', onComplete: () => { location.href = a.href; } });
    });
  });
  window.addEventListener('pageshow', (e) => { if ((e as PageTransitionEvent).persisted) gsap.set(c, { yPercent: 100 }); });
}

/* ───────── Hero entrance ───────── */
function heroIntro() {
  const hero = $('[data-hero]');
  if (!hero) return;
  const tl = gsap.timeline({ delay: document.querySelector('.curtain') ? 0.25 : 0 });
  const img = $('[data-hero-img] img', hero);
  if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 2.4, ease: 'expo.out' }, 0);
  const words = $$('[data-split] .wi', hero);
  tl.to(words, { yPercent: 0, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.06 }, 0.15);
  tl.to($$('[data-reveal]', hero), { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.1 }, 0.55);
  $$('[data-split]', hero).forEach((el) => el.setAttribute('data-done', ''));
  $$('[data-reveal]', hero).forEach((el) => el.setAttribute('data-done', ''));
  if (img) {
    gsap.to(img, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  }
}

/* ───────── Headlines rise, blocks fade up ───────── */
function reveals() {
  $$('[data-split]:not([data-done])').forEach((el) => {
    gsap.to($$('.wi', el), {
      yPercent: 0, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.05,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
    // the italic leans in a touch after the rest has landed
    const em = $$('em .wi', el);
    if (em.length) gsap.fromTo(em, { skewX: 8 }, { skewX: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 80%', once: true } });
  });
  ScrollTrigger.batch($$('[data-reveal]:not([data-done])'), {
    start: 'top 90%', once: true,
    onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }),
  });
}

/* ───────── Photos open like a blind, then drift ───────── */
function photos() {
  $$('[data-photo]').forEach((f) => {
    if (f.closest('[data-hero]')) { gsap.set(f, { clipPath: 'inset(0% 0% 0% 0%)' }); return; }
    gsap.fromTo(f, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: f, start: 'top 88%', once: true } });
    const img = $('img', f);
    if (img && f.hasAttribute('data-parallax')) {
      gsap.fromTo(img, { scale: 1.18, yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
    }
  });
}

/* ───────── Campaign lines: speed follows your scroll ───────── */
function marquees() {
  $$('[data-marquee]').forEach((m) => {
    const track = $('.marquee__track', m)!;
    const tween = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
    let dir = 1;
    ScrollTrigger.create({
      trigger: m, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => {
        const v = self.getVelocity();
        if (Math.abs(v) > 30) dir = v > 0 ? 1 : -1;
        gsap.to(tween, { timeScale: dir * (1 + Math.min(Math.abs(v) / 300, 5)), duration: 0.2, overwrite: true });
        gsap.to(tween, { timeScale: dir, duration: 1.2, delay: 0.25, ease: 'power2.out' });
      },
    });
  });
}

/* ───────── Long statements light up word by word ───────── */
function scrubWords() {
  $$('[data-scrub]').forEach((el) => {
    const txt = el.textContent ?? '';
    el.setAttribute('aria-label', txt.trim());
    el.innerHTML = txt.trim().split(/\s+/).map((w) => `<span aria-hidden="true" class="sw">${w}</span>`).join(' ');
    gsap.fromTo($$('.sw', el), { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  });
}

/* ───────── Numbers count up ───────── */
function counters() {
  $$('[data-count]').forEach((el) => countTo(el, Number(el.dataset.count), true));
}
function countTo(el: HTMLElement, to: number, onScroll = false) {
  const fmt = (n: number) => Math.round(n).toLocaleString('en-GB');
  const from = Number((el.textContent ?? '0').replace(/[^\d]/g, '')) || 0;
  const obj = { v: onScroll ? 0 : from };
  const run = () => gsap.to(obj, { v: to, duration: onScroll ? 1.6 : 0.9, ease: 'expo.out', onUpdate: () => { el.textContent = fmt(obj.v); } });
  if (onScroll) { el.textContent = fmt(to); ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => { obj.v = 0; el.textContent = '0'; run(); } }); }
  else run();
}

/* ───────── "Come to me if": index follows the panels ───────── */
function stickyIndex() {
  $$('[data-index]').forEach((root) => {
    const items = $$('[data-index-item]', root);
    const panels = $$('[data-index-panel]', root);
    panels.forEach((p, i) => {
      ScrollTrigger.create({
        trigger: p, start: 'top 55%', end: 'bottom 55%',
        onToggle: (s) => { if (s.isActive) items.forEach((it, j) => it.classList.toggle('is-active', i === j)); },
      });
    });
    items.forEach((it, i) => it.addEventListener('click', (e) => {
      e.preventDefault();
      (window as any).__lenis?.scrollTo(panels[i], { offset: -window.innerHeight * 0.3, duration: 1.3 });
    }));
  });
}

/* ───────── The path: a horizontal walk through the five stages ───────── */
function horizontalPath() {
  const mm = gsap.matchMedia();
  $$('[data-hpath]').forEach((sec) => {
    const track = $('[data-hpath-track]', sec)!;
    const bar = $('[data-hpath-bar]', sec);
    const steps = $$('[data-hpath-step]', sec);
    const dots = $$('[data-hpath-dot]', sec);
    mm.add('(min-width: 1000px)', () => {
      const dist = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: sec, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (s) => {
            if (bar) bar.style.transform = `scaleX(${s.progress})`;
            const idx = Math.min(steps.length - 1, Math.floor(s.progress * steps.length * 0.999));
            dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
          },
        },
      });
      steps.forEach((st) => {
        const inner = $$('[data-hpath-in]', st);
        gsap.fromTo(inner, { opacity: 0.25, y: 30 }, { opacity: 1, y: 0, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: st, containerAnimation: tween, start: 'left 85%', end: 'left 45%', scrub: true } });
      });
      return () => { if (bar) bar.style.transform = ''; };
    });
  });
}

/* ───────── The container: each agreement lights up as it passes ───────── */
function containerList() {
  $$('[data-agree] li').forEach((li) => {
    ScrollTrigger.create({ trigger: li, start: 'top 70%', onEnter: () => li.classList.add('is-on'), onLeaveBack: () => li.classList.remove('is-on') });
  });
}

/* ───────── Big links show a photo that follows the pointer ───────── */
function hoverPreview() {
  $$('[data-preview-list]').forEach((list) => {
    const pv = $('[data-preview]', list);
    if (!pv || !window.matchMedia('(hover: hover)').matches) return;
    const imgs = $$('[data-preview-img]', pv);
    const xTo = gsap.quickTo(pv, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(pv, 'y', { duration: 0.6, ease: 'power3' });
    list.addEventListener('mousemove', (e) => { const r = list.getBoundingClientRect(); xTo(e.clientX - r.left); yTo(e.clientY - r.top); });
    $$('[data-preview-row]', list).forEach((row, i) => {
      row.addEventListener('mouseenter', () => {
        imgs.forEach((im, j) => gsap.to(im, { opacity: i === j ? 1 : 0, duration: 0.4 }));
        gsap.to(pv, { scale: 1, opacity: 1, rotate: i % 2 ? 3 : -3, duration: 0.6, ease: 'expo.out' });
      });
    });
    list.addEventListener('mouseleave', () => gsap.to(pv, { scale: 0.6, opacity: 0, duration: 0.5, ease: 'expo.out' }));
  });
}

/* ───────── Cursor ───────── */
function cursor() {
  const dot = $('[data-cursor-dot]');
  const txt = $('[data-cursor-txt]');
  if (!dot || !txt) return;
  document.documentElement.classList.add('has-cursor');
  const xTo = gsap.quickTo(dot, 'x', { duration: 0.35, ease: 'power3' });
  const yTo = gsap.quickTo(dot, 'y', { duration: 0.35, ease: 'power3' });
  let shown = false;
  window.addEventListener('mousemove', (e) => {
    if (!shown) { shown = true; gsap.set(dot, { x: e.clientX, y: e.clientY }); gsap.to(dot, { opacity: 1, duration: 0.3 }); }
    xTo(e.clientX); yTo(e.clientY);
    const t = e.target as HTMLElement;
    const label = t.closest<HTMLElement>('[data-cursor-label]');
    const link = t.closest('a, button, [data-cursor="link"], summary, label');
    const onRed = !!t.closest('.on-blood, .btn, .curtain');
    dot.classList.toggle('on-red', onRed);
    dot.classList.toggle('is-text', !!label);
    dot.classList.toggle('is-link', !label && !!link);
    txt.textContent = label?.dataset.cursorLabel ?? '';
  }, { passive: true });
  document.addEventListener('mouseleave', () => gsap.to(dot, { opacity: 0, duration: 0.2 }));
  document.addEventListener('mouseenter', () => gsap.to(dot, { opacity: 1, duration: 0.2 }));
}

/* ───────── Buttons lean toward the pointer ───────── */
function magnetic() {
  $$('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.3);
      yTo((e.clientY - r.top - r.height / 2) * 0.4);
    });
    el.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
  });
}

/* ───────── FAQ: open and close smoothly ───────── */
function accordions() {
  $$('[data-acc]').forEach((acc) => {
    $$('[data-acc-btn]', acc).forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('[data-acc-item]')!;
        const open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
        setTimeout(() => ScrollTrigger.refresh(), 650);
      });
    });
  });
}

/* ───────── Prices: switch city ───────── */
function priceSwitch() {
  $$('[data-prices]').forEach((root) => {
    const btns = $$<HTMLButtonElement>('[data-city]', root);
    btns.forEach((b) => b.addEventListener('click', () => {
      const city = b.dataset.city!;
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      root.dataset.active = city;
      $$('[data-price]', root).forEach((p) => {
        const to = Number(p.dataset[city as 'lisbon' | 'away']);
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) p.textContent = to.toLocaleString('en-GB');
        else countTo(p, to);
      });
      $$('[data-city-note]', root).forEach((n) => { n.hidden = n.dataset.cityNote !== city; });
    }));
  });
}
