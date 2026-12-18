// Simple script for the neo-brutalism portfolio
document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Simple form validation
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', event => {
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      if (!name || !email) {
        event.preventDefault();
        alert('Please fill in both name and email.');
      }
    });
  }
});