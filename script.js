/* ── Nav: add shadow on scroll ──────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.boxShadow = window.scrollY > 10
    ? '0 1px 12px rgba(0,0,0,0.08)'
    : 'none';
}, { passive: true });

/* ── GSAP scroll reveals ────────────────────────────── */
gsap.registerPlugin(ScrollTrigger);

/* Set initial states — JS owns this, not CSS */
gsap.set('.fade-up', { y: 24, opacity: 0 });

ScrollTrigger.batch('.fade-up', {
  start:   'top 88%',
  once:    true,
  onEnter: (batch) => gsap.to(batch, {
    y: 0, opacity: 1,
    duration: 0.7, ease: 'power2.out',
    stagger: 0.1,
  }),
});

/* Hero entrance */
gsap.set('.hero-eyebrow, .hero-name, .hero-bio, .hero-links, .hero-meta', {
  y: 20, opacity: 0,
});
gsap.timeline({ delay: 0.1 })
  .to('.hero-eyebrow', { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' })
  .to('.hero-name',    { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }, '-=0.4')
  .to('.hero-bio',     { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.45')
  .to('.hero-links',   { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.35')
  .to('.hero-meta',    { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.4');
