// Neo‑Brutalist portfolio – navbar slide animation
document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('header nav a');

  function goToSection(event) {
    event.preventDefault();
    const targetId = this.getAttribute('href'); // e.g. "#about"
    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;

    // optional: update active link
    navLinks.forEach(link => link.classList.remove('active'));
    this.classList.add('active');

    // scroll with a simple slide animation
    const startY = window.pageYOffset;
    const targetY = targetElement.getBoundingClientRect().top + startY;
    const duration = 800; // ms
    const startTime = performance.now();

    function animateScroll(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out quartic
      const ease = 1 - Math.pow(1 - progress, 4);
      window.scrollTo(0, startY + (targetY - startY) * progress);
      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    }
    requestAnimationFrame(animateScroll);
  }

  navLinks.forEach(link => link.addEventListener('click', goToSection));
});