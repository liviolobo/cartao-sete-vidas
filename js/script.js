/* === MOBILE NAV === */
const hamburger   = document.getElementById('hamburger');
const mobileNav   = document.getElementById('mobileNav');
const mobileLinks = mobileNav ? mobileNav.querySelectorAll('a') : [];

function toggleMenu(open) {
  hamburger.classList.toggle('open', open);
  mobileNav.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

if (hamburger) {
  hamburger.addEventListener('click', () => toggleMenu(!mobileNav.classList.contains('open')));
}
mobileLinks.forEach(link => link.addEventListener('click', () => toggleMenu(false)));

/* === HEADER SCROLL SHADOW === */
const siteHeader = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  if (!siteHeader) return;
  siteHeader.style.boxShadow = window.scrollY > 50
    ? '0 4px 28px rgba(0,0,0,0.3)'
    : '0 2px 16px rgba(0,0,0,0.18)';
}, { passive: true });

/* === FAQ ACCORDION === */
function toggleFaq(btn) {
  const body   = btn.nextElementSibling;
  const isOpen = body.classList.contains('open');

  document.querySelectorAll('.faq-body').forEach(b => b.classList.remove('open'));
  document.querySelectorAll('.faq-btn').forEach(b => b.classList.remove('active'));

  if (!isOpen) {
    body.classList.add('open');
    btn.classList.add('active');
  }
}

/* === WHATSAPP TRACKING === */
document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
  link.addEventListener('click', function () {
    const label = this.dataset.label || this.textContent.trim().slice(0, 60);
    if (typeof gtag !== 'undefined') {
      gtag('event', 'whatsapp_click', { event_category: 'conversao', event_label: label });
    }
    if (typeof fbq !== 'undefined') {
      fbq('track', 'Contact');
    }
  });
});

/* === SMOOTH SCROLL para links âncora === */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = (siteHeader ? siteHeader.offsetHeight : 0) + 8;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  });
});
