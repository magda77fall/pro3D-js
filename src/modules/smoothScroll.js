const smoothScroll = () => {
  const scrollLinks = document.querySelectorAll(
    'menu ul > li > a, main > a[href="#service-block"]',
  );
  const duration = 700;
  let animationFrameId;

  scrollLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.getElementById(link.hash.slice(1));

      if (!target) {
        return;
      }

      event.preventDefault();

      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }

      const startY = window.pageYOffset;
      const endY = target.getBoundingClientRect().top + startY;
      const startTime = window.performance.now();
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReducedMotion) {
        window.scrollTo(0, endY);
        return;
      }

      const animate = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easedProgress =
          progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        window.scrollTo(0, startY + (endY - startY) * easedProgress);

        if (progress < 1) {
          animationFrameId = window.requestAnimationFrame(animate);
        } else {
          animationFrameId = undefined;
        }
      };

      animationFrameId = window.requestAnimationFrame(animate);
    });
  });
};

export default smoothScroll;
