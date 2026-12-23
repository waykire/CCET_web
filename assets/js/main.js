/**
* Template Name: Regna
* Template URL: https://bootstrapmade.com/regna-bootstrap-onepage-template/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  toggleScrolled();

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
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  toggleScrollTop();
  document.addEventListener('scroll', toggleScrollTop);

  // Include full titles and journal names when searching the archive.
  const search = document.querySelector('.news-search');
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

  const filters = document.querySelector('.publication-filters');
  const topics = filters.querySelectorAll('button');
  const papers = document.querySelectorAll('.publications li');
  filters.hidden = false;
  topics.forEach(topic => {
    topic.addEventListener('click', () => {
      topics.forEach(button => button.setAttribute('aria-pressed', button === topic));
      papers.forEach(paper => paper.hidden = !paper.matches(topic.dataset.filter));
      window.AOS?.refresh();
    });
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  navmenuScrollspy();
  document.addEventListener('scroll', navmenuScrollspy);

})();
