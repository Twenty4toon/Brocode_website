// ========================================
// Brocode — Product Website Scripts
// ========================================

// ===== NAVIGATION =====
const nav = document.querySelector('.nav');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

// Navbar scroll effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// Mobile menu toggle
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = navToggle.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const spans = navToggle.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    });
  });
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== SCROLL REVEAL ANIMATIONS =====
// Only reveal section headers — let the content speak for itself
const revealElements = document.querySelectorAll('.section-header');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ===== FAQ ACCORDION (smooth, content-aware height) =====
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  question.setAttribute('aria-expanded', 'false');

  question.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    // Close all
    faqItems.forEach(i => {
      i.classList.remove('active');
      i.querySelector('.faq-answer').style.maxHeight = '0px';
      i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    // Toggle current
    if (!isActive) {
      item.classList.add('active');
      answer.style.maxHeight = answer.scrollHeight + 'px';
      question.setAttribute('aria-expanded', 'true');
    }
  });
});

// Keep the open answer sized correctly when the viewport changes
window.addEventListener('resize', () => {
  const open = document.querySelector('.faq-item.active .faq-answer');
  if (open) open.style.maxHeight = open.scrollHeight + 'px';
});

// ===== HERO ANIMATION ON LOAD =====
window.addEventListener('load', () => {
  const heroContent = document.querySelector('.hero-content');
  const heroVisual = document.querySelector('.hero-visual');
  
  if (heroContent) {
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(30px)';
    setTimeout(() => {
      heroContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      heroContent.style.opacity = '1';
      heroContent.style.transform = 'translateY(0)';
    }, 300);
  }
  
  if (heroVisual) {
    heroVisual.style.opacity = '0';
    heroVisual.style.transform = 'translateY(30px)';
    setTimeout(() => {
      heroVisual.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      heroVisual.style.opacity = '1';
      heroVisual.style.transform = 'translateY(0)';
    }, 600);
  }
});

// ===== PARALLAX EFFECT ON HERO GLOW =====
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const glows = document.querySelectorAll('.hero-glow');
  glows.forEach(glow => {
    glow.style.transform = `translateY(${scrolled * 0.3}px)`;
  });
});

// ===== TYPING EFFECT FOR CODE BLOCK =====
const codeLines = document.querySelectorAll('.code-line');
codeLines.forEach((line, index) => {
  line.style.transition = `opacity 0.4s ease ${index * 0.15}s, transform 0.4s ease ${index * 0.15}s`;
  line.style.opacity = '1';
  line.style.transform = 'translateX(0)';
});

// ===== ACTIVE NAV LINK HIGHLIGHTING =====
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a:not(.nav-cta)');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinksAll.forEach(link => {
        link.classList.remove('active-link');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active-link');
          link.style.color = 'var(--accent)';
        } else {
          link.style.color = '';
        }
      });
    }
  });
}, {
  threshold: 0.3,
  rootMargin: '-80px 0px -50% 0px'
});

sections.forEach(section => {
  sectionObserver.observe(section);
});

// ===== COUNTER ANIMATION (optional enhancement) =====
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.textContent);
      let current = 0;
      const increment = target / 50;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          entry.target.textContent = target;
          clearInterval(timer);
        } else {
          entry.target.textContent = Math.floor(current);
        }
      }, 30);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// ===== KEYBOARD SHORTCUT HINT =====
