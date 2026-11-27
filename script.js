// Ano no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();

// Borda no menu ao rolar
const topo = document.querySelector('.topo');
window.addEventListener('scroll', () => {
  topo.classList.toggle('rolou', window.scrollY > 10);
}, { passive: true });

// Menu mobile
const btn = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu');
btn.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  btn.setAttribute('aria-expanded', aberto);
  btn.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});
menu.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => {
    menu.classList.remove('aberto');
    btn.setAttribute('aria-expanded', false);
  })
);

// Elementos aparecem ao rolar
const alvos = document.querySelectorAll('.secao-cab, .sobre-grid, .projeto, .hab, .cert, .contato-email');
alvos.forEach(el => el.classList.add('aparece'));

if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visivel');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  alvos.forEach(el => obs.observe(el));
} else {
  alvos.forEach(el => el.classList.add('visivel'));
}
