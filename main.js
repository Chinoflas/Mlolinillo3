/**
 * Molinillo v3 — Oaxaca en Flor
 * main3.js
 */

/* ═══════════════════════════════════════
   1. NAVBAR — scroll & menú móvil
═══════════════════════════════════════ */
const navbar    = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
  navToggle.textContent = isOpen ? '✕' : '☰';
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
    navToggle.textContent = '☰';
  });
});

/* ═══════════════════════════════════════
   2. SCROLL REVEAL con stagger
═══════════════════════════════════════ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.style.getPropertyValue('--delay') || `${i * 0.09}s`;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseFloat(delay) * 1000);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ═══════════════════════════════════════
   3. TABS DEL MENÚ
═══════════════════════════════════════ */
const tabBtns   = document.querySelectorAll('.mtab');
const tabPanels = document.querySelectorAll('.mpanel');

tabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    tabBtns.forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-selected', b === btn);
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${target}`);
    });

    // Re-animar las tarjetas del panel
    const activePanel = document.getElementById(`tab-${target}`);
    if (activePanel) {
      activePanel.querySelectorAll('.reveal').forEach((el, i) => {
        el.classList.remove('visible');
        setTimeout(() => el.classList.add('visible'), i * 80);
      });
    }
  });
});

/* ═══════════════════════════════════════
   4. PARTÍCULAS FLORALES
   Genera pequeñas flores animadas que
   suben desde la base del hero
═══════════════════════════════════════ */
(function initFloralParticles() {
  const hero   = document.getElementById('hero');
  if (!hero) return;

  const emojis   = ['🌸', '🌼', '🌺', '✿', '❋', '❁', '🌻'];
  const INTERVAL  = 2200;

  function spawnPetal() {
    const petal   = document.createElement('div');
    const x       = 5 + Math.random() * 90;       // % horizontal
    const size    = 14 + Math.random() * 18;       // px
    const dur     = 9  + Math.random() * 12;       // segundos
    const delay   = Math.random() * 3;             // segundos
    const emoji   = emojis[Math.floor(Math.random() * emojis.length)];
    const wobble  = (Math.random() - 0.5) * 140;  // px lateral

    Object.assign(petal.style, {
      position:       'absolute',
      bottom:         '-40px',
      left:           `${x}%`,
      fontSize:       `${size}px`,
      opacity:        '0',
      pointerEvents:  'none',
      zIndex:         '1',
      userSelect:     'none',
    });
    petal.textContent = emoji;
    hero.appendChild(petal);

    let startTime = null;

    function animate(ts) {
      if (!startTime) startTime = ts;
      const elapsed  = (ts - startTime) / 1000;
      const progress = elapsed / dur;

      if (progress >= 1) { petal.remove(); return; }

      const totalH = hero.offsetHeight + 60;
      const y      = -(totalH * progress);
      const wx     = Math.sin(progress * Math.PI * 4) * wobble * 0.5;
      const rot    = progress * 360;

      let opacity;
      if      (progress < 0.08) opacity = progress / 0.08 * 0.35;
      else if (progress > 0.80) opacity = (1 - progress) / 0.2 * 0.35;
      else                      opacity = 0.35;

      petal.style.transform = `translateY(${y}px) translateX(${wx}px) rotate(${rot}deg)`;
      petal.style.opacity   = opacity;

      requestAnimationFrame(animate);
    }

    setTimeout(() => requestAnimationFrame(animate), delay * 1000);
  }

  // Lote inicial
  for (let i = 0; i < 4; i++) {
    setTimeout(spawnPetal, i * 500);
  }

  setInterval(spawnPetal, INTERVAL);
})();

/* ═══════════════════════════════════════
   5. FORMULARIO DE CONTACTO
═══════════════════════════════════════ */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre  = contactForm.nombre.value.trim();
    const mensaje = contactForm.mensaje.value.trim();

    if (!nombre || !mensaje) {
      // Vibración visual del formulario
      contactForm.animate(
        [
          { transform: 'translateX(0)' },
          { transform: 'translateX(-8px)' },
          { transform: 'translateX(8px)' },
          { transform: 'translateX(-5px)' },
          { transform: 'translateX(5px)' },
          { transform: 'translateX(0)' },
        ],
        { duration: 400, easing: 'ease-in-out' }
      );
      return;
    }

    const btn = contactForm.querySelector('button[type="submit"]');

    btn.textContent = '✿ ¡Enviado! Gracias';
    btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
    btn.disabled = true;

    console.log('Mensaje enviado:', {
      nombre,
      telefono: contactForm.telefono?.value,
      asunto:   contactForm.asunto?.value,
      mensaje,
    });

    setTimeout(() => {
      contactForm.reset();
      btn.textContent = '✿ Enviar Mensaje';
      btn.style.background = '';
      btn.disabled = false;
    }, 3500);
  });
}

/* ═══════════════════════════════════════
   6. PARALLAX SUAVE EN HERO FLORES
═══════════════════════════════════════ */
const heroFlores = document.querySelectorAll('.flor');

if (heroFlores.length && window.innerWidth > 900) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    heroFlores.forEach((flor, i) => {
      const speed = 0.1 + (i % 4) * 0.05;
      flor.style.transform = `translateY(${scrollY * speed}px) rotate(${scrollY * 0.02}deg)`;
    });
  }, { passive: true });
}

/* ═══════════════════════════════════════
   7. GALERÍA — click para "ampliar"
   (versión ligera sin lightbox externo)
═══════════════════════════════════════ */
document.querySelectorAll('.gf-card').forEach((card) => {
  card.addEventListener('click', () => {
    const emoji = card.querySelector('.gf-emoji')?.textContent || '🌺';
    const label = card.querySelector('.gf-label')?.textContent || '';

    // Overlay simple
    const overlay = document.createElement('div');
    Object.assign(overlay.style, {
      position:       'fixed',
      inset:          '0',
      background:     'rgba(26,10,0,.85)',
      backdropFilter: 'blur(8px)',
      zIndex:         '9000',
      display:        'flex',
      flexDirection:  'column',
      alignItems:     'center',
      justifyContent: 'center',
      gap:            '16px',
      animation:      'fadeIn .3s ease both',
      cursor:         'pointer',
    });
    overlay.innerHTML = `
      <div style="font-size:8rem">${emoji}</div>
      <div style="font-family:'Abril Fatface',serif;font-size:1.8rem;color:#facc15">${label}</div>
      <div style="font-size:.85rem;color:rgba(255,255,255,.5);margin-top:8px">Toca para cerrar</div>
    `;
    overlay.addEventListener('click', () => overlay.remove());
    document.body.appendChild(overlay);
  });
});

// Keyframe fadeIn dinámico
const fadeStyle = document.createElement('style');
fadeStyle.textContent = '@keyframes fadeIn { from { opacity:0 } to { opacity:1 } }';
document.head.appendChild(fadeStyle);
