const motion = matchMedia('(prefers-reduced-motion: reduce)');

if (!motion.matches) {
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
