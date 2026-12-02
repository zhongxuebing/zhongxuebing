/* AnimatedContent reveal, adapted for this buildless page.
   Reference: distance 140, vertical, 1.1s, expo.out, blur 4,
   stagger 0.08, threshold 0.1, once. No external runtime needed. */
(() => {
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return;
  const pending = new Map();
  const running = new Map();
  const narrow = matchMedia('(max-width: 700px)');
  const clear = element => {
    element.style.removeProperty('opacity');
    element.style.removeProperty('translate');
    element.style.removeProperty('filter');
    element.style.removeProperty('will-change');
  };
  const reveal = (element, immediate = false) => {
    if (!pending.has(element)) return;
    const options = pending.get(element);
    pending.delete(element);
    observer.unobserve(element);
    if (immediate || reduce.matches) {
      clear(element);
      return;
    }
    // Individual translate composes with the portrait's pointer-driven rotation.
    const animation = element.animate([
      {opacity: 0, translate: `0 ${options.distance}px`, filter: 'blur(4px)'},
      {opacity: 1, translate: '0px 0', filter: 'blur(0px)'}
    ], {
      duration: 1100,
      delay: options.delay,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      fill: 'both'
    });
    running.set(element, animation);
    animation.onfinish = () => {
      clear(element);
      animation.cancel();
      running.delete(element);
    };
  };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) reveal(entry.target);
      else if (entry.boundingClientRect.bottom < 0) reveal(entry.target, true);
    });
  }, {rootMargin: '0px 0px -10% 0px', threshold: 0});
  function register(element, index = 0) {
    if (!element || pending.has(element)) return;
    const rect = element.getBoundingClientRect();
    // Opening a deep link should leave earlier sections readable.
    if (rect.bottom <= 0) return;
    const distance = narrow.matches ? 40 : 140;
    pending.set(element, {distance, delay: index * 80});
    element.style.opacity = '0';
    element.style.translate = `0 ${distance}px`;
    element.style.filter = 'blur(4px)';
    element.style.willChange = 'translate, opacity, filter';
    observer.observe(element);
  }
  document.querySelectorAll('.editorial-lead, .editorial-portrait, .editorial-ai, .editorial-name, .editorial-description, .editorial-portfolio').forEach((el, i) => register(el, i % 3));
  register(document.querySelector('.profile-about-title'));
  register(document.querySelector('.profile-ticket'));
  document.querySelectorAll('.profile-content > *').forEach((el, i) => register(el, i % 2));
  document.querySelectorAll('.profile-jobs > li').forEach((el, i) => register(el, i));
  document.querySelectorAll('#works .work-head > *').forEach((el, i) => register(el, i));
  document.querySelectorAll('#works .category').forEach(category => {
    register(category.querySelector('h3'));
    category.querySelectorAll('.project-card').forEach((el, i) => register(el, i));
  });
  // Focus and reduced-motion changes must never leave requested content hidden.
  document.addEventListener('focusin', event => {
    pending.forEach((_, element) => {
      if (element.contains(event.target)) reveal(element, true);
    });
    running.forEach((animation, element) => {
      if (element.contains(event.target)) animation.finish();
    });
  });
  reduce.addEventListener('change', () => {
    if (!reduce.matches) return;
    pending.forEach((_, element) => reveal(element, true));
    running.forEach(animation => animation.finish());
  });
})();