document.addEventListener('keydown', (e) => {
  // Press Escape to close mobile menu
  if (e.key === 'Escape') {
    navLinks.classList.remove('open');
    const spans = navToggle.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// ========================================
// INTERACTIVE ANIMATIONS
// ========================================

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ----- 1. HERO TERMINAL TYPING -----
// The hero code window "types" a session: commands appear character by
// character, Brocode's responses snap in, and a cursor blinks at the end.
function initHeroTyping() {
  const body = document.querySelector('.hero-window-body');
  const visual = document.querySelector('.hero-visual');
  if (!body || !visual || reduceMotion) return;

  const rows = Array.from(body.querySelectorAll('.window-row'));
  const plan = rows.map(row => {
    const accent = row.querySelector('.window-accent');
    return { row, accent, full: accent ? accent.textContent : '' };
  });

  // Pre-hide: command lines start empty (height preserved), other rows fade in
  plan.forEach(({ row, accent }) => {
    if (accent) {
      accent.textContent = '';
    } else {
      row.classList.add('row-enter');
    }
  });

  let i = 0;

  function snapRow(row) {
    // Double rAF so the browser paints the initial hidden state first
    requestAnimationFrame(() => requestAnimationFrame(() => row.classList.add('shown')));
  }

  function addCursor() {
    const lastRow = rows[rows.length - 1];
    const span = lastRow.querySelector('span:last-child') || lastRow;
    const cursor = document.createElement('span');
    cursor.className = 'type-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    span.appendChild(cursor);
  }

  function step() {
    if (i >= plan.length) {
      addCursor();
      return;
    }
    const { row, accent, full } = plan[i];
    if (accent) {
      let c = 0;
      const tick = () => {
        c++;
        accent.textContent = full.slice(0, c);
        if (c < full.length) {
          setTimeout(tick, 20 + Math.random() * 35);
        } else {
          i++;
          setTimeout(step, 240);
        }
      };
      tick();
    } else {
      snapRow(row);
      i++;
      setTimeout(step, 320);
    }
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        io.unobserve(entry.target);
        setTimeout(step, 600);
      }
    });
  }, { threshold: 0.3 });

  io.observe(visual);
}

// ----- 2. INTERACTIVE HERO BACKGROUND -----
// An amber spotlight + grid glow follows the cursor; the hero window
// tilts subtly with the pointer. On touch devices the light drifts on
// its own. Pauses when the hero is off-screen.
function initHeroBackground() {
  const hero = document.querySelector('.hero');
  if (!hero || reduceMotion) return;

  const windowEl = document.querySelector('.hero-window');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  let targetX = hero.offsetWidth * 0.7;
  let targetY = hero.offsetHeight * 0.25;
  let curX = targetX;
  let curY = targetY;
  let heroVisible = true;
  let rafId = null;

  function frame(ts) {
    rafId = null;

    // Touch devices: slow autonomous drift
    if (!finePointer) {
      const t = ts / 1000;
      targetX = hero.offsetWidth * (0.5 + 0.32 * Math.sin(t * 0.35));
      targetY = hero.offsetHeight * (0.42 + 0.28 * Math.cos(t * 0.27));
    }

    // Ease toward the target
    curX += (targetX - curX) * 0.07;
    curY += (targetY - curY) * 0.07;

    hero.style.setProperty('--mx', curX.toFixed(1) + 'px');
    hero.style.setProperty('--my', curY.toFixed(1) + 'px');

    // Subtle parallax tilt on the hero window
    if (windowEl && finePointer) {
      const nx = (curX / hero.offsetWidth) * 2 - 1;
      const ny = (curY / hero.offsetHeight) * 2 - 1;
      windowEl.style.transform =
        `perspective(1200px) rotateY(${(nx * 2).toFixed(2)}deg) rotateX(${(-ny * 2).toFixed(2)}deg)`;
    }

    const settled = Math.abs(targetX - curX) < 0.4 && Math.abs(targetY - curY) < 0.4;
    if (heroVisible && (!settled || !finePointer)) {
      rafId = requestAnimationFrame(frame);
    }
  }

  function kick() {
    if (rafId === null && heroVisible) {
      rafId = requestAnimationFrame(frame);
    }
  }

  if (finePointer) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      kick();
    });
  } else {
    kick(); // start the autonomous drift
  }

  // Pause the loop when the hero scrolls out of view
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      heroVisible = entry.isIntersecting;
      if (heroVisible) kick();
    });
  }, { threshold: 0 });

  io.observe(hero);
}

// ----- 3. ARCHITECTURE CONNECTION PACKETS -----
// A glowing dot travels along each dashed connection line while the
// diagram is in view; the dashes drift subtly the whole time.
function initArchPackets() {
  const diagram = document.querySelector('.arch-diagram');
  if (!diagram || reduceMotion) return;

  diagram.querySelectorAll('.arch-line svg').forEach((svg, idx) => {
    const packet = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    packet.setAttribute('r', '2.5');
    packet.setAttribute('cx', '0');
    packet.setAttribute('cy', '10');
    packet.setAttribute('class', 'arch-packet');
    packet.style.animationDelay = (idx * 1.3) + 's';
    svg.appendChild(packet);
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      diagram.classList.toggle('in-view', entry.isIntersecting);
    });
  }, { threshold: 0.2 });

  io.observe(diagram);
}

initHeroTyping();
initHeroBackground();
initArchPackets();

console.log('Brocode website loaded successfully 🚀');
