/* ============================================================================
   MERIDIAN - site script
   Nav elevation on scroll, mobile menu, project filter, contact form UI
   state, and GSAP/ScrollTrigger reveals gated through a single
   gsap.matchMedia() for prefers-reduced-motion (DESIGN.md "Reveal, Don't
   Perform").
   ============================================================================ */

(function () {
  'use strict';

  /* ---------------------------------------------------------------------
     Sticky nav - transparent over the top of the page, crosses to
     surfaceElevated + shadow once scrolled (DESIGN.md components: nav).
     --------------------------------------------------------------------- */
  var header = document.getElementById('site-header');

  function updateHeaderState() {
    if (!header) return;
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  /* ---------------------------------------------------------------------
     Mobile menu - accessible toggle: aria-expanded/aria-hidden, focus
     moves into the panel on open, Escape closes and returns focus.
     --------------------------------------------------------------------- */
  var menuToggle = document.getElementById('menu-toggle');
  var menuClose = document.getElementById('menu-close');
  var mobileMenu = document.getElementById('mobile-menu');

  /* The mobile menu is a fixed, full-viewport overlay (z-index above the
     header) - visually it covers the header, main and footer, but without
     this those elements stay in the tab order: a keyboard user could tab
     straight past the open menu into links hidden underneath it. `inert`
     (supported in all current evergreen browsers) removes them from both
     focus and the accessibility tree while the overlay is open. */
  var inertTargets = Array.prototype.slice.call(
    document.querySelectorAll('body > header, body > main, body > footer')
  );

  function closeMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    inertTargets.forEach(function (el) { el.removeAttribute('inert'); });
  }

  function openMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    inertTargets.forEach(function (el) { el.setAttribute('inert', ''); });
    var firstLink = mobileMenu.querySelector('a');
    if (firstLink) firstLink.focus();
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.contains('is-open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });

    if (menuClose) {
      menuClose.addEventListener('click', function () {
        closeMobileMenu();
        menuToggle.focus();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        closeMobileMenu();
        menuToggle.focus();
      }
    });
  }

  /* ---------------------------------------------------------------------
     Project filter (Projects page) - All / Residential / Commercial tabs.
     Uses the `hidden` attribute so filtered-out cards leave the
     accessibility tree, not just the visual layout.
     --------------------------------------------------------------------- */
  var filterTabs = document.querySelectorAll('[data-filter]');
  var filterCards = document.querySelectorAll('[data-project-type]');

  if (filterTabs.length && filterCards.length) {
    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        filterTabs.forEach(function (t) {
          t.setAttribute('aria-pressed', 'false');
        });
        tab.setAttribute('aria-pressed', 'true');

        var filter = tab.getAttribute('data-filter');
        filterCards.forEach(function (card) {
          var type = card.getAttribute('data-project-type');
          card.hidden = !(filter === 'all' || filter === type);
        });
      });
    });
  }

  /* ---------------------------------------------------------------------
     Contact form - static case-study site, no backend. We prevent the
     real submit and swap in the confirmation state as if the request had
     gone through. In production this handler would POST to a serverless
     function or a form service (e.g. Formspree) instead of only updating
     the UI - no network call is faked here, only the visible state.
     --------------------------------------------------------------------- */
  var form = document.getElementById('consultation-form');
  var formWrap = document.getElementById('consultation-form-wrap');
  var confirmation = document.getElementById('consultation-confirmation');

  if (form && formWrap && confirmation) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      formWrap.hidden = true;
      confirmation.hidden = false;
      confirmation.focus();
    });
  }

  /* ---------------------------------------------------------------------
     Reveal-on-scroll - the hidden state comes from the ".js" CSS rule in
     styles.css (applied synchronously before first paint by the inline
     <head> script, so there is zero flash on load/navigation). This
     function's only job is to reveal each element again: a native
     IntersectionObserver decides when (no external CDN dependency to
     fail, no scroll-position math to get wrong on a freshly opened
     page), GSAP animates it when available, a plain CSS transition
     (".reveal-in") does it otherwise. Any failure here - unsupported
     API, reduced motion, or an unexpected error - removes the ".js"
     class as a last resort, so there is no path left where content can
     stay stuck invisible.
     --------------------------------------------------------------------- */
  function showAllImmediately() {
    document.documentElement.classList.remove('js');
  }

  function initReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      showAllImmediately();
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      showAllImmediately();
      return;
    }

    try {
      var groups = Array.prototype.slice.call(document.querySelectorAll('[data-reveal-group]'));
      var groupItems = [];
      groups.forEach(function (group) {
        var items = Array.prototype.slice.call(group.querySelectorAll('[data-reveal-item]'));
        items.forEach(function (el, i) {
          el.dataset.revealDelay = String(i * 70);
        });
        groupItems = groupItems.concat(items);
      });

      var singles = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
      var all = singles.concat(groupItems);
      if (!all.length) return;

      var hasGsap = typeof gsap !== 'undefined';

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            observer.unobserve(el);

            var delayMs = parseInt(el.dataset.revealDelay, 10) || 0;

            if (hasGsap) {
              /* No clearProps here on purpose: the CSS ".js [data-reveal]"
                 rule stays active for the life of the page, so removing
                 the inline opacity/transform GSAP just set would snap the
                 element straight back to hidden the moment the tween
                 finishes. Leaving the inline end-state in place is the
                 fix - and it's harmless, since it matches the visible
                 CSS default anyway. */
              gsap.fromTo(
                el,
                { opacity: 0, y: 14 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.55,
                  ease: 'power2.out',
                  delay: delayMs / 1000
                }
              );
            } else {
              setTimeout(function () {
                el.classList.add('reveal-in');
              }, delayMs);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
      );

      all.forEach(function (el) {
        observer.observe(el);
      });

      /* Safety net: if some element genuinely never intersects (a stray
         data-reveal on something off-canvas, a future edit that breaks
         the observer), don't leave it hidden forever. */
      setTimeout(function () {
        all.forEach(function (el) {
          if (!el.classList.contains('reveal-in') && !el.style.opacity) {
            el.classList.add('reveal-in');
          }
        });
      }, 6000);
    } catch (err) {
      showAllImmediately();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }
})();
