/* ==========================================================================
   GSA June 2026 — Chronological Dispatch Interactive Module (ES6+)
   ========================================================================== */

(() => {
  'use strict';

  const THEME_KEY = 'gsa-june-theme';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const html = document.documentElement;
  html.classList.add('js-ready');

  /* ------------------------------------------------------------------------
     1. Reading Progress Bar, Sticky Header & Back-to-Top
     ------------------------------------------------------------------------ */
  const progressFill = document.getElementById('readingProgressFill');
  const siteHeader = document.getElementById('siteHeader');
  const backToTopBtn = document.getElementById('backToTop');

  let scrollTicking = false;
  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (progressFill) progressFill.style.width = `${pct.toFixed(2)}%`;
    if (siteHeader) siteHeader.classList.toggle('scrolled', scrollTop > 12);
    if (backToTopBtn) backToTopBtn.classList.toggle('visible', scrollTop > 480);
    scrollTicking = false;
  };

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateScrollUI);
      scrollTicking = true;
    }
  }, { passive: true });
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     2. Dark / Light Reading Mode
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('themeToggle');
  const setTheme = (theme) => {
    html.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage unavailable */
    }
    if (themeToggle) {
      const nextLabel = theme === 'dark' ? 'Switch to light reading mode' : 'Switch to dark reading mode';
      themeToggle.setAttribute('aria-label', nextLabel);
      themeToggle.setAttribute('title', nextLabel);
    }
  };

  setTheme(html.dataset.theme === 'dark' ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark');
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Hamburger Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  let lastFocusedBeforeDrawer = null;

  const openDrawer = () => {
    if (!mobileDrawer) return;
    lastFocusedBeforeDrawer = document.activeElement;
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (drawerClose) drawerClose.focus();
  };

  const closeDrawer = () => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (lastFocusedBeforeDrawer && typeof lastFocusedBeforeDrawer.focus === 'function') {
      lastFocusedBeforeDrawer.focus();
    }
  };

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll-Spy for Header Nav, Date Rail & Mobile Drawer
     ------------------------------------------------------------------------ */
  const spyTargets = Array.from(document.querySelectorAll('section[id], article[id], footer[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-links a, .date-pill, .mobile-nav-list a'));

  const setActiveNav = (id) => {
    navLinks.forEach((a) => {
      const href = a.getAttribute('href');
      const isDateMatch = href === `#${id}`;
      const isChronicleGroup = href === '#chronicle' && id.startsWith('june-');
      const active = isDateMatch || isChronicleGroup;
      a.classList.toggle('active', active);
      if (isDateMatch && a.classList.contains('date-pill')) {
        a.scrollIntoView({ behavior: 'auto', inline: 'center', block: 'nearest' });
      }
    });
  };

  if ('IntersectionObserver' in window && spyTargets.length > 0) {
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    }, { rootMargin: '-28% 0px -60% 0px', threshold: 0 });

    spyTargets.forEach((el) => spyObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Progressive Scroll Reveal
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. Animated Statistic Counters & Reach Bars
     ------------------------------------------------------------------------ */
  const counters = document.querySelectorAll('[data-count]');
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    if (Number.isNaN(target)) return;

    if (prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(eased * target)}${suffix}`;
      if (progress < 1) window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  };

  if (counters.length > 0) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      counters.forEach((el) => {
        el.textContent = `${el.dataset.count}${el.dataset.suffix || ''}`;
      });
    } else {
      const counterObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      counters.forEach((el) => counterObserver.observe(el));
    }
  }

  const reachBars = document.querySelectorAll('.reach-fill[data-width]');
  if (reachBars.length > 0) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reachBars.forEach((bar) => {
        bar.style.setProperty('--target-w', bar.dataset.width);
      });
    } else {
      const barObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.setProperty('--target-w', entry.target.dataset.width);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.25 });
      reachBars.forEach((bar) => barObserver.observe(bar));
    }
  }

  /* ------------------------------------------------------------------------
     7. Accessible Image Lightbox (Unique Photos, Keyboard, Swipe)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  const triggers = Array.from(document.querySelectorAll('.lightbox-trigger'));
  const galleryItems = [];
  const seenSrc = new Map();

  triggers.forEach((btn) => {
    const imgEl = btn.querySelector('img');
    const src = btn.dataset.src || (imgEl ? imgEl.getAttribute('src') : '');
    const caption = btn.dataset.caption || (imgEl ? imgEl.getAttribute('alt') : '');
    const alt = imgEl ? imgEl.getAttribute('alt') : caption;
    if (!src) return;
    if (!seenSrc.has(src)) {
      seenSrc.set(src, galleryItems.length);
      galleryItems.push({ src, caption, alt });
    }
    btn.dataset.galleryIndex = String(seenSrc.get(src));
  });

  let currentIndex = 0;
  let lastFocusedBeforeLightbox = null;
  let touchStartX = 0;

  const renderLightbox = (index) => {
    if (!galleryItems.length || !lightboxImg) return;
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt || item.caption;
    if (lightboxCaption) lightboxCaption.textContent = item.caption;
    if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
  };

  const openLightbox = (index) => {
    if (!lightbox || !galleryItems.length) return;
    lastFocusedBeforeLightbox = document.activeElement;
    renderLightbox(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === 'function') {
      lastFocusedBeforeLightbox.focus();
    }
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(parseInt(btn.dataset.galleryIndex || '0', 10));
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightbox(currentIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightbox(currentIndex + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
      const delta = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 48) {
        renderLightbox(delta > 0 ? currentIndex - 1 : currentIndex + 1);
      }
    }, { passive: true });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('open')) closeLightbox();
      if (mobileDrawer && mobileDrawer.classList.contains('open')) closeDrawer();
    } else if (lightbox && lightbox.classList.contains('open')) {
      if (e.key === 'ArrowLeft') renderLightbox(currentIndex - 1);
      if (e.key === 'ArrowRight') renderLightbox(currentIndex + 1);
    }
  });

  /* ------------------------------------------------------------------------
     8. Social Sharing & Toast Feedback
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 2600);
  };

  const canonicalMeta = document.querySelector('link[rel="canonical"]');
  const shareUrl = canonicalMeta && window.location.protocol.startsWith('http') && !window.location.hostname.includes('localhost')
    ? canonicalMeta.href
    : window.location.href;
  const shareTitle = document.title;
  const shareText = 'Read Monisha Kumar\'s June 2026 Google Student Ambassador chronicle — 12 departments, an official circular, the welcome kit, and Battle of Bands with Lyria.';

  document.querySelectorAll('[data-share="linkedin"]').forEach((a) => {
    a.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
  });

  document.querySelectorAll('[data-share="whatsapp"]').forEach((a) => {
    a.href = `https://wa.me/?text=${encodeURIComponent(`${shareTitle} — ${shareUrl}`)}`;
  });

  document.querySelectorAll('[data-share="copy"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(shareUrl);
        } else {
          const temp = document.createElement('input');
          temp.value = shareUrl;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        showToast('Page link copied to clipboard');
      } catch {
        showToast('Could not copy link — copy from address bar');
      }
    });
  });

  document.querySelectorAll('[data-share="native"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (navigator.share) {
        try {
          await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        } catch {
          /* cancelled */
        }
      } else {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(shareUrl);
            showToast('Link copied (share menu not supported here)');
          } else {
            showToast('Copy the URL from your browser address bar');
          }
        } catch {
          showToast('Copy the URL from your browser address bar');
        }
      }
    });
  });
})();
