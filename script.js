const root = document.documentElement;
const canvas = document.querySelector('.network-canvas');
const ctx = canvas?.getContext('2d');
const glow = document.querySelector('.cursor-glow');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = [...document.querySelectorAll('main section[id]')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.getElementById('year').textContent = new Date().getFullYear();

window.addEventListener('pointermove', (event) => {
  if (glow && window.innerWidth > 700 && !reducedMotion) {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }
});

menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuToggle.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
});

navLinks.forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuToggle?.classList.remove('is-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
}, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const sectionObserver = new IntersectionObserver((entries) => {
  const active = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!active) return;
  navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${active.target.id}`));
}, { threshold: [0.25, 0.5], rootMargin: '-20% 0px -55% 0px' });
sections.forEach((section) => sectionObserver.observe(section));

const projectData = {
  jattkart: { index: '01', title: 'Jattkart POS', description: 'A commercial, offline-first desktop POS system for retail and warehouse teams. The product keeps billing, inventory, rack management, and order handling available even when connectivity is unreliable, then synchronizes safely when a connection returns.', stack: 'React · Node.js · Express · MongoDB · Electron', focus: 'Offline continuity, role-based access, commercial delivery' },
  learnhub: { index: '02', title: 'LearnHub', description: 'A peer-to-peer learning platform built to make great resources easier to discover, rate, save, and discuss. The platform includes a focused gamification layer and moderation tools to support a useful collaborative community.', stack: 'React · TypeScript · Tailwind · Supabase · Vite', focus: 'Community features, real-time feedback, secure content platform' },
  sixthsense: { index: '03', title: 'SixthSense', description: 'An assistive mobile navigation concept for visually impaired users. It pairs real-time image recognition and GPS guidance with voice feedback and an immediate emergency SOS flow that can share the user’s location.', stack: 'React Native · Firebase · Google Maps API · ML', focus: 'Accessible navigation, real-time assistance, safety-critical UX' },
};
const dialog = document.getElementById('project-dialog');
const fillDialog = (project) => {
  const data = projectData[project];
  if (!data || !dialog) return;
  document.getElementById('dialog-index').textContent = data.index;
  document.getElementById('dialog-title').textContent = data.title;
  document.getElementById('dialog-description').textContent = data.description;
  document.getElementById('dialog-stack').textContent = data.stack;
  document.getElementById('dialog-focus').textContent = data.focus;
  dialog.showModal();
};
document.querySelectorAll('.project-open').forEach((button) => button.addEventListener('click', () => fillDialog(button.dataset.project)));
document.querySelector('.dialog-close')?.addEventListener('click', () => dialog?.close());
dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

const toast = document.getElementById('toast');
let toastTimer;
const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
};
document.getElementById('contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!name || !email || !message) return;
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Hi Harsh,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`);
  document.getElementById('form-note').textContent = 'Opening your email client now.';
  showToast('Message channel prepared — opening email client.');
  window.location.href = `mailto:harshpawar458@gmail.com?subject=${subject}&body=${body}`;
  event.currentTarget.reset();
});

if (canvas && ctx && !reducedMotion) {
  let particles = [];
  let width = 0;
  let height = 0;
  const colors = ['101,220,213', '217,255,244', '67,99,126'];
  const resize = () => {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * scale;
    canvas.height = height * scale;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const count = Math.min(62, Math.round(width / 22));
    particles = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * width, y: Math.random() * height,
      vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
      radius: index % 5 === 0 ? 1.25 : .7, color: colors[index % colors.length],
    }));
  };
  const render = () => {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((particle, i) => {
      particle.x += particle.vx; particle.y += particle.vy;
      if (particle.x < 0 || particle.x > width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > height) particle.vy *= -1;
      ctx.beginPath(); ctx.fillStyle = `rgba(${particle.color},.42)`; ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2); ctx.fill();
      for (let j = i + 1; j < particles.length; j++) {
        const other = particles[j]; const dx = particle.x - other.x; const dy = particle.y - other.y; const distance = Math.hypot(dx, dy);
        if (distance < 112) { ctx.beginPath(); ctx.strokeStyle = `rgba(101,220,213,${.08 * (1 - distance / 112)})`; ctx.lineWidth = .5; ctx.moveTo(particle.x, particle.y); ctx.lineTo(other.x, other.y); ctx.stroke(); }
      }
    });
    requestAnimationFrame(render);
  };
  resize(); render(); window.addEventListener('resize', resize);
}
