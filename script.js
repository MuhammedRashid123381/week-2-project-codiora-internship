/* ------------------------------------------
   1. THEME TOGGLE (Dark/Light Mode)
------------------------------------------ */
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Load saved theme or set default
function initTheme() {
  const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
  setTheme(savedTheme);
}

function setTheme(theme) {
  if (theme === 'dark') {
    document.body.classList.add('theme-dark');
    themeToggle.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
    themeToggle.classList.add('switched');
  } else {
    document.body.classList.remove('theme-dark');
    themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
    themeToggle.classList.remove('switched');
  }
  localStorage.setItem('portfolio-theme', theme);
}

themeToggle.addEventListener('click', () => {
  const currentTheme = document.body.classList.contains('theme-dark') ? 'dark' : 'light';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(newTheme);
});

// Initialize theme on page load
initTheme();

/* ------------------------------------------
   2. NAVBAR: scroll state + active links
------------------------------------------ */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

function updateNavbar() {
  /* Add .scrolled class once user scrolls past 60px */
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  /* Highlight the active section link */
  const sections = document.querySelectorAll('section[id]');
  let currentId  = '';

  sections.forEach(section => {
    const sectionTop    = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentId = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentId}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar(); // run once on load

/* ------------------------------------------
   3. HAMBURGER MENU
------------------------------------------ */
const hamburger  = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinksEl.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  /* Prevent body scroll when menu open */
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

/* Close menu when a nav link is clicked */
navLinksEl.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ------------------------------------------
   4. SCROLL REVEAL  (IntersectionObserver)
------------------------------------------ */
const revealEls = document.querySelectorAll('[data-reveal]');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el    = entry.target;
      const delay = parseInt(el.dataset.delay || '0', 10);

      setTimeout(() => {
        el.classList.add('revealed');
      }, delay);

      revealObserver.unobserve(el);
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));

/* ------------------------------------------
   5. SKILL BAR ANIMATION
------------------------------------------ */
const skillCards = document.querySelectorAll('.skill-card');

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const fill  = entry.target.querySelector('.skill-fill');
      const width = fill ? fill.dataset.width : 0;

      if (fill) {
        /* Small delay so the card reveal animation can complete first */
        setTimeout(() => {
          fill.style.width = `${width}%`;
        }, 200);
      }

      skillObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.4 }
);

skillCards.forEach(card => skillObserver.observe(card));

/* ------------------------------------------
   6. CONTACT FORM VALIDATION
------------------------------------------ */
const contactForm  = document.getElementById('contactForm');
const formSuccess  = document.getElementById('formSuccess');
const submitBtn    = document.getElementById('submitBtn');

/* Helper: show error */
function showError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.add('error');
  error.textContent = message;
}

/* Helper: clear error */
function clearError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.remove('error');
  error.textContent = '';
}

/* Live clear on input */
['name', 'email', 'message'].forEach(id => {
  const input = document.getElementById(id);
  const errorId = `${id}Error`;
  input.addEventListener('input', () => clearError(id, errorId));
});

/* Submit handler */
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const nameVal    = document.getElementById('name').value.trim();
  const emailVal   = document.getElementById('email').value.trim();
  const messageVal = document.getElementById('message').value.trim();
  let valid        = true;

  /* Validate name */
  if (!nameVal) {
    showError('name', 'nameError', 'Please enter your full name.');
    valid = false;
  } else if (nameVal.length < 2) {
    showError('name', 'nameError', 'Name must be at least 2 characters.');
    valid = false;
  } else {
    clearError('name', 'nameError');
  }

  /* Validate email */
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailVal) {
    showError('email', 'emailError', 'Please enter your email address.');
    valid = false;
  } else if (!emailRegex.test(emailVal)) {
    showError('email', 'emailError', 'Please enter a valid email address.');
    valid = false;
  } else {
    clearError('email', 'emailError');
  }

  /* Validate message */
  if (!messageVal) {
    showError('message', 'messageError', 'Please write a message.');
    valid = false;
  } else if (messageVal.length < 15) {
    showError('message', 'messageError', 'Message must be at least 15 characters.');
    valid = false;
  } else {
    clearError('message', 'messageError');
  }

  if (!valid) return;

  /* Simulate sending (replace with real endpoint if needed) */
  submitBtn.disabled  = true;
  submitBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending...';

  setTimeout(() => {
    /* Reset button */
    submitBtn.disabled  = false;
    submitBtn.innerHTML = '<i class="bi bi-send-fill"></i> Send Message';

    /* Show success */
    formSuccess.classList.add('show');
    contactForm.reset();

    /* Hide success after 5s */
    setTimeout(() => {
      formSuccess.classList.remove('show');
    }, 5000);
  }, 1400);
});

/* ------------------------------------------
   7. BACK TO TOP BUTTON
------------------------------------------ */
const backToTop = document.getElementById('backToTop');

function toggleBackToTop() {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}

window.addEventListener('scroll', toggleBackToTop, { passive: true });
toggleBackToTop();

/* ------------------------------------------
   8. FOOTER YEAR
------------------------------------------ */
document.getElementById('year').textContent = new Date().getFullYear();

/* ------------------------------------------
   9. SMOOTH SCROLL POLYFILL (for older browsers)
     — only fires if CSS scroll-behavior isn't supported
------------------------------------------ */
if (!CSS.supports('scroll-behavior', 'smooth')) {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ------------------------------------------
   10. TYPEWRITER EFFECT on Hero role text
------------------------------------------ */
(function typewriter() {
  const roles = [
    'Frontend Developer',
    'UI/UX Enthusiast',
    'Responsive Design Advocate',
  ];

  const el = document.querySelector('.hero-role');
  if (!el) return;

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function tick() {
    const current = roles[roleIndex];

    if (!isDeleting) {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === current.length) {
        /* Pause then start deleting */
        setTimeout(() => { isDeleting = true; tick(); }, 1800);
        return;
      }
    } else {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex  = (roleIndex + 1) % roles.length;
      }
    }

    const speed = isDeleting ? 50 : 85;
    setTimeout(tick, speed);
  }

  /* Start after a short initial delay */
  setTimeout(tick, 800);
})();

/* ------------------------------------------
   11. CARD TILT EFFECT on project cards (subtle)
------------------------------------------ */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const cx     = rect.width  / 2;
    const cy     = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -4;
    const rotateY = ((x - cx) / cx) *  4;

    card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease';
  });
});