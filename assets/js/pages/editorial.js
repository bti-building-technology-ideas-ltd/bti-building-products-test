(() => {
  const { gsap, ScrollTrigger } = window;
  const main = document.querySelector('#page-content');
  const imageDialog = document.querySelector('#photo-dialog');
  const videoDialog = document.querySelector('#film-dialog');
  const filters = [...main.querySelectorAll('[data-photo-filter]')];
  const blogPages = [...main.querySelectorAll('[data-blog-link-page]')];
  if (blogPages.length) {
    const cards = [...main.querySelectorAll('[data-blog-page]')];
    const list = main.querySelector('#journal');
    const status = main.querySelector('[data-blog-status]');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let transition;
    let targetPage;

    function pageFromURL() {
      const requested = new URLSearchParams(location.search).get('page');
      return blogPages.some(link => link.dataset.blogLinkPage === requested) ? requested : '1';
    }

    function renderPage(page) {
      const shown = cards.filter(card => card.dataset.blogPage === page);
      cards.forEach(card => { card.hidden = card.dataset.blogPage !== page; });
      blogPages.forEach(link => {
        if (link.dataset.blogLinkPage === page) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
      status.textContent = 'Page ' + page + ' of ' + blogPages.length;
      window.BTI.scroll.lenis?.resize();
      ScrollTrigger?.refresh();
      return shown;
    }

    function showPage(page, moveToList) {
      transition?.kill();
      targetPage = page;
      if (gsap) {
        gsap.set(cards, { clearProps: 'transform,opacity' });
        gsap.set(list.querySelectorAll('.editorial-tile-image'), { '--blog-wipe': '0%' });
        gsap.set(list.querySelectorAll('.editorial-tile-copy'), { clearProps: 'transform,opacity' });
      }

      if (!moveToList || !gsap || reducedMotion.matches) {
        const shown = renderPage(page);
        if (moveToList) {
          window.BTI.scroll.to(list);
          shown[0].querySelector('a').focus({ preventScroll: true });
        }
        return;
      }

      const outgoing = cards.filter(card => !card.hidden);
      transition = gsap.to(outgoing, {
        y: -14, opacity: 0, duration: .22, stagger: { amount: .18 }, ease: 'power2.in',
        onComplete: () => {
          gsap.set(outgoing, { clearProps: 'transform,opacity' });
          const shown = renderPage(page);
          shown[0].querySelector('a').focus({ preventScroll: true });
          window.BTI.scroll.to(list);
          const images = shown.map(card => card.querySelector('.editorial-tile-image'));
          const copy = shown.map(card => card.querySelector('.editorial-tile-copy'));
          transition = gsap.timeline()
            .fromTo(images, { '--blog-wipe': '52%' }, { '--blog-wipe': '0%', stagger: { amount: .38 }, duration: .82, ease: 'power3.inOut' }, 0)
            .fromTo(copy, { y: 18, opacity: .45 }, {
              y: 0, opacity: 1, stagger: { amount: .38 }, duration: .58, ease: 'power3.out', clearProps: 'transform,opacity'
            }, .2);
        }
      });
    }

    showPage(pageFromURL(), false);
    blogPages.forEach(link => link.addEventListener('click', event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const page = link.dataset.blogLinkPage;
      if (page === targetPage) return;
      history.pushState(null, '', link.href);
      showPage(page, true);
    }));
    window.addEventListener('popstate', () => showPage(pageFromURL(), false));
  }

  filters.forEach(button => button.addEventListener('click', () => {
    const group = button.dataset.photoFilter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    main.querySelectorAll('[data-photo-group]').forEach(photo => {
      photo.hidden = group !== 'all' && photo.dataset.photoGroup !== group;
    });
    window.BTI.scroll.lenis?.resize();
    ScrollTrigger?.refresh();
  }));

  main.querySelectorAll('[data-photo]').forEach(button => button.addEventListener('click', () => {
    const photo = button.querySelector('img');
    const image = imageDialog.querySelector('img');
    image.src = photo.currentSrc || photo.src;
    image.alt = photo.alt;
    imageDialog.querySelector('#photo-caption').textContent = photo.alt;
    window.BTI.openDialog(imageDialog);
  }));

  main.querySelectorAll('[data-video]').forEach(button => button.addEventListener('click', () => {
    const id = button.dataset.video;
    const title = button.closest('article').querySelector('h3').textContent;
    const frame = document.createElement('iframe');
    frame.title = title;
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    videoDialog.querySelector('#film-title').textContent = title;
    videoDialog.querySelector('#film-frame').replaceChildren(frame);
    videoDialog.querySelector('a').href = 'https://www.youtube.com/watch?v=' + id;
    window.BTI.openDialog(videoDialog);
  }));

  window.BTI.scroll.lenis?.resize();
  if (!gsap || !ScrollTrigger) return;
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', context => {
    const contactIntro = main.querySelector('.contact-intro');
    if (contactIntro && !location.hash) {
      const formPanel = contactIntro.querySelector('.contact-enquiry');
      gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } })
        .from(contactIntro.querySelectorAll('.contact-method'), { y: 16, opacity: .4, duration: .58, stagger: .075 }, .08)
        .from(formPanel, { y: 24, opacity: .66, duration: .8 }, .02)
        .from(formPanel.querySelectorAll('.contact-enquiry-form > label, .contact-submit'), {
          y: 12, opacity: .44, duration: .52, stagger: .055
        }, .23);
    }
    const hero = main.querySelector('.editorial-hero');
    const image = hero?.querySelector('.editorial-hero-media img');
    if (hero && !location.hash) {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (image) intro.from(image, { scale: 1.09, duration: 1.65 }, 0);
      intro.from(hero.querySelector('.editorial-hero-copy').children, {
        y: 22, opacity: .6, duration: .86, stagger: .1, clearProps: 'transform,opacity'
      }, .12);
    }
    if (image) {
      gsap.to(image, {
        yPercent: 8, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .55 }
      });
    }
    main.querySelectorAll('[data-editorial-reveal]').forEach(item => {
      const reveal = context.add(null, () => {
        gsap.fromTo(item, { y: 18, opacity: .72 }, { y: 0, opacity: 1, duration: .72, ease: 'power3.out', clearProps: 'transform,opacity' });
      });
      ScrollTrigger.create({ trigger: item, start: 'top 90%', onEnter: reveal });
    });
  });
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
})();
