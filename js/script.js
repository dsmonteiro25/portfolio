const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');
const themeToggle = document.getElementById('theme-toggle');

menuToggle.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', navLinks.classList.toggle('active'));
});

// Fecha o menu mobile ao escolher uma seção
navLinks.addEventListener('click', () => {
  navLinks.classList.remove('active');
  menuToggle.setAttribute('aria-expanded', 'false');
});

function applyTheme(light) {
  document.body.classList.toggle('light-mode', light);
  themeToggle.textContent = light ? '🌙' : '☀️';
}
applyTheme(localStorage.getItem('theme') === 'light');

themeToggle.addEventListener('click', () => {
  const light = !document.body.classList.contains('light-mode');
  applyTheme(light);
  localStorage.setItem('theme', light ? 'light' : 'dark');
});

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Barra de progresso da rolagem
const bar = document.body.appendChild(document.createElement('div'));
bar.id = 'progress';
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max ? scrollY / max : 0})`;
}, { passive: true });

// Brilho que segue o mouse nos projetos
document.querySelectorAll('.project').forEach(card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - r.left}px`);
    card.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
});

if (!calm) {
  // Elementos surgem ao rolar
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll('.section-title, .about-content, .project, .contact-links')
    .forEach(el => { el.classList.add('reveal'); io.observe(el); });

  // Subtítulo digitado
  const el = document.querySelector('.hero-subtitle');
  const frases = [el.textContent.trim(), 'APIs em tempo real', 'Testes automatizados'];
  el.setAttribute('aria-label', frases[0]);
  el.innerHTML = '<span id="typed" aria-hidden="true"></span>';
  let f = 0, n = 0, step = 1;
  (function type() {
    n += step;
    el.firstChild.textContent = frases[f].slice(0, n);
    let wait = step > 0 ? 65 : 30;
    if (n === frases[f].length) { step = -1; wait = 1800; }
    else if (n === 0) { step = 1; f = (f + 1) % frases.length; }
    setTimeout(type, wait);
  })();
}
