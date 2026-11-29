(() => {
  const { products, productURL } = window.BTI;
  const { gsap, ScrollTrigger } = window;
  const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
  const cta = (label, href) => '<a class="catalogue-cta" href="' + href + '">' + label + ' <span aria-hidden="true">↗</span></a>';
  const number = index => String(index + 1).padStart(2, '0');
  const technical = product => `<ul class="catalogue-attributes" aria-label="Product attributes">
    ${product.attributes.map(attribute => '<li>' + escape(attribute) + '</li>').join('')}
  </ul>
  <table class="catalogue-specs">
    <caption class="sr-only">${escape(product.name)} product details</caption>
    <thead><tr>${product.headings.map(heading => '<th scope="col">' + escape(heading) + '</th>').join('')}</tr></thead>
    <tbody>${product.rows.map(([label, ...values]) => '<tr><th scope="row">' + escape(label) + '</th>' +
      values.map(value => '<td>' + escape(value) + '</td>').join('') + '</tr>').join('')}</tbody>
  </table>`;

  function renderOverview(list) {
    list.innerHTML = products.map((product, index) => `
      <article class="catalogue-item" id="${product.id}" aria-labelledby="${product.id}-title">
        <div class="catalogue-item-copy">
          <div class="catalogue-meta"><span>${number(index)} / ${escape(product.type)}</span><span>${escape(product.group === 'electrical' ? 'Electrical range' : product.rows.length + ' listed variants')}</span></div>
          <h2 id="${product.id}-title">${escape(product.name)}</h2>
          <p>${escape(product.detail)}</p>
          ${technical(product)}
          ${cta('View product details', productURL(product.id))}
        </div>
        <figure class="catalogue-item-media">
          <a class="catalogue-image-link" href="${productURL(product.id)}" aria-label="View ${escape(product.name)} details">
            <img src="${product.overviewImage}" alt="" loading="lazy" decoding="async">
          </a>
        </figure>
      </article>`).join('');
  }

  function renderShowcase(product) {
    return `
      <section class="detail-showcase" id="product-applications" aria-labelledby="application-title">
        <div class="application-intro">
          <h2 id="application-title">Where to use it.</h2>
          <p>Illustrated examples for ${escape(product.name)}.</p>
          <div class="application-rule" aria-hidden="true"><span></span></div>
        </div>
        <div class="detail-showcase-grid">
          ${product.showcase.map(([file, title, description, where, guidance], index) => `
            <article class="application-example">
              <figure class="detail-showcase-photo">
                <img src="./assets/images/catalogue/${file}" alt="${escape(description)}" loading="lazy" decoding="async">
              </figure>
              <div class="application-copy">
                <div class="catalogue-meta"><span>Application ${number(index)}</span></div>
                <h3>${escape(title)}</h3>
                <p class="application-use">${escape(where)}</p>
                <p>${escape(guidance)}</p>
              </div>
            </article>`).join('')}
        </div>
        <div class="application-contact">
          <div><h3>Discuss your project.</h3><p>Share your intended application, dimensions or estimated quantities with our team.</p></div>
          <div class="application-actions">
            <a class="catalogue-cta" href="https://wa.me/8801313401405">Message on WhatsApp <span aria-hidden="true">↗</span></a>
            <button class="application-enquire" type="button" data-quote data-interest="${escape(product.name)}">Project enquiry <span aria-hidden="true">↗</span></button>
            <a class="application-enquire" href="tel:16604">Call 16604</a>
          </div>
        </div>
      </section>`;
  }

  function renderDetail(main) {
    const hero = main.querySelector('.detail-hero');
    const id = new URLSearchParams(location.search).get('product');
    const index = products.findIndex(product => product.id === id);
    if (index < 0) {
      hero.insertAdjacentHTML('beforeend', '<div><h1 id="detail-title">Product unavailable</h1><p>Choose a product from the catalogue.</p></div>');
      return;
    }
    const product = products[index];
    document.title = product.name + ' | bti Building Products';
    document.querySelector('meta[name="description"]').content = product.detail;
    hero.insertAdjacentHTML('beforeend', `
        <div class="detail-hero-copy">
          <div class="catalogue-meta"><span>${number(index)} / ${escape(product.type)}</span></div>
          <h1 id="detail-title">${escape(product.name)}</h1>
          <p>${escape(product.detail)}</p>
          <div class="detail-actions">
            <a class="catalogue-cta" href="#product-specifications">View specifications <span aria-hidden="true">↓</span></a>
            <a class="detail-enquire" href="#product-applications">See applications <span aria-hidden="true">↓</span></a>
            <button class="detail-enquire" type="button" data-quote data-interest="${escape(product.name)}">Enquire <span aria-hidden="true">↗</span></button>
          </div>
        </div>
        <figure class="catalogue-item-media detail-media"><img src="${product.detailImage}" alt="${escape(product.name)} — illustrative product visual" fetchpriority="high"></figure>
`);
    main.insertAdjacentHTML('beforeend', `
      <section class="detail-facts" id="product-specifications" aria-labelledby="detail-facts-title">
        <div class="detail-technical"><h2 id="detail-facts-title">Product specifications</h2>${technical(product)}</div>
        <aside class="detail-planning"><h3>Plan your project</h3><p>${escape(product.planning)}</p><a class="line-link" href="tel:16604">Call 16604 <span aria-hidden="true">↗</span></a></aside>
      </section>
      ${renderShowcase(product)}`);
  }

  const list = document.querySelector('.catalogue-list');
  if (list) renderOverview(list);
  else renderDetail(document.querySelector('#detail-main'));
  window.BTI.scroll.lenis?.resize();
  if (!gsap || !ScrollTrigger) return;

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', context => {
    const heroCopy = document.querySelector('.catalogue-hero-copy');
    const cover = document.querySelector('.catalogue-hero-media img');
    if (heroCopy && cover && !location.hash) {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from(cover, { scale: 1.13, duration: 2, clearProps: 'scale' }, 0)
        .from(heroCopy.querySelectorAll('h1 span > span'), {
          yPercent: 105, stagger: .13, duration: 1.12, ease: 'power4.out', clearProps: 'transform'
        }, .08)
        .from(heroCopy.querySelectorAll('p, a'), {
          y: 20, opacity: .42, stagger: .12, duration: .8, clearProps: 'transform,opacity'
        }, .43);
    }

    const addParallax = (image, container, amount) => {
      gsap.fromTo(image, { yPercent: -amount }, {
        yPercent: amount,
        ease: 'none',
        scrollTrigger: { trigger: container, start: 'top bottom', end: 'bottom top', scrub: .55 }
      });
    };

    if (cover) {
      gsap.to(cover, {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: { trigger: '.catalogue-hero', start: 'top top', end: 'bottom top', scrub: .65 }
      });
    }

    document.querySelectorAll('.catalogue-item').forEach((item, index) => {
      const image = item.querySelector('img');
      const frame = item.querySelector('.catalogue-item-media');
      const copy = item.querySelector('.catalogue-item-copy');
      const direction = index % 2 ? -1 : 1;
      addParallax(image, item, 4);

      const reveal = context.add(null, () => {
        gsap.timeline({ defaults: { overwrite: 'auto' } })
          .fromTo(frame, { '--product-mask': '34%', x: direction * 22 }, {
            '--product-mask': '0%', x: 0, duration: 1.05, ease: 'power3.inOut', clearProps: 'transform'
          }, 0)
          .fromTo(copy.children, { y: 24, opacity: .4 }, {
            y: 0, opacity: 1, duration: .72, stagger: .075, ease: 'power3.out', clearProps: 'transform,opacity'
          }, .16);
      });
      ScrollTrigger.create({ trigger: item, start: 'top 86%', end: 'bottom 12%', onEnter: reveal, onEnterBack: reveal });
    });

    const detailMedia = document.querySelector('.detail-media');
    if (detailMedia) {
      const intro = document.querySelector('.detail-hero');
      const detailCopy = intro.querySelector('.detail-hero-copy');
      const specs = document.querySelector('.detail-technical');
      const planning = document.querySelector('.detail-planning');

      if (!location.hash) {
        gsap.timeline()
          .fromTo(detailMedia, { '--detail-mask': '24%' }, {
            '--detail-mask': '0%', duration: 1.25, ease: 'power3.inOut'
          }, 0)
          .from(detailCopy.children, {
            y: 24, opacity: .55, duration: .78, stagger: .11, ease: 'power3.out', clearProps: 'transform,opacity'
          }, .18);
      }
      addParallax(detailMedia, intro, 2.5);

      const revealSpecs = context.add(null, () => {
        gsap.timeline({ defaults: { duration: .67, ease: 'power3.out', overwrite: 'auto', clearProps: 'transform' } })
          .fromTo(specs.querySelectorAll('h2, .catalogue-attributes'), { y: 20 }, { y: 0, stagger: .09 }, 0)
          .fromTo(specs.querySelectorAll('tbody tr'), { y: 12 }, { y: 0, stagger: .065 }, .14)
          .fromTo(planning, { y: 18 }, { y: 0 }, .2);
      });
      ScrollTrigger.create({ trigger: specs, start: 'top 86%', end: 'bottom 18%', onEnter: revealSpecs, onEnterBack: revealSpecs });
      const showcase = document.querySelector('.detail-showcase');
      gsap.from(showcase.querySelector('.application-rule span'), {
        scaleX: 0, ease: 'none',
        scrollTrigger: { trigger: showcase, start: 'top 85%', end: 'top 35%', scrub: .35 }
      });
      showcase.querySelectorAll('.application-example').forEach(example => {
        const frame = example.querySelector('.detail-showcase-photo');
        const copy = example.querySelector('.application-copy');

        addParallax(frame.querySelector('img'), example, 6);
        gsap.timeline({
          scrollTrigger: { trigger: example, start: 'top 88%', end: 'top 44%', scrub: .45 }
        })
          .fromTo(frame, { '--application-mask': '28%' }, { '--application-mask': '0%', duration: 1, ease: 'power2.out' }, 0)
          .fromTo(copy.children, { y: 26, opacity: .68 }, {
            y: 0, opacity: 1, duration: .72, stagger: .08, ease: 'power2.out'
          }, .22);
      });

      const contact = showcase.querySelector('.application-contact');
      const revealContact = context.add(null, () => gsap.fromTo(contact.children, { y: 18, opacity: .7 }, {
        y: 0, opacity: 1, duration: .7, stagger: .11, ease: 'power3.out', overwrite: 'auto', clearProps: 'transform,opacity'
      }));
      ScrollTrigger.create({ trigger: contact, start: 'top 88%', onEnter: revealContact });
    }
  });

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
})();
