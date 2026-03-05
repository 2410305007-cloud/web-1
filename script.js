// ============================================================
// WEIGHT MASTER — script.js
// ============================================================

// -- Navbar scroll effect --
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    backToTop.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    backToTop.classList.remove('visible');
  }
});

// -- Mobile hamburger --
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// -- Smooth scroll for anchor links --
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// -- Intersection Observer for reveal & stats --
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// -- Stats counter --
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) statsObserver.observe(statsSection);

function animateCounters() {
  document.querySelectorAll('.stat-count').forEach(el => {
    const target = parseInt(el.dataset.target);
    const isRating = el.classList.contains('rating-count');
    const duration = 2000;
    const step = 16;
    const increment = target / (duration / step);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      if (isRating) {
        // Display as 4.9
        el.textContent = (current / 10).toFixed(1);
      } else {
        el.textContent = Math.floor(current).toLocaleString('en-IN');
      }
    }, step);
  });
}

// -- BMI Calculator --
function calculateBMI() {
  const age = parseFloat(document.getElementById('bmi-age').value);
  const height = parseFloat(document.getElementById('bmi-height').value);  // cm
  const weight = parseFloat(document.getElementById('bmi-weight').value);  // kg
  const gender = document.getElementById('bmi-gender').value;

  const resultCard = document.getElementById('bmiResult');
  const bmiNumber = document.getElementById('bmiNumber');
  const bmiCategory = document.getElementById('bmiCategory');
  const bmiMessage = document.getElementById('bmiMessage');
  const bmiCircle = document.getElementById('bmiCircle');

  // Validation
  if (!age || !height || !weight || !gender) {
    showBmiError('Please fill in all fields.');
    return;
  }
  if (height < 50 || height > 250) {
    showBmiError('Please enter a valid height (50–250 cm).');
    return;
  }
  if (weight < 20 || weight > 300) {
    showBmiError('Please enter a valid weight (20–300 kg).');
    return;
  }

  const heightM = height / 100;
  const bmi = weight / (heightM * heightM);
  const bmiRounded = Math.round(bmi * 10) / 10;

  // Category
  let category, message, color;
  if (bmi < 18.5) {
    category = 'Underweight';
    message = 'You may benefit from a high-protein, calorie-surplus nutrition plan. Our experts can help!';
    color = '#3b82f6';
  } else if (bmi < 25) {
    category = 'Normal Weight';
    message = 'Great work! Maintain your healthy weight with our fitness and nutrition programs.';
    color = '#22c55e';
  } else if (bmi < 30) {
    category = 'Overweight';
    message = 'Our Weight Loss Program can help you reach your ideal weight safely and sustainably.';
    color = '#f59e0b';
  } else {
    category = 'Obese';
    message = 'Take the first step today. Our certified trainers will guide you every step of the way.';
    color = '#ef4444';
  }

  // Animate number
  animateValue(bmiNumber, 0, bmiRounded, 1000);

  // Animate circle (circumference = 2π×52 ≈ 326.7)
  const circumference = 326.7;
  // Map BMI 10–40 to 0–100%
  const pct = Math.min(Math.max((bmi - 10) / 30, 0), 1);
  const dashOffset = circumference * (1 - pct);
  bmiCircle.style.stroke = color;
  bmiCircle.style.strokeDashoffset = dashOffset;

  bmiCategory.textContent = category;
  bmiCategory.style.color = color;
  bmiMessage.textContent = message;

  resultCard.classList.add('bmi-has-result');
}

function animateValue(el, start, end, duration) {
  const step = 16;
  const range = end - start;
  const increment = range / (duration / step);
  let current = start;
  const timer = setInterval(() => {
    current += increment;
    if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
      current = end;
      clearInterval(timer);
    }
    el.textContent = Math.round(current * 10) / 10;
  }, step);
}

function showBmiError(msg) {
  const bmiMessage = document.getElementById('bmiMessage');
  const bmiCategory = document.getElementById('bmiCategory');
  bmiCategory.textContent = 'Oops!';
  bmiCategory.style.color = '#ef4444';
  bmiMessage.textContent = msg;
}

// -- Contact Form --
function submitForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  const success = document.getElementById('formSuccess');

  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    btn.style.display = 'none';
    success.classList.add('visible');
    e.target.reset();
  }, 1500);
}

// -- Active nav link highlight on scroll --
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navLinkEls.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--red)';
    }
  });
});

// -- Parallax-lite for hero --
const heroEl = document.querySelector('.hero');
window.addEventListener('scroll', () => {
  if (heroEl) {
    const st = window.scrollY;
    heroEl.style.backgroundPositionY = `calc(50% + ${st * 0.3}px)`;
  }
});
