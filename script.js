/* ===========================================================
   AAROHAN — Premium Men's Lifestyle Brand
   Vanilla JavaScript | All interactivity
   =========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     1. PAGE LOADER
  --------------------------------------------------------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 600);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => loader && loader.classList.add('hidden'), 2500);

  /* ---------------------------------------------------------
     2. STICKY NAVBAR + SCROLL PROGRESS
  --------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  function handleScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    scrollProgress.style.width = progress + '%';

    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------------------------------------------------
     3. MOBILE MENU
  --------------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeMobileMenu() {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isActive = hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = isActive ? 'hidden' : '';
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* ---------------------------------------------------------
     4. SMOOTH SCROLL FOR ALL ANCHOR LINKS
  --------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  /* ---------------------------------------------------------
     5. SCROLL REVEAL ANIMATIONS
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('active'), i * 60);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------------------------------------------------
     6. ANIMATED COUNTERS
  --------------------------------------------------------- */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1800;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString() + suffix;
      }
    }
    requestAnimationFrame(update);
  }

  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach(counter => counterObserver.observe(counter));

  /* ---------------------------------------------------------
     7. TESTIMONIAL SLIDER
  --------------------------------------------------------- */
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const sliderDotsContainer = document.getElementById('sliderDots');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  let currentTestimonial = 0;
  let testimonialInterval;

  // Build dots
  testimonialCards.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToTestimonial(i));
    sliderDotsContainer.appendChild(dot);
  });
  const dots = document.querySelectorAll('.dot');

  function goToTestimonial(index) {
    testimonialCards[currentTestimonial].classList.remove('active');
    dots[currentTestimonial].classList.remove('active');

    currentTestimonial = (index + testimonialCards.length) % testimonialCards.length;

    testimonialCards[currentTestimonial].classList.add('active');
    dots[currentTestimonial].classList.add('active');
  }

  function nextTestimonial() { goToTestimonial(currentTestimonial + 1); }
  function prevTestimonial() { goToTestimonial(currentTestimonial - 1); }

  nextBtn.addEventListener('click', () => { nextTestimonial(); resetAutoSlide(); });
  prevBtn.addEventListener('click', () => { prevTestimonial(); resetAutoSlide(); });

  function startAutoSlide() {
    testimonialInterval = setInterval(nextTestimonial, 5500);
  }
  function resetAutoSlide() {
    clearInterval(testimonialInterval);
    startAutoSlide();
  }
  startAutoSlide();

  /* ---------------------------------------------------------
     8. CONTACT FORM VALIDATION
  --------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const popupOverlay = document.getElementById('popupOverlay');
  const popupClose = document.getElementById('popupClose');

  function showError(group, show) {
    group.classList.toggle('error', show);
  }

  function validateField(input) {
    const group = input.closest('.form-group');
    let valid = true;

    if (input.hasAttribute('required') && input.value.trim() === '') {
      valid = false;
    }

    if (input.type === 'email' && input.value.trim() !== '') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value.trim())) valid = false;
    }

    if (input.type === 'tel' && input.value.trim() !== '') {
      const phoneRegex = /^[0-9+\-\s()]{7,15}$/;
      if (!phoneRegex.test(input.value.trim())) valid = false;
    }

    showError(group, !valid);
    return valid;
  }

  if (contactForm) {
    const inputs = contactForm.querySelectorAll('input, textarea');

    inputs.forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.closest('.form-group').classList.contains('error')) {
          validateField(input);
        }
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let formValid = true;

      inputs.forEach(input => {
        if (!validateField(input)) formValid = false;
      });

      if (formValid) {
        popupOverlay.classList.add('active');
        contactForm.reset();
      }
    });
  }

  if (popupClose) {
    popupClose.addEventListener('click', () => popupOverlay.classList.remove('active'));
  }
  if (popupOverlay) {
    popupOverlay.addEventListener('click', (e) => {
      if (e.target === popupOverlay) popupOverlay.classList.remove('active');
    });
  }

  /* ---------------------------------------------------------
     9. NEWSLETTER FORM
  --------------------------------------------------------- */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (emailRegex.test(emailInput.value.trim())) {
        const btn = newsletterForm.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = 'Subscribed ✓';
        emailInput.value = '';
        setTimeout(() => { btn.textContent = originalText; }, 2500);
      } else {
        emailInput.style.borderColor = '#e05757';
        setTimeout(() => { emailInput.style.borderColor = ''; }, 1500);
      }
    });
  }

  /* ---------------------------------------------------------
     10. PARALLAX HERO EFFECT (mouse + scroll)
  --------------------------------------------------------- */
  const heroBg = document.getElementById('heroBg');
  const heroSection = document.querySelector('.hero');

  if (heroSection && heroBg) {
    heroSection.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      heroBg.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
    });

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        heroBg.style.opacity = 1 - (scrollY / window.innerHeight) * 0.7;
      }
    }, { passive: true });
  }

  /* ---------------------------------------------------------
     11. ACTIVE NAV LINK ON SCROLL (micro-interaction)
  --------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinkEls.forEach(link => {
          link.classList.toggle('active-link', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach(section => navObserver.observe(section));

  /* ---------------------------------------------------------
     12. PRODUCT CARD BUTTON MICRO-INTERACTION
  --------------------------------------------------------- */
  document.querySelectorAll('.product-card .btn-small').forEach(btn => {
    btn.addEventListener('click', () => {
      const original = btn.textContent;
      btn.textContent = 'Added ✓';
      btn.style.background = 'var(--gold)';
      btn.style.color = '#000';
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        btn.style.color = '';
      }, 1500);
    });
  });

  /* ---------------------------------------------------------
     13. FOOTER YEAR
  --------------------------------------------------------- */
  /* ---------------------------------------------------------
     14. THEME SWITCHER (preview tool)
  --------------------------------------------------------- */
  const themeSwitcher = document.getElementById('themeSwitcher');
  const themeDots = document.querySelectorAll('.theme-dot');
  const savedTheme = localStorage.getItem('aarohan-theme');

  // Tap the handle edge to pin/unpin open (needed on touch devices without hover)
  if (themeSwitcher) {
    themeSwitcher.addEventListener('click', (e) => {
      if (e.target === themeSwitcher) {
        themeSwitcher.classList.toggle('pinned');
      }
    });
    // Close pinned panel when tapping elsewhere
    document.addEventListener('click', (e) => {
      if (!themeSwitcher.contains(e.target)) {
        themeSwitcher.classList.remove('pinned');
      }
    });
  }

  function applyTheme(theme) {
    if (theme && theme !== 'default') {
      document.body.setAttribute('data-theme', theme);
    } else {
      document.body.removeAttribute('data-theme');
    }
    themeDots.forEach(dot => {
      dot.classList.toggle('active', dot.getAttribute('data-theme-btn') === (theme || 'default'));
    });
  }

  if (savedTheme) applyTheme(savedTheme);

  themeDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const theme = dot.getAttribute('data-theme-btn');
      applyTheme(theme);
      localStorage.setItem('aarohan-theme', theme);
    });
  });
