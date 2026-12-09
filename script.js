// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll progress bar + nav background
const progressBar = document.getElementById('progressBar');
const nav = document.getElementById('nav');
function onScroll(){
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  progressBar.style.width = scrolled + '%';
  nav.classList.toggle('scrolled', h.scrollTop > 10);
}
document.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
}));

// Active nav link on scroll (scrollspy)
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');
const spy = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.toggle('active', link.dataset.section === entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
sections.forEach(s => spy.observe(s));

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// Frase de la portada: rota frases completas con un fundido suave
// (nunca se ve una palabra a medio escribir).
const phrases = ['datos en decisiones.', 'números en negocio.', 'hojas de cálculo en modelos.', 'reporting en automatización.'];
const typedEl = document.getElementById('typed');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let phraseIndex = 0;

if (!reduceMotion) {
  setInterval(() => {
    typedEl.classList.add('is-out');
    setTimeout(() => {
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typedEl.textContent = phrases[phraseIndex];
      typedEl.classList.remove('is-out');
    }, 450);
  }, 3200);
}
