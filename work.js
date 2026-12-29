// OhHey! work page: masonry grid + lightbox.
//
// To add a piece: drop images in assets/ and add one line below.
//   thumb: image shown in the grid   full: image shown when clicked (can be long/tall)
//   w, h:  the thumb's pixel size (keeps the grid from jumping while images load)
//   cat:   website | app | branding | marketing | icons
//   client: pieces with the same client are kept from touching in the grid
// Order here is the order on the page. Keep the same client from sitting next to itself.

const WORK = [
  { client: 'waterloo', title: 'Waterloo Counseling Center', tag: 'Website', cat: 'website', thumb: 'assets/portfolio/waterloo-website-thumb.jpg', full: 'assets/portfolio/waterloo-website.jpg', w: 900, h: 1664 },
  { client: 'hop', title: 'hOp Group Chat', tag: 'App', cat: 'app', thumb: 'assets/work/hop-group-chat.jpg', full: 'assets/work/hop-group-chat.jpg', w: 1024, h: 768 },
  { client: 'rpc', title: 'RPC of Austin', tag: 'Branding', cat: 'branding', thumb: 'assets/work/rpc.jpg', full: 'assets/work/rpc.jpg', w: 1200, h: 900 },
  { client: 'ironrite', title: 'Iron Rite Tattoo', tag: 'Website', cat: 'website', thumb: 'assets/portfolio/iron-rite-website-thumb.jpg', full: 'assets/portfolio/iron-rite-website.jpg', w: 900, h: 1513 },
  { client: 'ecommission', title: 'eCommission', tag: 'Marketing', cat: 'marketing', thumb: 'assets/portfolio/ecommission-boardroom-thumb.jpg', full: 'assets/portfolio/ecommission-boardroom.jpg', w: 900, h: 1554 },
  { client: 'towneclub', title: 'Towne Club Windermere', tag: 'Website', cat: 'website', thumb: 'assets/portfolio/towne-club-website-thumb.jpg', full: 'assets/portfolio/towne-club-website.jpg', w: 900, h: 1074 },
  { client: 'mattcearley', title: 'Matt Cearley & the Rowdy Few', tag: 'Website', cat: 'website', thumb: 'assets/portfolio/matt-cearley-website-thumb.jpg', full: 'assets/portfolio/matt-cearley-website.jpg', w: 900, h: 675 },
  { client: 'rideshare', title: 'Rideshare Driver App', tag: 'App', cat: 'app', thumb: 'assets/portfolio/rideshare-ui-kit-thumb.jpg', full: 'assets/portfolio/rideshare-ui-kit.jpg', w: 900, h: 675 },
  { client: 'rackspace', title: 'Rackspace Control Panel', tag: 'Website', cat: 'website', thumb: 'assets/portfolio/rackspace-control-panel-thumb.jpg', full: 'assets/portfolio/rackspace-control-panel.jpg', w: 900, h: 675 },
  { client: 'blackcat', title: 'Black Cat Tattoo Studio', tag: 'Website', cat: 'website', thumb: 'assets/portfolio/black-cat-website-thumb.jpg', full: 'assets/portfolio/black-cat-website.jpg', w: 900, h: 675 },
  { client: 'rackspace', title: 'Rackspace Mobile', tag: 'App', cat: 'app', thumb: 'assets/portfolio/rackspace-mobile-support-thumb.jpg', full: 'assets/portfolio/rackspace-mobile-support.jpg', w: 900, h: 675 },
  { client: 'fosterangels', title: 'Foster Angels', tag: 'Website', cat: 'website', thumb: 'assets/portfolio/foster-angels-website-thumb.jpg', full: 'assets/portfolio/foster-angels-website.jpg', w: 900, h: 3910 },
  { client: 'ecommission', title: 'eCommission', tag: 'Marketing', cat: 'marketing', thumb: 'assets/portfolio/ecommission-facebook-live-thumb.jpg', full: 'assets/portfolio/ecommission-facebook-live.jpg', w: 900, h: 506 },
  { client: 'rackspace', title: 'Rackspace Login', tag: 'Website', cat: 'website', thumb: 'assets/portfolio/rackspace-login-thumb.jpg', full: 'assets/portfolio/rackspace-login.jpg', w: 691, h: 467 },
  { client: 'ecommission', title: 'eCommission', tag: 'Marketing', cat: 'marketing', thumb: 'assets/portfolio/ecommission-web-banners-thumb.jpg', full: 'assets/portfolio/ecommission-web-banners.jpg', w: 850, h: 990 },
  { client: 'rackspace', title: 'Rackspace Fabric', tag: 'Design system', cat: 'icons', thumb: 'assets/portfolio/rackspace-fabric-thumb.jpg', full: 'assets/portfolio/rackspace-fabric.jpg', w: 900, h: 675 },
  { client: 'wstlnd', title: 'WSTLND Guitars', tag: 'Website', cat: 'website', thumb: 'assets/portfolio/wstlnd-website-thumb.jpg', full: 'assets/portfolio/wstlnd-website.jpg', w: 900, h: 986 },
  { client: 'rackspace', title: 'Rackspace Design System', tag: 'Design system', cat: 'icons', thumb: 'assets/portfolio/rackspace-design-system-thumb.jpg', full: 'assets/portfolio/rackspace-design-system.jpg', w: 900, h: 675 },
  { client: 'fooddelivery', title: 'Food Delivery Icons', tag: 'Iconography', cat: 'icons', thumb: 'assets/portfolio/food-delivery-icons-thumb.jpg', full: 'assets/portfolio/food-delivery-icons.jpg', w: 800, h: 600 },
  { client: 'lasseter', title: 'Kristin Yeung Lasseter, MD', tag: 'Branding', cat: 'branding', thumb: 'assets/portfolio/kristin-lasseter-branding-thumb.jpg', full: 'assets/portfolio/kristin-lasseter-branding.jpg', w: 800, h: 600 },
  { client: 'waterloo', title: 'Waterloo Counseling Center', tag: 'Branding', cat: 'branding', thumb: 'assets/portfolio/waterloo-logo-thumb.jpg', full: 'assets/portfolio/waterloo-logo.jpg', w: 900, h: 506 },
  { client: 'rackspace', title: 'Rackspace Docs Articles', tag: 'Website', cat: 'website', thumb: 'assets/portfolio/rackspace-docs-articles-thumb.jpg', full: 'assets/portfolio/rackspace-docs-articles.jpg', w: 900, h: 1275 },
  { client: 'ecommission', title: 'eCommission Advance Status', tag: 'Website', cat: 'website', thumb: 'assets/portfolio/ecommission-advance-status-thumb.jpg', full: 'assets/portfolio/ecommission-advance-status.jpg', w: 900, h: 675 },
  { client: 'rackspace', title: 'Rackspace Docs Search', tag: 'App', cat: 'app', thumb: 'assets/portfolio/rackspace-docs-search-thumb.jpg', full: 'assets/portfolio/rackspace-docs-search.jpg', w: 900, h: 384 },
  { client: 'dsgns', title: 'DSGNS', tag: 'Marketing', cat: 'marketing', thumb: 'assets/work/dsgns.jpg', full: 'assets/work/dsgns.jpg', w: 1024, h: 768 },
  { client: 'rackspace', title: 'Rackspace Icons', tag: 'Iconography', cat: 'icons', thumb: 'assets/portfolio/rackspace-icons-thumb.jpg', full: 'assets/portfolio/rackspace-icons.jpg', w: 900, h: 675 },
  { client: 'workflow', title: 'Workflow Icons', tag: 'Iconography', cat: 'icons', thumb: 'assets/portfolio/workflow-icons-thumb.jpg', full: 'assets/portfolio/workflow-icons.jpg', w: 900, h: 675 },
  { client: 'rackspace', title: 'Rackspace Docs', tag: 'Website', cat: 'website', thumb: 'assets/portfolio/rackspace-docs-thumb.jpg', full: 'assets/portfolio/rackspace-docs.jpg', w: 900, h: 675 },
  { client: 'mindzai', title: 'Mindzai Creative', tag: 'Marketing', cat: 'marketing', thumb: 'assets/portfolio/mindzai-web-banners-thumb.jpg', full: 'assets/portfolio/mindzai-web-banners.jpg', w: 839, h: 1145 },
  { client: 'rideshare', title: 'Rideshare Driver App', tag: 'App', cat: 'app', thumb: 'assets/portfolio/rideshare-app-thumb.jpg', full: 'assets/portfolio/rideshare-app.jpg', w: 900, h: 506 },
  { client: 'rackspace', title: 'Rackspace Servers', tag: 'App', cat: 'app', thumb: 'assets/work/rackspace.jpg', full: 'assets/work/rackspace.jpg', w: 1024, h: 768 },
  { client: 'ecommission', title: 'eCommission', tag: 'Marketing', cat: 'marketing', thumb: 'assets/portfolio/ecommission-email-blog-thumb.jpg', full: 'assets/portfolio/ecommission-email-blog.jpg', w: 900, h: 1383 },
  { client: 'fosterangels', title: 'Foster Angels', tag: 'Marketing', cat: 'marketing', thumb: 'assets/portfolio/foster-angels-instagram-thumb.jpg', full: 'assets/portfolio/foster-angels-instagram.jpg', w: 900, h: 900 },
];

