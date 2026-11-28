// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });
}
// Reveal sections as they enter the viewport
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}
// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
// Contact form: compose a mailto draft (no server needed)
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(`Portfolio message: ${data.get('topic')}`);
    const contactMethod = data.get('contact-method') || 'Email';
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nTopic: ${data.get('topic')}\nPreferred contact method: ${contactMethod}\n\n${data.get('message')}`);
    // Portfolio contact email.
    window.location.href = `mailto:cse.org.bd@gmail.com?subject=${subject}&body=${body}`;
  });
}
