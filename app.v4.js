const motion = matchMedia('(prefers-reduced-motion: reduce)');
const counter = document.querySelector('.hero-number');

if (!motion.matches) {
  const started = performance.now();

  function count(timestamp) {
    const progress = Math.min((timestamp - started) / 850, 1);
    const value = Math.round(680 + 320 * (1 - (1 - progress) ** 3));
    counter.textContent = String(value).padStart(4, '0');

    if (progress < 1 && !motion.matches) {
      requestAnimationFrame(count);
    } else {
      counter.textContent = '1000';
    }
  }

  requestAnimationFrame(count);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.replace('waiting', 'entered');
          observer.unobserve(entry.target);
        }
      }
    }, { rootMargin: '0px 0px -24px', threshold: .12 });

    document.querySelectorAll('.reveal').forEach((section) => {
      if (section.getBoundingClientRect().top > innerHeight + 20) {
        section.classList.add('waiting');
        observer.observe(section);
      }
    });
  }
}
