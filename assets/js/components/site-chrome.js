(() => {
  const app = window.BTI;
  const isHome = document.body.dataset.page === 'home';
  document.querySelector('[data-site-header]').outerHTML = `<header class="header" id="header">
        <div class="nav-shell">
            <a class="brand" href="./index.html" aria-label="bti Building Products home"><img class="brand-logo"
                    src="https://btibuildingproducts.com/wp-content/uploads/2020/07/newBuilding-Product-Logo-Gray-Color.png"
                    alt="bti Building Products"><span class="brand-fallback" hidden>bti Building Products</span></a>
            <nav class="nav" aria-label="Main navigation" id="nav">
                <a class="nav-link" data-home-link href="./index.html">Home</a>
                <a class="nav-link" data-about-link href="./about-us.html">About Us</a>
                <div class="nav-item products-nav">
                    <a class="nav-link" data-products-link href="./products.html">Products</a>
                    <button class="nav-link menu-toggle products-menu-toggle" type="button" data-menu="products-menu" aria-label="Show product options" aria-expanded="false" aria-controls="products-menu"><span class="chev" aria-hidden="true"></span></button>
                </div>
                <div class="nav-item"><button class="nav-link menu-toggle" data-menu="experience-menu" data-experience-link
                        aria-expanded="false" aria-controls="experience-menu">Experience <span
                            class="chev"></span></button></div>
                <a class="nav-link" data-blog-link href="./blog.html">Blog</a><a class="nav-link" data-contact-link href="./contact.html">Contact</a>
            </nav>
            <div class="nav-actions"><button class="quote-button" data-quote>Get Quote <span
                        aria-hidden="true">↗</span></button><button class="mobile-toggle" aria-label="Open navigation"
                    aria-expanded="false" aria-controls="nav"><span></span><span></span></button></div>
        </div>
        <div class="mega" id="products-menu" hidden>
            <div class="mega-head"><span>EXPLORE OUR MATERIALS</span><a href="./products.html">View all products ↗</a></div>
            <div class="mega-grid" id="mega-products"></div>
        </div>
        <div class="mega" id="experience-menu" hidden>
            <div class="mega-head"><span>EXPERIENCE BTI</span><a href="./index.html#inspiration">Find inspiration ↗</a></div>
            <div class="mega-grid experience-grid"><a class="mega-card"
                    href="./photo-gallery.html">
                    <div class="image-frame"><img
                            src="./photo-gallery-cover.webp"
                            alt=""></div><span>Photo Gallery <i>↗</i></span>
                </a><a class="mega-card" href="./video-gallery.html">
                    <div class="image-frame"><img
                            src="./video-gallery-cover.webp"
                            alt=""></div><span>Video Gallery <i>↗</i></span>
                </a></div>
        </div>
    </header>
    <div class="menu-veil" hidden></div>`;
  document.querySelector('[data-site-footer]').outerHTML = `<footer class="footer" id="footer">
        <div class="footer-top">
            <div class="footer-identity"><a class="brand" href="./index.html"><img class="brand-logo"
                        src="https://btibuildingproducts.com/wp-content/uploads/2020/07/newBuilding-Product-Logo-Gray-Color.png"
                        alt="bti Building Products"><span class="brand-fallback" hidden>bti Building Products</span></a>
                <p>Sustainable &amp; Eco-friendly Solutions</p>
                <div class="footer-social" aria-label="Social media">
                    <a href="https://www.facebook.com/bti.bp/" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M14 22v-9h3l.5-4H14V7c0-1 .3-2 2-2h2V2.4C17.3 2.1 16.1 2 15 2c-3 0-5 1.8-5 5v2H7v4h3v9z"/></svg></a>
                    <a href="https://www.linkedin.com/showcase/bti-building-products/" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M4 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4M2 9h4v13H2m7-13h4v1.7c.8-1.3 2-2 3.8-2 3.2 0 5.2 1.9 5.2 5.8V22h-4v-7c0-2-.7-2.9-2.2-2.9-1.6 0-2.8 1.1-2.8 3.1V22H9z"/></svg></a>
                    <a href="https://www.instagram.com/btibd/" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/></svg></a>
                    <a href="https://www.youtube.com/channel/UCtn93CyX4QY_PYkBfyBLnmQ" aria-label="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M22 7.2a3 3 0 0 0-2.1-2.1C18 4.6 12 4.6 12 4.6s-6 0-7.9.5A3 3 0 0 0 2 7.2a27 27 0 0 0 0 9.6 3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 27 27 0 0 0 0-9.6M10 15.5v-7l6 3.5z"/></svg></a>
                </div>
            </div>
            <div class="footer-column">
                <h3>Products</h3><a href="./product.html?product=concrete-hollow-block">Concrete Hollow
                    Block</a><a href="./product.html?product=concrete-solid-brick">Concrete Solid Brick</a><a
                    href="./product.html?product=unipavers">Unipavers</a><a
                    href="./product.html?product=pavement-tiles">Pavement Tiles</a><a
                    href="./product.html?product=flick">Flick (Switches &amp; Sockets)</a>
            </div>
            <div class="footer-column">
                <h3>Explore</h3><a href="./about-us.html">About Us</a><a
                    href="./photo-gallery.html">Photo Gallery</a><a
                    href="./video-gallery.html">Video Gallery</a><a
                    href="./blog.html">Blog</a><a href="./index.html#complimentary">Complimentary
                    Services</a><a href="./contact.html">Contact Us</a>
            </div>
            <div class="footer-column footer-contact">
                <h3>Contact</h3>
                <address>
                    <div><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg><span>bti Celebration Point<br>Plot 3 &amp; 5, Road: 113/A<br>Gulshan, Dhaka-1212</span></div>
                    <div><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-4l-5-2-2 2a13 13 0 0 1-6-6l2-2z"/></svg><span><a href="tel:16604">16604</a> or <a href="tel:+8809613191919">+880 9613-191919</a></span></div>
                    <div><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><a href="mailto:info@btibuildingproducts.com">info@btibuildingproducts.com</a></div>
                    <div><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7V3h10v4M7 17H4V8h16v9h-3M7 14h10v7H7zM16 11h1"/></svg><span>FAX: 880 25 8812672</span></div>
                </address>
            </div>
        </div>
        <div class="footer-bottom"><span>© 2026 bti Building Products</span><a
                href="./privacy-policy.html">Privacy Policy</a><a class="footer-back"
                href="#top">Back to top <span>↑</span></a></div>
    </footer>
    <div class="floating-contact">
        <button class="floating-message" type="button" aria-label="Contact options" aria-expanded="false" aria-controls="floating-actions"><span class="message-icon" aria-hidden="true"></span></button>
        <div class="floating-actions" id="floating-actions" hidden>
            <a class="floating-action floating-action--whatsapp" href="https://wa.me/8801313401405" aria-label="WhatsApp"><img src="./whatsapp.jpg" alt="" decoding="async" width="46" height="46"></a>
            <a class="floating-action floating-action--phone" href="tel:16604" aria-label="Call 16604"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-4l-5-2-2 2a13 13 0 0 1-6-6l2-2z"/></svg><span aria-hidden="true">16604</span></a>
            <button class="floating-action floating-action--enquiry" type="button" data-quote aria-haspopup="dialog" aria-controls="quote-dialog" aria-label="Open project enquiry"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M8 9h8m-8 4h5"/></svg></button>
        </div>
    </div>
    <dialog id="quote-dialog" class="dialog" aria-labelledby="quote-title" aria-describedby="quote-description"><button class="dialog-close" data-close
            aria-label="Close dialog">×</button><span class="eyebrow"><span class="dot"></span> PROJECT ENQUIRY</span>
        <h2 id="quote-title">Let's build.</h2>
        <p id="quote-description">Prepare the details below, then open your email app to send the enquiry.</p>
        <form id="quote-form"><label>Name<input name="name" required autocomplete="name"></label><label>Email<input
                    type="email" name="email" required autocomplete="email"></label><label>Phone<input type="tel"
                    name="phone" required autocomplete="tel"></label><label>Interested in<select name="product">
                    <option>General enquiry</option>
                    <option>Concrete Hollow Block</option>
                    <option>Concrete Solid Brick</option>
                    <option>Unipavers</option>
                    <option>Pavement Tiles</option>
                    <option>Flick (Switches &amp; Sockets)</option>
                    <option>Product consultation</option>
                    <option>Quotation support</option>
                </select></label><label>Project details<textarea name="message" rows="3"></textarea></label><button
                class="dark-button" type="submit">Prepare email enquiry ↗</button>
            <p class="form-status" role="status"></p>
        </form>
    </dialog>`;
  const page = document.body.dataset.page;
  const currentSelector = {
    home: '[data-home-link]',
    about: '[data-about-link]',
    privacy: '.footer-bottom [href="./privacy-policy.html"]',
    products: '[data-products-link]',
    product: '[data-products-link]',
    blog: '[data-blog-link]',
    contact: '[data-contact-link]',
    'photo-gallery': '[data-experience-link]',
    'video-gallery': '[data-experience-link]'
  }[page];
  const current = currentSelector && document.querySelector(currentSelector);
  current?.classList.add('current');
  if (page === 'photo-gallery' || page === 'video-gallery') {
    document.querySelector('#experience-menu a[href="./' + page + '.html"]')?.setAttribute('aria-current', 'page');
  } else {
    current?.setAttribute('aria-current', page === 'product' ? 'location' : 'page');
  }

  if (isHome) {
    document.querySelectorAll('.header a[href="./index.html"], .footer a[href="./index.html"]').forEach(link => link.href = '#home');
    document.querySelectorAll('a[href="./index.html#inspiration"], a[href="./index.html#complimentary"]').forEach(link => link.href = link.hash);
  }

  document.querySelector('#mega-products').innerHTML = app.products.map(product =>
    '<a class="mega-card" href="' + app.productURL(product.id) + '"><div class="image-frame"><img src="' + product.image +
    '" alt="" loading="lazy" decoding="async"></div><span>' + product.name + '<i aria-hidden="true">↗</i></span></a>'
  ).join('');

  document.querySelectorAll('.brand-logo').forEach(image => {
    const showFallback = () => { image.hidden = true; image.nextElementSibling.hidden = false; };
    image.addEventListener('error', showFallback);
    if (image.complete && !image.naturalWidth) showFallback();
  });
})();
