function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = answer.classList.contains('open');
  document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
  document.querySelectorAll('.faq-q').forEach(q => q.classList.remove('active'));
  if (!isOpen) {
    answer.classList.add('open');
    btn.classList.add('active');
  }
}

const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 60
    ? '0 4px 24px rgba(0,0,0,0.25)'
    : '0 2px 12px rgba(0,0,0,0.15)';
});

document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
  link.addEventListener('click', function () {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'whatsapp_click', { event_category: 'conversao', event_label: this.textContent.trim() });
    }
    if (typeof fbq !== 'undefined') {
      fbq('track', 'Contact');
    }
  });
});
