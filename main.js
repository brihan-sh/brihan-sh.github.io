// ---------------------------------------------------------------------------
// Scrollspy: highlight the nav link of the section in view and mirror it in
// aria-current so assistive technologies get the same information.
// ---------------------------------------------------------------------------
const nav = document.querySelector('.site-nav');
const navLinks = [...nav.querySelectorAll('a[href^="#"]')];

if (CSS.supports('scroll-target-group: auto')) {
  // Native: the browser decides the current link; we only sync ARIA.
  const syncAriaCurrent = () => {
    const current = nav.querySelector('a:target-current');
    for (const link of navLinks) {
      link.setAttribute('aria-current', link === current ? 'true' : 'false');
    }
  };
  syncAriaCurrent();
  document.addEventListener('scrollend', syncAriaCurrent);
} else {
  // Fallback: a section is current when it crosses the middle of the viewport.
  // The hero is observed too, so scrolling back up clears the highlight.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const link of navLinks) {
          const isActive = link.hash === `#${entry.target.id}`;
          link.classList.toggle('target-current', isActive);
          link.setAttribute('aria-current', String(isActive));
        }
      }
    },
    { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
  );
  document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section));
}
