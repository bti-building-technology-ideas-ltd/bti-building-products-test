(() => {
  const container = document.querySelector('#contact-map');
  const status = container.querySelector('.contact-map-status');
  if (!window.L) {
    status.textContent = 'Map unavailable. Use Get directions for the office location.';
    return;
  }

  function loadMap() {
    const office = [23.7892808, 90.4194987];
    const map = L.map(container, {
      center: office,
      zoom: 16,
      scrollWheelZoom: false,
      keyboard: true
    });
    map.attributionControl.setPrefix(false);
    let hasTile = false;
    const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
    });
    tiles.on('tileload', () => { hasTile = true; status.hidden = true; });
    tiles.on('load', () => {
      if (!hasTile) status.textContent = 'Map unavailable. Use Get directions for the office location.';
    });
    tiles.addTo(map);

    const pin = L.divIcon({
      className: 'contact-map-marker',
      html: '<span></span>',
      iconSize: [24, 30],
      iconAnchor: [12, 30]
    });
    L.marker(office, { icon: pin, title: 'bti Celebration Point', alt: 'bti Celebration Point' })
      .addTo(map)
      .bindTooltip('bti Celebration Point', {
        className: 'contact-map-label', direction: 'top', offset: [0, -30], permanent: true
      })
      .bindPopup('<strong>bti Building Products</strong><br>bti Celebration Point<br>Plot 3 &amp; 5, Road 113/A<br>Gulshan, Dhaka-1212', {
        className: 'contact-map-popup', offset: [0, -25]
      });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      loadMap();
    }, { rootMargin: '180px' });
    observer.observe(container);
  } else {
    loadMap();
  }
})();
