/* EliteHomes - small interaction layer.
   Bootstrap supplies the collapse, tab, accordion and carousel behaviour;
   this file adds the mega-menu toggle, the active nav link on scroll and the
   carousel dot sync. */
(function () {
  'use strict';

  /* ---------- Desktop mega menu ---------- */
  var toggle = document.getElementById('propertiesToggle');
  var mega = document.getElementById('megaMenu');
  var dropdown = document.getElementById('propertiesDropdown');

  function closeMega() {
    if (!mega) return;
    mega.classList.remove('show');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.classList.remove('eh-nav-active');
    }
  }

  if (toggle && mega) {
    toggle.addEventListener('click', function (event) {
      event.preventDefault();
      var open = mega.classList.toggle('show');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.classList.toggle('eh-nav-active', open);
    });

    document.addEventListener('click', function (event) {
      if (dropdown && !dropdown.contains(event.target)) closeMega();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMega();
    });
  }

  /* ---------- Close the mobile menu when a link is chosen ---------- */
  var mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu && window.bootstrap) {
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        window.bootstrap.Collapse.getOrCreateInstance(mobileMenu).hide();
      });
    });
  }

  /* ---------- Active nav link follows the section in view ---------- */
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.eh-nav .eh-nav-link');

  function setActiveLink() {
    var pos = window.scrollY + 100;
    var current = '';

    sections.forEach(function (section) {
      if (pos >= section.offsetTop && pos < section.offsetTop + section.clientHeight) {
        current = section.id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('eh-nav-active');
      if (link.tagName === 'BUTTON') return;
      var href = link.getAttribute('href');
      if (href && href.charAt(0) === '#' && href.substring(1) === current) {
        link.classList.add('eh-nav-active');
      }
    });
  }

  window.addEventListener('scroll', setActiveLink);
  setActiveLink();

  /* ---------- Carousel dots ---------- */
  var carousel = document.getElementById('testimonialSliderBox');
  if (carousel) {
    var dots = carousel.querySelectorAll('.eh-dot');

    function syncDots(index) {
      dots.forEach(function (dot, i) {
        dot.classList.toggle('eh-dot-active', i === index);
      });
    }

    carousel.addEventListener('slid.bs.carousel', function (event) {
      syncDots(event.to);
    });

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        syncDots(parseInt(dot.getAttribute('data-bs-slide-to'), 10));
      });
    });
  }
})();
