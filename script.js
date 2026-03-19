/**
 * Jose Rizal (1998) — Critical Film Review
 * script.js
 *
 * Features:
 * 1. Reading progress bar
 * 2. Navbar scroll state (transparent → solid)
 * 3. Scroll-reveal animations (Intersection Observer)
 * 4. Sidebar TOC active-section tracking
 * 5. Animated star rating on scroll-into-view
 * 6. Mobile hamburger menu with X animation
 * 7. Smooth internal anchor scroll with navbar offset
 */

/* ─────────────────────────────────────────────
   1. READING PROGRESS BAR
───────────────────────────────────────────── */
const progressBar = document.getElementById('progress-bar');

function updateProgressBar() {
  const scrollTop  = window.scrollY;
  const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
  const progress   = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${Math.min(100, progress)}%`;
}

/* ─────────────────────────────────────────────
   2. NAVBAR SCROLL STATE
───────────────────────────────────────────── */
const navbar = document.getElementById('navbar');

function updateNavbar() {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}

/* ─────────────────────────────────────────────
   3. SCROLL-REVEAL (Intersection Observer)
───────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // fire once
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach((el) => revealObserver.observe(el));

/* ─────────────────────────────────────────────
   4. SIDEBAR TOC — ACTIVE SECTION TRACKING
───────────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const tocLinks  = document.querySelectorAll('.toc-link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        tocLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  },
  { threshold: 0.25, rootMargin: '-80px 0px -40% 0px' }
);

sections.forEach((s) => sectionObserver.observe(s));

/* ─────────────────────────────────────────────
   5. ANIMATED STAR RATING
───────────────────────────────────────────── */
const stars       = document.querySelectorAll('.star');
const ratingEl    = document.getElementById('rating-stars');
let   starsAnimated = false;

if (ratingEl) {
  const starObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !starsAnimated) {
          starsAnimated = true;
          stars.forEach((star, i) => {
            setTimeout(() => {
              star.classList.add('lit', 'pulse');
            }, i * 220);
          });
          starObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  starObserver.observe(ratingEl);
}

/* ─────────────────────────────────────────────
   6. MOBILE HAMBURGER MENU
───────────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);

  const [top, mid, bot] = hamburger.querySelectorAll('span');
  if (isOpen) {
    top.style.transform  = 'translateY(7.5px) rotate(45deg)';
    mid.style.opacity    = '0';
    bot.style.transform  = 'translateY(-7.5px) rotate(-45deg)';
  } else {
    top.style.transform = mid.style.opacity = bot.style.transform = '';
  }
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach((s) => {
      s.style.transform = s.style.opacity = '';
    });
  });
});

/* ─────────────────────────────────────────────
   7. SMOOTH SCROLL WITH NAVBAR OFFSET
───────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const target = document.getElementById(this.getAttribute('href').slice(1));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.getBoundingClientRect().height + 24;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  });
});

/* ─────────────────────────────────────────────
   SCROLL EVENT — throttled via rAF
───────────────────────────────────────────── */
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateProgressBar();
      updateNavbar();
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

// Init on load
updateProgressBar();
updateNavbar();