const articles = {

wardrobe: {
title: "5 Wardrobe Essentials Every Man Needs",

content: `
<p>A great wardrobe is not about owning hundreds of clothes. It is about having a few versatile pieces that work together effortlessly. The best-dressed men are rarely the ones following every trend; they are the ones who understand timeless style.</p>

<p>The first essential is a crisp white shirt. Whether paired with jeans, trousers, or layered under a blazer, it remains one of the most versatile pieces a man can own. A well-fitted white shirt instantly creates a polished appearance.</p>

<p>The second essential is a pair of dark denim jeans. Unlike distressed or trend-based styles, dark denim can be dressed up or down depending on the occasion. It works equally well for casual outings and smart-casual events.</p>

<p>Third, every man should own quality footwear. A clean pair of white sneakers and a classic pair of leather shoes can cover most situations. Footwear often creates the first impression before anyone notices the rest of your outfit.</p>

<p>The fourth essential is a versatile blazer. A well-tailored blazer adds structure and confidence to your appearance. It can elevate even the simplest outfit while remaining practical for professional and social settings.</p>

<p>Finally, invest in a classic watch. Beyond telling time, a watch reflects attention to detail and personal style. It serves as a subtle statement of maturity and confidence.</p>

<p>Building a wardrobe does not happen overnight. Focus on quality over quantity and choose pieces that remain relevant for years rather than months. Style is ultimately about consistency, simplicity, and confidence.</p>
`
},

routine: {
title: "The Morning Routine of High Performers",

content: `
<p>Many successful people share one common habit: they take control of their mornings. The first few hours of the day often determine the energy, focus, and productivity that follow.</p>

<p>A productive morning begins with waking up at a consistent time. Consistency helps regulate energy levels and improves overall discipline. Rather than immediately checking social media, start the day with a few moments of awareness and intention.</p>

<p>Hydration is another simple but powerful habit. After several hours of sleep, the body needs water to function optimally. Drinking water first thing in the morning helps improve alertness and supports overall health.</p>

<p>Physical movement should also be part of the routine. This does not require an intense workout every day. A short walk, stretching session, or quick exercise routine can improve mood, circulation, and focus.</p>

<p>Many high performers also dedicate time to planning. Writing down priorities and reviewing goals creates clarity before the day becomes busy. Instead of reacting to events, planning allows you to act intentionally.</p>

<p>Reading, journaling, or learning something new can further strengthen the morning routine. Even fifteen minutes of focused learning compounds into significant growth over time.</p>

<p>The goal of a morning routine is not perfection. It is consistency. Small habits practiced daily create a foundation for long-term success. A strong morning routine becomes a reminder that discipline is built through actions, not motivation alone.</p>
`
},

fitness: {
title: "Strength Training for Busy Professionals",

content: `
<p>One of the biggest misconceptions about fitness is that achieving results requires spending hours in the gym every day. For most professionals, consistency matters far more than the amount of time spent exercising.</p>

<p>Strength training is one of the most efficient forms of exercise because it improves physical appearance, increases energy levels, and supports long-term health. Even three focused sessions per week can produce meaningful results.</p>

<p>A simple training program built around compound movements is often the most effective approach. Exercises such as squats, deadlifts, rows, and presses train multiple muscle groups simultaneously and maximize efficiency.</p>

<p>Recovery is equally important. Muscles grow during recovery, not during workouts. Prioritizing sleep, hydration, and proper nutrition helps the body adapt and improve over time.</p>

<p>Nutrition does not need to be complicated. Focus on consuming adequate protein, whole foods, fruits, vegetables, and sufficient water. Small improvements in diet often create noticeable improvements in performance and recovery.</p>

<p>Progressive overload is another key principle. Whether through additional weight, repetitions, or improved technique, gradual progression challenges the body and encourages growth.</p>

<p>The most successful fitness journeys are not built on extreme routines. They are built on consistency. A realistic schedule that fits your lifestyle will always outperform a perfect plan that cannot be maintained.</p>
`
},

travel: {
title: "Why Solo Travel Builds Confidence",

content: `
<p>Solo travel is often described as one of the most transformative experiences a person can have. Unlike group travel, it places full responsibility for decisions, planning, and problem-solving on the individual.</p>

<p>One of the greatest benefits of solo travel is independence. Every choice, from transportation to accommodation, becomes your responsibility. This develops confidence in your ability to navigate unfamiliar situations.</p>

<p>Traveling alone also encourages adaptability. Plans change, unexpected challenges arise, and circumstances rarely unfold perfectly. Learning to remain calm and flexible builds resilience that extends far beyond travel itself.</p>

<p>Another advantage is self-discovery. Without the influence of familiar routines and social circles, people often gain a clearer understanding of their interests, values, and goals. Solitude creates space for reflection.</p>

<p>Solo travel can also improve communication skills. Meeting new people, asking for directions, and navigating unfamiliar environments naturally develops social confidence.</p>

<p>Most importantly, solo travel demonstrates that growth often exists outside comfort zones. Experiences that initially feel intimidating frequently become the moments we remember most.</p>

<p>Confidence is not something that appears overnight. It is developed through experiences that challenge us. Solo travel provides exactly those experiences, making it one of the most powerful tools for personal growth and self-development.</p>
`
}

};
const modal = document.getElementById("articleModal");
const articleTitle = document.getElementById("articleTitle");
const articleBody = document.getElementById("articleBody");
const closeArticle = document.getElementById("closeArticle");

document.querySelectorAll(".journal-link").forEach(link => {

link.addEventListener("click", function(e){

e.preventDefault();

const articleId = this.dataset.article;

articleTitle.innerHTML = articles[articleId].title;

articleBody.innerHTML = articles[articleId].content;

modal.classList.add("active");

});

});

closeArticle.addEventListener("click", () => {

modal.classList.remove("active");

});
});