document.querySelectorAll("#works .category").forEach(category => {
  const gallery = category.querySelector(".grid");
  const controls = category.querySelector(".gallery-controls");
  if (!controls) return;
  const previous = controls.querySelector("[data-direction='previous']");
  const next = controls.querySelector("[data-direction='next']");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function updateControls() {
    previous.disabled = gallery.scrollLeft <= 1;
    next.disabled = gallery.scrollLeft >= gallery.scrollWidth - gallery.clientWidth - 2;
  }

  controls.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    const direction = button === previous ? -1 : 1;
    const card = gallery.querySelector(".project-card");
    const gap = parseFloat(getComputedStyle(gallery).columnGap);
    gallery.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: reducedMotion.matches ? "instant" : "smooth"
    });
  });

  gallery.addEventListener("scroll", updateControls, {passive: true});
  new ResizeObserver(updateControls).observe(gallery);
  controls.hidden = false;
  updateControls();
});