(() => {
  const grid = document.querySelector('[data-masonry]');
  const filters = document.querySelector('[data-filters]');
  const box = document.querySelector('[data-lightbox]');
  if (!grid || !box) return;

  const imgEl = box.querySelector('[data-lb-img]');
  const titleEl = box.querySelector('[data-lb-title]');
  const tagEl = box.querySelector('[data-lb-tag]');
  const countEl = box.querySelector('[data-lb-count]');
  const scroller = box.querySelector('[data-lb-scroll]');

  let current = 'all';
  let visible = WORK;
  let cols = 0;
  let open = -1;
  let lastFocus = null;

  // Build every card once; layout just moves them between columns.
  const cards = WORK.map((item, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'piece lift';
    btn.dataset.index = i;
    btn.innerHTML = `
      <img src="${item.thumb}" alt="${item.title}, ${item.tag}" width="${item.w}" height="${item.h}" loading="lazy">
      <span class="piece-meta"><span class="display">${item.title}</span><span>${item.tag}</span></span>`;
    btn.addEventListener('click', () => show(visible.indexOf(item)));
    return btn;
  });

  const colCount = () => (window.innerWidth <= 640 ? 1 : window.innerWidth <= 1080 ? 2 : 3);

  function layout(force) {
    const n = colCount();
    if (n === cols && !force) return;
    cols = n;
    grid.innerHTML = '';
    const columns = Array.from({ length: n }, () => {
      const c = document.createElement('div');
      c.className = 'masonry-col';
      grid.appendChild(c);
      return { el: c, h: 0, items: [] };
    });
    // Place each piece in the shortest column that keeps it away from
    // pieces of the same client (above it, or side by side in the next column).
    visible.forEach((item) => {
      const size = item.h / item.w + 0.12; // estimate, used only to test side-by-side overlap
      const order = [...columns.keys()].sort((a, b) => columns[a].h - columns[b].h);
      const stacked = (ci) => {
        const above = columns[ci].items[columns[ci].items.length - 1];
        return above && above.client === item.client;
      };
      const sideBySide = (ci) => {
        const top = columns[ci].h, bottom = top + size;
        return columns.some((c, j) => Math.abs(j - ci) === 1 &&
          c.items.some((o) => o.client === item.client && o.top < bottom && o.bottom > top));
      };
      // Best: no match above or beside. Next best: at least none directly above.
      const ci = order.find((i) => !stacked(i) && !sideBySide(i)) ?? order.find((i) => !stacked(i)) ?? order[0];
      const col = columns[ci];
      const top = col.h;
      col.el.appendChild(cards[WORK.indexOf(item)]);
      // Measure the real height (images carry width/height, so this is exact before they load).
      col.h = col.el.offsetHeight / (col.el.offsetWidth || 1);
      col.items.push({ client: item.client, top, bottom: col.h });
    });
  }

  // Filters
  if (filters) {
    filters.addEventListener('click', (e) => {
      const chip = e.target.closest('button[data-filter]');
      if (!chip) return;
      current = chip.dataset.filter;
      filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === chip)));
      visible = current === 'all' ? WORK : WORK.filter((w) => w.cat === current);
      layout(true);
    });
  }

  // Lightbox
  function show(i) {
    if (i < 0) return;
    open = (i + visible.length) % visible.length;
    const item = visible[open];
    imgEl.src = item.full;
    imgEl.alt = `${item.title}, ${item.tag}`;
    titleEl.textContent = item.title;
    tagEl.textContent = item.tag;
    countEl.textContent = `${open + 1} / ${visible.length}`;
    scroller.scrollTop = 0;
    if (box.hidden) {
      lastFocus = document.activeElement;
      box.hidden = false;
      document.body.classList.add('lb-open');
      box.querySelector('[data-lb-close]').focus();
    }
  }

  function close() {
    box.hidden = true;
    document.body.classList.remove('lb-open');
    imgEl.removeAttribute('src');
    open = -1;
    if (lastFocus) lastFocus.focus();
  }

  box.querySelector('[data-lb-close]').addEventListener('click', close);
  box.querySelector('[data-lb-prev]').addEventListener('click', () => show(open - 1));
  box.querySelector('[data-lb-next]').addEventListener('click', () => show(open + 1));
  box.addEventListener('click', (e) => { if (e.target === scroller) close(); });

  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(open - 1);
    if (e.key === 'ArrowRight') show(open + 1);
  });

  // Swipe on touch screens
  let x0 = null;
  box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 60) show(open + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  layout(true);
  window.addEventListener('resize', () => layout(false));
})();

// Back home pill: visible after the intro scrolls away, hidden once the closer shows up.
(() => {
  const wrap = document.querySelector('[data-homepill]');
  const intro = document.querySelector('.work-intro');
  const closer = document.getElementById('call');
  if (!wrap || !intro || !closer || !('IntersectionObserver' in window)) return;
  const link = wrap.querySelector('a');
  let introVisible = true, closerVisible = false;
  const update = () => {
    const show = !introVisible && !closerVisible;
    wrap.classList.toggle('is-visible', show);
    link.tabIndex = show ? 0 : -1;
    if (show) link.removeAttribute('aria-hidden'); else link.setAttribute('aria-hidden', 'true');
  };
  new IntersectionObserver(([e]) => { introVisible = e.isIntersecting; update(); }).observe(intro);
  new IntersectionObserver(([e]) => { closerVisible = e.isIntersecting; update(); }).observe(closer);
  update();
})();
