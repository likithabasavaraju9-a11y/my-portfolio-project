/* ============================================
   LIKITHA — CloudNeoStar Portfolio
   JavaScript: Particles, Animations, Interactions
   ============================================ */

// ─── Particle System ───
(function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], animId;

  const COLORS = ['rgba(0,212,255,', 'rgba(124,58,237,', 'rgba(245,158,11,', 'rgba(16,185,129,'];
  const PARTICLE_COUNT = 90;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function Particle() {
    this.reset();
  }

  Particle.prototype.reset = function () {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.size = Math.random() * 2.5 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.alpha = Math.random() * 0.6 + 0.1;
    this.alphaSpeed = (Math.random() * 0.005 + 0.002) * (Math.random() > 0.5 ? 1 : -1);
    this.maxAlpha = this.alpha;
    this.minAlpha = 0.05;
  };

  Particle.prototype.update = function () {
    this.x += this.speedX;
    this.y += this.speedY;
    this.alpha += this.alphaSpeed;
    if (this.alpha >= this.maxAlpha || this.alpha <= this.minAlpha) this.alphaSpeed *= -1;
    if (this.x < -10) this.x = W + 10;
    if (this.x > W + 10) this.x = -10;
    if (this.y < -10) this.y = H + 10;
    if (this.y > H + 10) this.y = -10;
  };

  Particle.prototype.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color + this.alpha + ')';
    ctx.fill();
  };

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.12;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    animId = requestAnimationFrame(animate);
  }

  function init() {
    resize();
    particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());
    if (animId) cancelAnimationFrame(animId);
    animate();
  }

  window.addEventListener('resize', () => { resize(); });
  init();
})();


// ─── Navbar: scroll shrink & active link ───
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    // Active link highlighting
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) current = section.id;
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  });

  // Hamburger menu
  const hamburger = document.getElementById('hamburger');
  const navList = document.querySelector('.nav-links');

  hamburger.addEventListener('click', () => {
    navList.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = navList.classList.contains('open') ? 'rotate(45deg) translateY(7px)' : '';
    spans[1].style.opacity = navList.classList.contains('open') ? '0' : '1';
    spans[2].style.transform = navList.classList.contains('open') ? 'rotate(-45deg) translateY(-7px)' : '';
  });

  // Close menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
    });
  });
})();


// ─── Counter Animation ───
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  let started = false;

  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 1800;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(ease * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }

    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        counters.forEach(c => animateCounter(c));
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) observer.observe(heroStats);
})();


// ─── Progress Bar Animation ───
(function initProgressBar() {
  const fill = document.querySelector('.progress-fill');
  if (!fill) return;

  const targetWidth = fill.dataset.width;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => { fill.style.width = targetWidth; }, 300);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(fill);
})();


// ─── Timeline Reveal on Scroll ───
(function initTimeline() {
  const items = document.querySelectorAll('.timeline-item');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  items.forEach(item => observer.observe(item));
})();


// ─── Section Fade-In ───
(function initSectionFade() {
  const sections = document.querySelectorAll('#about, #project, #next, #contact');
  sections.forEach(sec => {
    sec.style.opacity = '0';
    sec.style.transform = 'translateY(30px)';
    sec.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(sec => observer.observe(sec));
})();


// ─── Card stagger animation for about & next ───
(function initCardStagger() {
  const cardGroups = [
    document.querySelectorAll('.about-card'),
    document.querySelectorAll('.next-card'),
  ];

  cardGroups.forEach(cards => {
    cards.forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = `opacity 0.6s ease ${i * 0.15}s, transform 0.6s ease ${i * 0.15}s`;
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          cards.forEach(card => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    if (cards.length > 0) observer.observe(cards[0].closest('section') || cards[0]);
  });
})();


// ─── Tilt effect on project card ───
(function initTilt() {
  const card = document.querySelector('.project-card');
  if (!card) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    card.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    card.style.transition = 'transform 0.5s ease';
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'none';
  });
})();


// ─── Mouse parallax on hero ───
(function initParallax() {
  const visual = document.querySelector('.hero-visual');
  if (!visual) return;

  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    visual.style.transform = `translate(${x}px, ${y}px)`;
    visual.style.transition = 'transform 0.1s ease';
  });
})();


// ─── Typing effect on hero badge ───
(function initTyping() {
  const texts = ['Cloud Computing', 'AWS Services', 'DNS & Networking', 'S3 · CloudFront · EC2'];
  const sub = document.querySelector('.hero-sub');
  if (!sub) return;

  const base = '30 Days · ';
  let txtIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = texts[txtIdx];
    if (!deleting) {
      sub.textContent = base + current.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      sub.textContent = base + current.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        txtIdx = (txtIdx + 1) % texts.length;
      }
    }
    setTimeout(type, deleting ? 60 : 100);
  }

  setTimeout(type, 1500);
})();


// ─── Contact Form ───
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.submit-btn');
    const originalHTML = btn.innerHTML;

    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
      form.reset();
      showToast('✅ Message sent successfully!');

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.disabled = false;
      }, 2000);
    }, 1500);
  });
})();


// ─── Toast Notification ───
function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}


// ─── Smooth anchor scroll override ───
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 70;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
})();


// ─── Orbit icons counter-rotate to stay upright ───
(function initOrbitCounterRotate() {
  const rings = [
    { ring: document.querySelector('.ring1'), duration: 8000, reverse: false },
    { ring: document.querySelector('.ring2'), duration: 14000, reverse: true },
    { ring: document.querySelector('.ring3'), duration: 20000, reverse: false },
  ];

  let start = null;

  function frame(ts) {
    if (!start) start = ts;
    const elapsed = ts - start;

    rings.forEach(({ ring, duration, reverse }) => {
      if (!ring) return;
      const angle = (elapsed / duration) * 360 * (reverse ? -1 : 1);
      const icon = ring.querySelector('.orbit-icon');
      if (icon) icon.style.transform = `translateX(-50%) rotate(${-angle}deg)`;
    });

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();


// ─── Glitch flicker on name ───
(function initGlitch() {
  const name = document.querySelector('.name-glow');
  if (!name) return;

  setInterval(() => {
    if (Math.random() > 0.92) {
      name.style.textShadow = '2px 0 #ff0040, -2px 0 #00d4ff, 0 0 30px rgba(0, 212, 255, 0.8)';
      setTimeout(() => {
        name.style.textShadow = '0 0 30px rgba(0, 212, 255, 0.8)';
      }, 80);
    }
  }, 2000);
})();


// ─── Arch diagram nodes pulse on hover ───
(function initArchHover() {
  const nodes = document.querySelectorAll('.arch-node');
  nodes.forEach(node => {
    node.addEventListener('mouseenter', () => {
      node.style.transform = 'scale(1.12)';
      node.style.transition = 'transform 0.3s ease';
    });
    node.addEventListener('mouseleave', () => {
      node.style.transform = 'scale(1)';
    });
  });
})();


// ─── Scroll-to-top on logo click ───
document.querySelector('.nav-logo')?.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ─── Stars in background (extra sparkle) ───
(function addStars() {
  const count = 60;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    const size = Math.random() * 2 + 1;
    star.style.cssText = `
      position: fixed;
      width: ${size}px;
      height: ${size}px;
      background: white;
      border-radius: 50%;
      top: ${Math.random() * 100}vh;
      left: ${Math.random() * 100}vw;
      opacity: ${Math.random() * 0.5 + 0.1};
      animation: float ${Math.random() * 4 + 3}s ease-in-out ${Math.random() * 3}s infinite alternate;
      pointer-events: none;
      z-index: 0;
    `;
    document.body.appendChild(star);
  }
})();
