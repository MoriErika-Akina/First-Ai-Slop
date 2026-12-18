document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('header nav a');
  const header = document.querySelector('header');
  const form = document.querySelector('#contact form');

  function goToSection(event) {
    event.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;

    navLinks.forEach(link => link.classList.remove('active'));
    this.classList.add('active');

    const headerOffset = header ? header.offsetHeight : 0;
    const startY = window.scrollY;
    const targetY = targetElement.getBoundingClientRect().top + startY - headerOffset;
    const duration = 800;
    const startTime = performance.now();

    function animateScroll(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 4);
      
      window.scrollTo(0, startY + (targetY - startY) * ease);
      
      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    }
    requestAnimationFrame(animateScroll);
  }

  navLinks.forEach(link => link.addEventListener('click', goToSection));

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Form submitted! (Connect a backend or Formspree to receive messages.)');
      form.reset();
    });
  }
});
