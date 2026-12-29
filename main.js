// OhHey! — small progressive enhancements. The page works without this file.

(() => {
  // ---------- Mobile menu ----------
  const menuBtn = document.querySelector('.squig');
  const menu = document.getElementById('site-menu');

  if (menuBtn && menu) {
    const setMenu = (open) => {
      menuBtn.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('is-open', open);
    };

    menuBtn.addEventListener('click', () => {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) setMenu(false);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.menu-wrap')) setMenu(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  // ---------- FAQ accordion (one open at a time) ----------
  const faq = document.querySelector('[data-faq]');

  if (faq) {
    faq.addEventListener('click', (e) => {
      const btn = e.target.closest('button[aria-expanded]');
      if (!btn) return;

      const item = btn.closest('li');
      const wasOpen = item.classList.contains('is-open');

      faq.querySelectorAll('li.is-open').forEach((li) => {
        li.classList.remove('is-open');
        li.querySelector('button').setAttribute('aria-expanded', 'false');
      });

      if (!wasOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  // ---------- Testimonial carousel ----------
  const carousel = document.querySelector('[data-carousel]');

  if (carousel) {
    const slides = [...carousel.querySelectorAll('[data-slide]')];
    const dotsWrap = carousel.querySelector('[data-dots]');
    let current = 0;

    const dots = slides.map((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot';
      dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
      dot.addEventListener('click', () => show(i));
      dotsWrap.appendChild(dot);
      return dot;
    });

    function show(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach((slide, n) => { slide.hidden = n !== current; });
      dots.forEach((dot, n) => dot.setAttribute('aria-current', String(n === current)));
    }

    carousel.querySelector('[data-prev]').addEventListener('click', () => show(current - 1));
    carousel.querySelector('[data-next]').addEventListener('click', () => show(current + 1));

    show(0);
  }

  // ---------- Placeholder links (until booking + payments are set up) ----------
  document.querySelectorAll('a[data-todo][href="#"]').forEach((a) => {
    a.addEventListener('click', (e) => e.preventDefault());
  });

  // ---------- Calendly: open the intro call in a popup on the page ----------
  // Calendly's script loads quietly after the page settles (or on hover/focus).
  // If it isn't ready, or a visitor Cmd/Ctrl-clicks, the link opens in a new tab as before.
  const calLinks = document.querySelectorAll('a[href^="https://calendly.com/"]');
  if (calLinks.length) {
    let calRequested = false;
    const loadCalendly = () => {
      if (calRequested) return;
      calRequested = true;
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'https://assets.calendly.com/assets/external/widget.css';
      document.head.appendChild(css);
      const js = document.createElement('script');
      js.src = 'https://assets.calendly.com/assets/external/widget.js';
      js.async = true;
      document.head.appendChild(js);
    };
    calLinks.forEach((a) => {
      a.addEventListener('pointerenter', loadCalendly, { once: true });
      a.addEventListener('focus', loadCalendly, { once: true });
      a.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (!window.Calendly || typeof window.Calendly.initPopupWidget !== 'function') return;
        e.preventDefault();
        const menu = document.querySelector('.squig[aria-expanded="true"]');
        if (menu) menu.click();
        window.Calendly.initPopupWidget({ url: a.href });
      });
    });
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1500));
    window.addEventListener('load', () => idle(loadCalendly));
  }

  // ---------- Footer year ----------
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
