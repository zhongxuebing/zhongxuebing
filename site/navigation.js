(() => {
  const original = document.querySelector('.editorial-header');
  const about = document.querySelector('#about');
  if (!original || !about) return;
  const floating = original.cloneNode(true);
  floating.classList.add('floating-header');
  floating.hidden = true;
  floating.querySelector('nav').setAttribute('aria-label', '悬浮主导航');
  document.body.append(floating);
  const sections = [...document.querySelectorAll('#about, #works, #contact')];
  let pending = false;
  function update() {
    pending = false;
    const visible = original.getBoundingClientRect().bottom <= 0;
    floating.hidden = !visible;
    original.inert = visible;
    const offset = floating.offsetHeight + 24;
    let active = '';
    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= offset) active = section.id;
    });
    floating.querySelectorAll('nav a').forEach(link => {
      if (link.hash === '#' + active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function queue() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }
  addEventListener('scroll', queue, {passive:true});
  addEventListener('resize', queue);
  addEventListener('pageshow', queue);
  addEventListener('load', queue);
  new ResizeObserver(queue).observe(document.querySelector('#intro'));
  update();
})();
