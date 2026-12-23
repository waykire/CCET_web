/**
* Template Name: Regna
* Template URL: https://bootstrapmade.com/regna-bootstrap-onepage-template/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  // If the shared thumbnails fail to load, fall back to each original portrait.
  document.addEventListener('error', (event) => {
    if (event.target.matches?.('.team-member img[srcset]')) {
      event.target.removeAttribute('srcset');
    }
  }, true);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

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

  // Include full titles and journal names when searching the archive.
  const search = document.querySelector('.news-search');
  if (search) {
    const newsItems = document.querySelectorAll('.news li');
    const archive = document.querySelector('#news-archive');
    archive.addEventListener('toggle', () => window.AOS?.refresh());
    const noResults = document.querySelector('.news [role="status"]');
    search.hidden = false;
    search.querySelector('input').addEventListener('input', (event) => {
      const query = event.target.value.trim().toLowerCase();
      let matches = 0;
      newsItems.forEach(item => {
        const text = item.textContent + ' ' + item.querySelector('a').title;
        item.hidden = !text.toLowerCase().includes(query);
        if (!item.hidden) matches++;
      });
      archive.hidden = !archive.querySelector('li:not([hidden])');
      archive.open = !!query && !archive.hidden;
      noResults.hidden = matches > 0;
      window.AOS?.refresh();
    });
  }

  const filters = document.querySelector('.publication-filters');
  const topics = filters.querySelectorAll('button');
  const papers = document.querySelectorAll('.publications li');
  const member = filters.querySelector('select');
  const empty = document.querySelector('.publications [role="status"]');
  const pending = document.querySelector('.publication-pending');

  function filterPapers() {
    const filter = filters.querySelector('[aria-pressed="true"]').dataset.filter;
    papers.forEach(paper => {
      paper.hidden = !paper.matches(filter) ||
        (member && member.value && !paper.dataset.members.split(' ').includes(member.value));
    });
    if (pending) pending.hidden = !pending.querySelector('li:not([hidden])');
    if (empty) empty.hidden = !!document.querySelector('.publications li:not([hidden])');
    window.AOS?.refresh();
  }

  filters.hidden = false;
  topics.forEach(topic => {
    topic.addEventListener('click', () => {
      topics.forEach(button => button.setAttribute('aria-pressed', button === topic));
      filterPapers();
    });
  });
  member?.addEventListener('change', filterPapers);
  if (member) filterPapers();

  const links = Array.from(document.querySelectorAll('.navmenu a[href^="#"]'));
  const sections = links.map(link => document.querySelector(link.hash));
  let current = links.findIndex(link => link.classList.contains('active'));

  function updateScrollState() {
    const y = window.scrollY;
    const active = sections.findIndex(section =>
      section && y + 200 >= section.offsetTop && y + 200 < section.offsetTop + section.offsetHeight
    );
    document.body.classList.toggle('scrolled', y > 100);
    scrollTop.classList.toggle('active', y > 100);
    if (active !== current) {
      links[current]?.classList.remove('active');
      links[active]?.classList.add('active');
      current = active;
    }
  }

  document.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

})();
