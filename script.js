document.addEventListener('DOMContentLoaded', () => {
  createStarfield();
  createFloatingRakhis();
  initCursorEffects();
  initCardTilt();
  initFireworks();
  initGhosts();
  initLetterEffect();
  initRippleEffect();
});

function createStarfield() {
  const starsContainer = document.querySelector('.stars');
  const starCount = 150;

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--duration', (2 + Math.random() * 3) + 's');
    star.style.setProperty('--delay', Math.random() * 5 + 's');
    star.style.width = (1 + Math.random() * 2) + 'px';
    star.style.height = star.style.width;
    starsContainer.appendChild(star);
  }
}

function createFloatingRakhis() {
  const container = document.getElementById('rakhis');
  const rakhiEmojis = ['🧵', '🎀', '✨', '💫', '🌟', '💖'];
  const rakhiCount = 20;

  for (let i = 0; i < rakhiCount; i++) {
    const rakhi = document.createElement('div');
    rakhi.className = 'rakhi';
    rakhi.innerText = rakhiEmojis[Math.floor(Math.random() * rakhiEmojis.length)];
    rakhi.style.left = Math.random() * 100 + '%';
    rakhi.style.top = Math.random() * 100 + '%';
    rakhi.style.setProperty('--duration', (6 + Math.random() * 8) + 's');
    rakhi.style.setProperty('--delay', Math.random() * 5 + 's');
    rakhi.style.fontSize = (16 + Math.random() * 16) + 'px';
    container.appendChild(rakhi);
  }
}

function initCursorEffects() {
  const cursorGlow = document.querySelector('.cursor-glow');
  const cursorTrail = document.querySelector('.cursor-trail');
  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorGlow.style.left = mouseX + 'px';
    cursorGlow.style.top = mouseY + 'px';
    cursorTrail.style.opacity = '1';
  });

  function animateTrail() {
    trailX += (mouseX - trailX) * 0.15;
    trailY += (mouseY - trailY) * 0.15;
    cursorTrail.style.left = trailX + 'px';
    cursorTrail.style.top = trailY + 'px';
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  document.addEventListener('mouseleave', () => {
    cursorTrail.style.opacity = '0';
  });
}

function initCardTilt() {
  const card = document.getElementById('card');

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  });
}

function firework(x, y) {
  const emojis = ['❤️', '💜', '💛', '💙', '💚', '🧡', '🤍', '🩷', '✨', '💫', '🌟', '🎆'];
  const particleCount = 40;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    const angle = Math.random() * 2 * Math.PI;
    const speed = 2 + Math.random() * 6;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed;
    const gravity = 0.15;

    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.fontSize = (16 + Math.random() * 12) + 'px';
    document.body.appendChild(particle);

    let posX = x;
    let posY = y;
    let velX = vx;
    let velY = vy;
    let opacity = 1;
    let scale = 1;
    let life = 0;

    const interval = setInterval(() => {
      velY += gravity;
      posX += velX;
      posY += velY;
      life++;
      opacity -= 0.015;
      scale -= 0.01;

      particle.style.left = posX + 'px';
      particle.style.top = posY + 'px';
      particle.style.opacity = Math.max(0, opacity);
      particle.style.transform = `scale(${Math.max(0.1, scale)})`;

      if (opacity <= 0 || life > 60) {
        clearInterval(interval);
        particle.remove();
      }
    }, 16);
  }
}

function initFireworks() {
  document.addEventListener('click', (e) => {
    firework(e.clientX, e.clientY);
  });

  document.addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    firework(touch.clientX, touch.clientY);
  });
}

function createGhost() {
  const ghost = document.createElement('div');
  ghost.className = 'ghost';
  ghost.innerText = '👻';
  ghost.style.left = Math.random() * 100 + 'vw';
  ghost.style.animationDuration = (6 + Math.random() * 6) + 's';
  ghost.style.fontSize = (18 + Math.random() * 14) + 'px';
  ghost.style.opacity = 0.4 + Math.random() * 0.6;
  document.body.appendChild(ghost);
  setTimeout(() => ghost.remove(), 12000);
}

function initGhosts() {
  setInterval(createGhost, 400);
}

function typeWriter(element, text, speed = 30) {
  return new Promise((resolve) => {
    element.innerHTML = '';
    let i = 0;

    function type() {
      if (i < text.length) {
        element.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        resolve();
      }
    }
    type();
  });
}

function showConfetti(x, y) {
  const colors = ['#ff00ff', '#00ffff', '#ffff00', '#ff6600', '#00ff00', '#ff0066'];
  const confettiCount = 50;

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = x + 'px';
    confetti.style.top = y + 'px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.width = (6 + Math.random() * 8) + 'px';
    confetti.style.height = (6 + Math.random() * 8) + 'px';
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    confetti.style.setProperty('--duration', (2 + Math.random() * 3) + 's');
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 5000);
  }
}

function initLetterEffect() {
  const openBtn = document.getElementById('openLetter');
  const letterEl = document.getElementById('letter');
  const card = document.getElementById('card');

  const letterText = `To my not-by-blood but forever-by-heart sister, Vishruthi,

This Raksha Bandhan feels extra special—not just because of the thread, but because of the bond behind it. We may not share the same parents, but what we share is something even deeper: memories, trust, and that unspoken connection only true siblings understand.

After so long—two whole years—we finally met again. And honestly? It felt like no time had passed at all. You were still the same kind, warm, slightly crazy Vishruthi… offering me snacks like no big deal, like we had seen each other just yesterday. That moment said everything. That's who you are—soft-hearted, selfless, and always making others feel at home.

You've become the sister I never asked for but always needed. Someone who doesn't just tie a rakhi but ties herself to my life with laughter, kindness, and memories I'll never forget.

Even if we don't meet often, even if life takes us in different directions, please know this: I'll always be here for you. To support you, protect you, laugh with you, and sometimes, maybe even steal your snacks in return 😄

So here's to us—siblings not by blood, but by soul, so that I kept your name as pretty soul (RUHi) 💫

Happy Raksha Bandhan, Vishruthi.

With love (and a tiny bit of fun fullness),
Your forever brother-from-another-mother,
JVP`;

  openBtn.addEventListener('click', async () => {
    if (letterEl.classList.contains('show')) return;

    letterEl.classList.add('show');
    openBtn.style.display = 'none';

    const rect = card.getBoundingClientRect();
    showConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);

    await typeWriter(letterEl, letterText, 25);
  });
}

function initRippleEffect() {
  const btn = document.getElementById('openLetter');

  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: rgba(255, 255, 255, 0.4);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.6s ease-out;
      pointer-events: none;
    `;

    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
}

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes ripple {
    to {
      transform: scale(2.5);
      opacity: 0;
    }
  }
`;
document.head.appendChild(rippleStyle);
