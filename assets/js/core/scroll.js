(() => {
  const { gsap, ScrollTrigger, Lenis } = window;
  if (gsap && ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const lenis = !preference.matches && Lenis && gsap
    ? new Lenis({ lerp: .11, smoothWheel: true, syncTouch: false, anchors: false, prevent: node => !!node.closest('dialog,.mega') })
    : null;
  if (lenis) {
    if (ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  document.documentElement.dataset.scroll = lenis ? 'lenis' : 'native';

  function to(target) {
    if (lenis) {
      lenis.resize();
      const header = document.querySelector('.nav-shell');
      const offset = target.id === 'top' || target.id === 'home' ? 0 : -(header?.offsetHeight || 0) - 12;
      lenis.scrollTo(target, { offset });
    } else {
      target.scrollIntoView({ behavior: preference.matches ? 'instant' : 'smooth' });
    }
  }

  window.BTI.scroll = { lenis, to };
})();
