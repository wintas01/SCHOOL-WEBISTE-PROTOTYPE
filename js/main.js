/* Crestfield front-end prototype. Zero JS dependencies, editable, no tracking. */
(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const updateEventCountdowns = () => {
    $$('[data-event-countdown]').forEach(timer => {
      const target = Date.parse(timer.dataset.eventCountdown);
      if (!Number.isFinite(target)) return;
      const remaining = target - Date.now();
      if (remaining <= 0) {
        timer.hidden = true;
        const ended = timer.parentElement.querySelector('.event-countdown-ended');
        if (ended) ended.hidden = false;
        return;
      }
      const seconds = Math.floor(remaining / 1000);
      const values = {
        days: Math.floor(seconds / 86400),
        hours: Math.floor(seconds % 86400 / 3600),
        minutes: Math.floor(seconds % 3600 / 60),
        seconds: seconds % 60
      };
      Object.entries(values).forEach(([unit, value]) => {
        const output = timer.querySelector(`[data-countdown-${unit}]`);
        if (output) output.textContent = String(value).padStart(2, '0');
      });
    });
  };
  if ($('[data-event-countdown]')) {
    updateEventCountdowns();
    window.setInterval(updateEventCountdowns, 1000);
  }


  const contactForm = $('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', event => {
      event.preventDefault();
      const status = $('#contact-form-status');
      if (status) status.textContent = 'This preview cannot deliver messages yet. Please call the university using the number above.';
    });
  }

  // Sticky header, mobile navigation, and the navigation dropdowns.
  const header = $('.site-header');
  const menu = $('.main-nav');
  const mobileButton = $('.mobile-menu-toggle');
  const portal = $('.portal-menu');
  const portalTrigger = $('.portal-trigger');
  const media = $('.media-menu');
  const mediaTrigger = $('.media-trigger');
  const setPortal = isOpen => {
    if (!portal || !portalTrigger) return;
    portal.classList.toggle('open', isOpen);
    portalTrigger.setAttribute('aria-expanded', String(isOpen));
  };
  const setMedia = isOpen => {
    if (!media || !mediaTrigger) return;
    media.classList.toggle('open', isOpen);
    mediaTrigger.setAttribute('aria-expanded', String(isOpen));
  };
  const setMobileMenu = isOpen => {
    if (!mobileButton || !menu) return;
    menu.classList.toggle('mobile-open', isOpen);
    mobileButton.setAttribute('aria-expanded', String(isOpen));
    mobileButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    if (!isOpen) {
      setPortal(false);
      setMedia(false);
    }
  };
  if (mobileButton) mobileButton.addEventListener('click', () => setMobileMenu(!menu.classList.contains('mobile-open')));
  if (portalTrigger) portalTrigger.addEventListener('click', e => {
    e.stopPropagation();
    // Desktop: hover may already have opened it before the click fires.
    // A click must keep the portal open instead of immediately closing it.
    setPortal(window.innerWidth > 1020 ? true : !portal.classList.contains('open'));
  });
  if (portal) {
    portal.addEventListener('mouseenter', () => { if (window.innerWidth > 1020) setPortal(true); });
    portal.addEventListener('mouseleave', () => { if (window.innerWidth > 1020) setPortal(false); });
  }
  if (mediaTrigger) mediaTrigger.addEventListener('click', e => {
    e.stopPropagation();
    setMedia(window.innerWidth > 1020 ? true : !media.classList.contains('open'));
  });
  if (media) {
    media.addEventListener('mouseenter', () => { if (window.innerWidth > 1020) setMedia(true); });
    media.addEventListener('mouseleave', () => { if (window.innerWidth > 1020) setMedia(false); });
  }
  document.addEventListener('click', event => {
    if (portal && !portal.contains(event.target)) setPortal(false);
    if (media && !media.contains(event.target)) setMedia(false);
    if (menu && mobileButton && !menu.contains(event.target) && !mobileButton.contains(event.target)) setMobileMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') { setPortal(false); setMedia(false); setMobileMenu(false); }
  });
  if (menu) $$('a', menu).forEach(link => link.addEventListener('click', () => setMobileMenu(false)));
  window.addEventListener('resize', () => { if (window.innerWidth > 1020) setMobileMenu(false); }, {passive: true});
  let backToTop = $('.back-to-top');
  if (!backToTop) {
    backToTop = document.createElement('a');
    backToTop.className = 'back-to-top';
    backToTop.href = '#top';
    backToTop.setAttribute('aria-label', 'Back to top');
    backToTop.innerHTML = '<span aria-hidden="true">↑</span>';
    document.body.append(backToTop);
  }
  backToTop.addEventListener('click', event => {
    event.preventDefault();
    window.scrollTo({top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth'});
  });
  const refreshHeader = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 38);
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 350);
  };
  refreshHeader();
  window.addEventListener('scroll', refreshHeader, {passive: true});

  // Reveal effects are inspired by the reference site's section motion. Respect reduced-motion settings.
  const revealing = $$('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const revealObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    }, {threshold: .11, rootMargin: '0px 0px -15px 0px'});
    revealing.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index % 4, 3) * 80}ms`;
      revealObserver.observe(item);
    });
  } else revealing.forEach(item => item.classList.add('in-view'));

  // Past events are removed from the homepage once their day is over (data-event-end).
  const hidePastEvents = () => {
    const now = Date.now();
    $$('[data-event-end]').forEach(el => {
      const end = Date.parse(el.dataset.eventEnd);
      if (!Number.isNaN(end) && end < now) el.remove();
    });
  };
  hidePastEvents();

  // Statistics band: count each number up from zero the first time it scrolls into view.
  const counters = $$('[data-count]');
  const formatCount = n => Math.round(n).toLocaleString('en-US');
  const runCounter = el => {
    const target = Number(el.dataset.count) || 0;
    const duration = 2200, start = performance.now();
    const tick = now => {
      const t = Math.min((now - start) / duration, 1);
      el.textContent = formatCount(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const counterObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    }, {threshold: .6});
    counters.forEach(el => counterObserver.observe(el));
  } else counters.forEach(el => { el.textContent = formatCount(Number(el.dataset.count) || 0); });

  // Latest news: cards rise into place row by row, left to right within each row.
  const flowing = $$('.flow-in');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const flowObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        flowObserver.unobserve(entry.target);
      });
    }, {threshold: .15, rootMargin: '0px 0px -40px 0px'});
    flowing.forEach(el => {
      const siblings = [...el.parentElement.children].filter(c => c.classList.contains('flow-in'));
      const cols = getComputedStyle(el.parentElement).gridTemplateColumns.split(' ').length || 1;
      el.style.transitionDelay = `${(siblings.indexOf(el) % cols) * 140}ms`;
      flowObserver.observe(el);
    });
  } else flowing.forEach(el => el.classList.add('in-view'));

  // The supplied MP4 opens the hero carousel and remains part of its four slides.
  const hero = $('#hero-carousel');
  const introVideo = $('#intro-video');
  if (hero && introVideo) {
    const slides = $$('[data-hero-slide]', hero);
    const slideCount = slides.length;
    const prevButton = $('#hero-prev');
    const nextButton = $('#hero-next');
    const progressSegments = $$('.hero-progress-segment', hero);
    let current = 1;
    let interval = null;
    const clearRotation = () => { if (interval) window.clearInterval(interval); interval = null; };
    function showSlide(next) {
      const chosen = ((next - 1 + slideCount) % slideCount) + 1;
      current = chosen;
      for (const slide of slides) {
        const active = Number(slide.dataset.heroSlide) === chosen;
        slide.classList.toggle('active', active);
        if (slide.classList.contains('hero-feature')) {
          slide.setAttribute('aria-hidden', String(!active));
          // Prevent hidden slides' links from receiving keyboard focus.
          $$('a', slide).forEach(a => { a.tabIndex = active ? 0 : -1; });
        }
      }
      progressSegments.forEach(segment => {
        const segmentSlide = Number(segment.dataset.carouselSlide);
        segment.classList.toggle('is-complete', segmentSlide < current);
        segment.classList.toggle('is-active', segmentSlide === current);
        if (segmentSlide === current) segment.setAttribute('aria-current', 'true');
        else segment.removeAttribute('aria-current');
      });
      if (current === 1) {
        clearRotation();
        introVideo.pause();
        try { introVideo.currentTime = 0; } catch (_) { /* metadata may not have loaded */ }
        introVideo.play().catch(() => {
          showSlide(2);
          startRotation();
        });
      } else introVideo.pause();
    }
    function startRotation() {
      clearRotation();
      interval = window.setInterval(() => { if (!document.hidden) showSlide(current + 1); }, 10000);
    }
    function selectSlide(next) {
      showSlide(next);
      if (current !== 1) startRotation();
    }
    introVideo.addEventListener('ended', () => { if (current === 1) { showSlide(2); startRotation(); } });
    introVideo.addEventListener('error', () => { if (current === 1) { showSlide(2); startRotation(); } });
    if (prevButton) prevButton.addEventListener('click', () => selectSlide(current === 1 ? slideCount : current - 1));
    if (nextButton) nextButton.addEventListener('click', () => selectSlide(current === slideCount ? 1 : current + 1));
    progressSegments.forEach(segment => {
      segment.addEventListener('click', () => selectSlide(Number(segment.dataset.carouselSlide)));
    });
    hero.addEventListener('keydown', event => {
      if (event.target.closest('a, button, input')) return;
      if (event.key === 'ArrowLeft') selectSlide(current === 1 ? slideCount : current - 1);
      if (event.key === 'ArrowRight') selectSlide(current === slideCount ? 1 : current + 1);
    });
    let touchX = null;
    hero.addEventListener('touchstart', e => { if (e.touches.length === 1) touchX = e.touches[0].clientX; }, {passive: true});
    hero.addEventListener('touchend', e => {
      if (touchX === null || !e.changedTouches.length) return;
      const delta = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(delta) > 65) selectSlide(current + (delta < 0 ? 1 : -1));
    }, {passive: true});
    introVideo.load();
    showSlide(1);
  }

  // Instant responsive faculty filtering. No backend data or visitor details are transmitted.
  const facultySearch = $('#faculty-search');
  const faculties = $$('.faculty-card');
  faculties.forEach(card => {
    const facultyName = $('h3', card)?.textContent.replace(/^Faculty of\s+/i, '').trim();
    const summary = $('.faculty-summary', card);
    if (!summary || !facultyName) return;

    const facultySlug = facultyName.toLocaleLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const facultyLink = document.createElement('a');
    facultyLink.className = 'faculty-card faculty-accordion faculty-overview-link';
    facultyLink.dataset.faculty = card.dataset.faculty || '';
    facultyLink.href = `faculty-profile.html?role=faculty&faculty=${encodeURIComponent(facultySlug)}`;
    facultyLink.setAttribute('aria-label', `View ${facultyName} Dean and department heads`);
    const cardContent = summary.cloneNode(true);
    cardContent.querySelector('.faculty-link').replaceChildren(document.createTextNode('View faculty'), Object.assign(document.createElement('span'), {className: 'faculty-expand', textContent: '→', ariaHidden: 'true'}));
    facultyLink.append(cardContent);
    card.replaceWith(facultyLink);
  });
  if (facultySearch) facultySearch.addEventListener('input', () => {
    const query = facultySearch.value.trim().toLocaleLowerCase();
    let count = 0;
    faculties.forEach(card => {
      const matches = `${card.dataset.faculty} ${card.textContent}`.toLocaleLowerCase().includes(query);
      card.hidden = !matches;
      if (matches) count++;
    });
    const tally = $('#faculty-count');
    const empty = $('#no-faculties');
    if (tally) tally.textContent = String(count).padStart(2, '0');
    if (empty) empty.hidden = count !== 0;
  });

  // Keep the homepage section navigation visibly in context as the visitor scrolls.
  const sectionNavLinks = $$('a.nav-link[href^="#"]');
  const sections = sectionNavLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const id = `#${visible.target.id}`;
      sectionNavLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
    }, {rootMargin: '-18% 0px -60% 0px', threshold: [0, .1, .2, .5]});
    sections.forEach(s => sectionObserver.observe(s));
  }
  const year = $('#copyright-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
