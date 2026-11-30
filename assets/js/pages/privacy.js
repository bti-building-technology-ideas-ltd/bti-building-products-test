(() => {
  const article = document.querySelector('.privacy-article');
  const sections = [...article.querySelectorAll('section')];
  const links = [...document.querySelectorAll('.privacy-toc a')];
  const progress = document.querySelector('.privacy-progress');
  const nav = document.querySelector('.nav-shell');
  let scheduled = false;
  let active = -1;

  function update() {
    scheduled = false;
    const offset = (nav?.offsetHeight || 0) + 55;
    const bounds = article.getBoundingClientRect();
    const distance = Math.max(bounds.height - innerHeight + offset, 1);
    progress.style.transform = 'scaleX(' + Math.min(Math.max((offset - bounds.top) / distance, 0), 1) + ')';
    const index = Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= offset));
    if (index === active) return;
    links[active]?.removeAttribute('aria-current');
    links[index].setAttribute('aria-current', 'location');
    active = index;
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  }

  ['scroll', 'resize', 'load', 'pageshow'].forEach(event => window.addEventListener(event, schedule, { passive: true }));
  document.fonts?.ready.then(schedule);
  update();

  const { gsap } = window;
  if (!gsap) return;
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    if (location.hash) return;
    const strokes = [...document.querySelectorAll('.privacy-art-stroke')];
    gsap.timeline()
      .from('.privacy-hero-copy > *', { y: 19, opacity: .42, stagger: .08, duration: .74, ease: 'power3.out' }, 0)
      .fromTo(strokes, {
        strokeDasharray: (_, stroke) => stroke.getTotalLength(),
        strokeDashoffset: (_, stroke) => stroke.getTotalLength()
      }, { strokeDashoffset: 0, duration: 1.25, stagger: .15, clearProps: 'strokeDasharray,strokeDashoffset', ease: 'power2.out' }, .1);
  });
})();
