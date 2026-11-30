(() => {
  const { products, productURL } = window.BTI;
  const grid = document.querySelector('[data-company-products]');
  grid.replaceChildren(...products.map(product => {
    const link = document.createElement('a');
    link.className = 'company-product';
    link.href = productURL(product.id);
    const frame = document.createElement('span');
    frame.className = 'company-product-media';
    const image = document.createElement('img');
    image.src = product.overviewImage;
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    frame.append(image);
    const name = document.createElement('h3');
    name.textContent = product.name;
    link.append(frame, name);
    return link;
  }));

  function positionDeepLink() {
    if (!['#who-we-are', '#manufacturing'].includes(location.hash)) return;
    const target = document.querySelector(location.hash);
    const { lenis } = window.BTI.scroll;
    if (lenis) {
      lenis.resize();
      const offset = document.querySelector('.nav-shell').offsetHeight + 16;
      lenis.scrollTo(target, { immediate: true, offset: -offset });
    } else {
      target.scrollIntoView({ behavior: 'instant' });
    }
  }
  window.addEventListener('hashchange', positionDeepLink);
  window.addEventListener('load', positionDeepLink, { once: true });

  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger) return;
  gsap.matchMedia().add({
    motion: '(prefers-reduced-motion: no-preference)',
    desktop: '(min-width: 761px)'
  }, context => {
    if (!context.conditions.motion) return;
    const hero = document.querySelector('.company-hero');
    const media = hero.querySelector('.company-hero-media');
    if (!location.hash) {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from(media, { clipPath: 'inset(0 0 13% 0)', duration: 1.2 }, 0)
        .from(media.querySelector('img'), { scale: 1.1, duration: 1.5 }, 0)
        .from(hero.querySelectorAll('.eyebrow, h1 span, .line-link'), {
          opacity: .38, y: 26, stagger: .09, duration: .8, clearProps: 'opacity,transform'
        }, .14);
    }
    const reveal = context.add('reveal', items => {
      gsap.from(items, { y: 21, opacity: .55, duration: .65, stagger: .055, ease: 'power3.out', clearProps: 'opacity,transform' });
      const strokes = items.flatMap(item => [...item.querySelectorAll('.company-icon path')]);
      strokes.forEach(path => {
        const length = path.getTotalLength();
        gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, {
          strokeDashoffset: 0, duration: .7, clearProps: 'strokeDasharray,strokeDashoffset'
        });
      });
    });
    ScrollTrigger.batch('[data-company-rise]', { start: 'top 90%', once: true, onEnter: reveal });
    document.querySelectorAll('figure[data-company-mask]').forEach(figure => {
      gsap.from(figure, { clipPath: 'inset(0 15% 0 0)', duration: .95, ease: 'power3.out',
        scrollTrigger: { trigger: figure, start: 'top 86%', once: true } });
    });
    const timeline = document.querySelector('.company-timeline');
    gsap.fromTo(timeline, { '--company-progress': .12 }, { '--company-progress': 1, ease: 'none',
      scrollTrigger: { trigger: timeline, start: 'top 88%', end: 'bottom 50%', scrub: .5 } });
    if (context.conditions.desktop) {
      const factory = document.querySelector('.company-manufacturing');
      gsap.fromTo(factory.querySelector('img'), { yPercent: -5 }, { yPercent: 5, ease: 'none',
        scrollTrigger: { trigger: factory, start: 'top bottom', end: 'bottom top', scrub: .6 } });
    }
  });
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
})();
