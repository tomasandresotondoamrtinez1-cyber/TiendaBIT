// Temporizador de oferta especial
const countdown = document.getElementById('countdown');
if (countdown) {
  // 24 horas desde ahora
  const end = new Date(Date.now() + 24 * 60 * 60 * 1000);
  function updateCountdown() {
    const now = new Date();
    const diff = end - now;
    if (diff <= 0) {
      countdown.textContent = '¡Oferta finalizada!';
      return;
    }
    const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    countdown.textContent = `${h}:${m}:${s}`;
    requestAnimationFrame(updateCountdown);
  }
  updateCountdown();
}

// Animación de partículas (estrellas/luces)
const canvas = document.getElementById('particles-bg');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let w = window.innerWidth, h = window.innerHeight;
  canvas.width = w;
  canvas.height = h;
  window.addEventListener('resize', () => {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
  });
  const particles = Array.from({length: 80}, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5) * 0.5,
    dy: (Math.random() - 0.5) * 0.5,
    color: [
      'rgba(255,215,0,0.8)', // dorado
      'rgba(255,23,68,0.7)', // rojo
      'rgba(255,255,255,0.5)'
    ][Math.floor(Math.random()*3)]
  }));
  function drawParticles() {
    ctx.clearRect(0,0,w,h);
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 2 * Math.PI);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 12;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > w) p.dx *= -1;
      if (p.y < 0 || p.y > h) p.dy *= -1;
    }
    requestAnimationFrame(drawParticles);
  }
  drawParticles();
}

// Efecto hover neón en botones
const neonBtns = document.querySelectorAll('.neon-btn');
neonBtns.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.boxShadow = '0 0 32px 8px #FFD700, 0 0 64px 16px #ff1744';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.boxShadow = '0 0 12px 2px #FFD700, 0 0 32px 4px #ff1744';
  });
});

// Prevent form submit (demo)
document.querySelector('form')?.addEventListener('submit', e => {
  e.preventDefault();
  alert('¡Gracias por suscribirte!');
});
