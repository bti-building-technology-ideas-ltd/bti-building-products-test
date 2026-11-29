(() => {
  const app = window.BTI;
  const { gsap } = window;
  const { lenis, to } = app.scroll;
  const hover = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('#header');
  const shell = header.querySelector('.nav-shell');
  const veil = document.querySelector('.menu-veil');
  const mobile = header.querySelector('.mobile-toggle');
  const productsNav = header.querySelector('.products-nav');
  const buttons = [...header.querySelectorAll('.menu-toggle')];
  const panels = [...header.querySelectorAll('.mega')];
  const hero = document.querySelector('.hero,[data-nav-dark]');
  const factory = document.querySelector('#factory .factory-feature');
  let openMenu = '', timer = 0, frame = 0, tween, trigger;

  function updateTheme() {
    frame = 0;
    const { top, bottom, height } = shell.getBoundingClientRect();
    const heroBounds = hero?.getBoundingClientRect();
    const factoryBounds = factory?.getBoundingClientRect();
    const overHero = !!heroBounds && heroBounds.top <= top + 1 && heroBounds.bottom >= bottom;
    const overFactory = !!factoryBounds && factoryBounds.top <= top + height / 2 && factoryBounds.bottom > bottom;
    header.classList.toggle('scrolled', scrollY > 65 || (!overHero && document.body.dataset.page !== 'home'));
    header.classList.toggle('over-hero', overHero);
    header.classList.toggle('over-factory', overFactory);
  }

  function syncTheme() {
    if (!frame) frame = requestAnimationFrame(updateTheme);
  }

  const isOpen = () => !!openMenu || header.classList.contains('mobile-open');
  function syncOverlay() {
    if (isOpen() || document.querySelector('dialog[open]')) lenis?.stop();
    else lenis?.start();
    document.dispatchEvent(new Event('bti:overlaychange'));
  }

  function setMenu(id, opener) {
    clearTimeout(timer);
    if (id === openMenu) return;
    tween?.kill();
    openMenu = id;
    trigger = opener;
    header.classList.toggle('open', !!id);
    veil.hidden = !id;
    buttons.forEach(button => button.setAttribute('aria-expanded', String(button.dataset.menu === id)));
    panels.forEach(panel => {
      panel.hidden = panel.id !== id;
      if (gsap) gsap.set([panel, ...panel.querySelectorAll('.mega-card')], { clearProps: 'clipPath,transform,opacity' });
    });
    if (id && gsap && !reduce.matches) {
      const panel = document.getElementById(id);
      tween = gsap.timeline()
        .fromTo(panel, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)', duration: .42, ease: 'power3.out', clearProps: 'clipPath' })
        .from(panel.querySelectorAll('.mega-card'), { y: 14, opacity: .45, duration: .4, stagger: .04, clearProps: 'transform,opacity' }, .12);
    }
    syncOverlay();
  }

  function close() {
    header.classList.remove('mobile-open');
    mobile.setAttribute('aria-expanded', 'false');
    if (openMenu) setMenu('');
    else syncOverlay();
  }

  app.navigation = { close, isOpen, syncOverlay };
  updateTheme();
  ['scroll', 'resize', 'pageshow', 'load'].forEach(name => window.addEventListener(name, syncTheme, { passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) syncTheme(); });
  if (window.ResizeObserver) {
    const observer = new ResizeObserver(syncTheme);
    [shell, hero, factory].filter(Boolean).forEach(el => observer.observe(el));
  }

  productsNav.addEventListener('mouseenter', () => {
    if (hover.matches) setMenu('products-menu', productsNav.querySelector('.products-menu-toggle'));
  });
  buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
      if (hover.matches && !button.closest('.products-nav')) setMenu(button.dataset.menu, button);
    });
    button.addEventListener('click', event => {
      const id = button.dataset.menu;
      if (hover.matches && event.detail > 0 && openMenu === id) return;
      setMenu(openMenu === id ? '' : id, button);
    });
  });
  header.addEventListener('mouseenter', () => clearTimeout(timer));
  header.addEventListener('mouseleave', () => {
    if (hover.matches) timer = setTimeout(() => setMenu(''), 150);
  });
  header.querySelectorAll('.nav-link:not(.menu-toggle):not([data-products-link])').forEach(link => {
    link.addEventListener('mouseenter', () => { if (hover.matches) setMenu(''); });
  });
  veil.addEventListener('click', close);
  mobile.addEventListener('click', () => {
    if (header.classList.contains('mobile-open')) close();
    else {
      header.classList.add('mobile-open');
      mobile.setAttribute('aria-expanded', 'true');
      syncOverlay();
    }
  });
  window.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !isOpen()) return;
    const returnTo = header.classList.contains('mobile-open') ? mobile : trigger;
    close();
    returnTo?.focus();
  });
  hover.addEventListener('change', close);

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (header.contains(link)) close();
    const href = link.getAttribute('href');
    if (!href.startsWith('#')) return;
    event.preventDefault();
    if (href === '#') return;
    const target = document.getElementById(href.slice(1));
    if (target) {
      if (isOpen()) close();
      if (target.id !== 'top' && target.id !== 'home') history.replaceState(null, '', href);
      to(target);
    }
  });
})();
