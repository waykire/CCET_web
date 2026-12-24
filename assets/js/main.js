/**
* Template Name: Regna
* Template URL: https://bootstrapmade.com/regna-bootstrap-onepage-template/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  // Keep older bookmarks working after section renames.
  const oldSections = { '#hero': '#home', '#services': '#news', '#team': '#people' };
  if (document.body.classList.contains('index-page') && oldSections[location.hash]) {
    location.replace(oldSections[location.hash]);
  }

  // If the shared thumbnails fail to load, fall back to each original portrait.
  document.addEventListener('error', (event) => {
    if (event.target.matches?.('.team-member img[srcset]')) {
      event.target.removeAttribute('srcset');
    }
  }, true);

  /**
   * Mobile nav toggle
   */
  const nav = document.getElementById('navmenu');
  const mobileNavToggleBtn = nav.querySelector('.mobile-nav-toggle');

  function toggleMobileNav() {
    document.body.classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }

  mobileNavToggleBtn.addEventListener('click', toggleMobileNav);
  nav.addEventListener('click', (event) => {
    if (document.body.classList.contains('mobile-nav-active') && event.target.closest('a')) {
      toggleMobileNav();
    }
  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Scroll top button
   */
  const scrollTop = document.querySelector('.scroll-top');
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  const wechat = document.querySelector('.is-wechat');
  const card = document.querySelector('#wechat-card');
  if (card?.showModal) {
    wechat.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (!card.querySelector('img')) {
        const image = new Image(1074, 1431);
        image.alt = 'Scan with WeChat to follow 气候与能源 (Climate and Energy)';
        image.src = wechat.href;
        card.append(image);
      }
      card.showModal();
    });
  }

  const filters = document.querySelector('.publication-filters');
  let selected = filters.querySelector('[aria-pressed="true"]');
  const papers = document.querySelectorAll('.publications li');
  const empty = document.querySelector('.publications [role="status"]');
  const pending = document.querySelector('.publication-pending');

  filters.hidden = false;
  filters.addEventListener('click', (event) => {
    const topic = event.target.closest('button[data-filter]');
    if (!topic || topic === selected) return;

    selected.setAttribute('aria-pressed', 'false');
    topic.setAttribute('aria-pressed', 'true');
    selected = topic;
    const filter = topic.dataset.filter;
    papers.forEach(paper => paper.toggleAttribute('hidden', !paper.matches(filter)));
    if (pending) pending.hidden = !pending.querySelector('li:not([hidden])');
    if (empty) empty.hidden = Boolean(document.querySelector('.publications li:not([hidden])'));
  });

  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const sections = links.map(link => document.querySelector(link.hash));
  let current = links.findIndex(link => link.classList.contains('active'));
  let scrolled = false;
  let bounds = [];

  // Keep the existing AOS transitions, revealing each static element once.
  const reveals = Array.from(document.querySelectorAll('[data-aos]'), element => {
    element.classList.add('aos-init');
    return { element };
  });

  function measureLayout() {
    bounds = sections.map(section => {
      const top = section.offsetTop;
      return { top, bottom: top + section.offsetHeight };
    });

    // Measure before transforms, including nested fade-up elements.
    const offset = 120 - window.innerHeight;
    for (const item of reveals) {
      item.start = offset;
      for (let node = item.element; node; node = node.offsetParent) {
        item.start += node.offsetTop;
      }
    }
    reveals.sort((a, b) => b.start - a.start);
    updateScrollState();
  }

  function updateScrollState() {
    const y = window.scrollY;
    if (scrolled !== (y > 100)) {
      scrolled = y > 100;
      document.body.classList.toggle('scrolled', scrolled);
      scrollTop.classList.toggle('active', scrolled);
    }
    while (reveals.length && y >= reveals[reveals.length - 1].start) {
      reveals.pop().element.classList.add('aos-animate');
    }
    if (!bounds.length) return;
    const position = y + 200;
    const active = bounds.findIndex(({ top, bottom }) => position >= top && position < bottom);
    if (active !== current) {
      links[current]?.classList.remove('active');
      links[active]?.classList.add('active');
      current = active;
    }
  }

  document.addEventListener('scroll', updateScrollState, { passive: true });
  if (sections.length) {
    window.addEventListener('resize', measureLayout);
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(measureLayout);
      sections.forEach(section => observer.observe(section));
    } else {
      filters.addEventListener('click', measureLayout);
      window.addEventListener('load', measureLayout);
    }
    measureLayout();
  } else {
    updateScrollState();
  }

})();
