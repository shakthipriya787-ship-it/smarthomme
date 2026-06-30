document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  initFaq();
  initDeviceToggles();
  initCounter();
  initContactForm();
  initAuthForms();
  initButtonRedirects();
  initDashboard();
  initDashboardMobileMenu();
});

function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
      document.body.classList.toggle('nav-open', navLinks.classList.contains('open'));
    });
  }

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('active');
      navLinks?.classList.remove('open');
      document.body.classList.remove('nav-open');
    });
  });
}

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function initFaq() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

function initDeviceToggles() {
  document.querySelectorAll('.device-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      if (btn.classList.contains('active')) {
        btn.innerHTML = '<i class="fas fa-power-off"></i> On';
      } else {
        btn.innerHTML = '<i class="fas fa-power-off"></i> Off';
      }
    });
  });
}

function initCounter() {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        animateCounter(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el, target) {
  let current = 0;
  const increment = target / 60;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + (target >= 1000 ? '+' : '');
  }, 25);
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled = true;

    const successMsg = form.querySelector('.success-message') || (() => {
      const el = document.createElement('div');
      el.className = 'success-message';
      el.textContent = 'Thank you! We\'ll get back to you soon.';
      form.appendChild(el);
      return el;
    })();

    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
      form.reset();
      successMsg.style.display = 'block';
      setTimeout(() => { successMsg.style.display = 'none'; }, 4000);
    }, 1500);
  });
}

function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    a.classList.toggle('active', href === currentPage);
  });
}

document.addEventListener('DOMContentLoaded', setActiveNav);

function initButtonRedirects() {
  const isInPages = window.location.pathname.includes('/pages/');
  const prefix = isInPages ? '' : 'pages/';

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;

    const skip = btn.classList.contains('password-toggle') ||
                 btn.classList.contains('dashboard-mobile-toggle') ||
                 btn.id === 'dashHamburger' ||
                 btn.closest('.faq-question') ||
                 btn.classList.contains('device-toggle') ||
                 btn.closest('.hamburger') ||
                 btn.closest('.dashboard-mobile-toggle') ||
                 btn.closest('.nav-links') ||
                 btn.closest('form') ||
                 btn.closest('.dashboard-nav-menu');

    if (skip) return;

    e.preventDefault();
    e.stopPropagation();

    const link = btn.closest('a');
    if (link) {
      link.removeAttribute('href');
    }

    window.location.href = prefix + '404.html';
  });
}

function initDashboard() {
  const sections = document.querySelectorAll('.dashboard-section');
  const navItems = document.querySelectorAll('.dashboard-nav-item:not(.logout)');
  
  function showSection(targetId) {
    sections.forEach(section => {
      if (section.id === targetId) {
        section.style.display = '';
      } else {
        section.style.display = 'none';
      }
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Initial load: show active section and hide the rest
  const activeNav = document.querySelector('.dashboard-nav-item.active');
  if (activeNav) {
    const href = activeNav.getAttribute('href') || '';
    if (href.startsWith('#')) {
      showSection(href.substring(1));
    }
  } else if (sections.length > 0) {
    showSection(sections[0].id);
    const matchingNav = document.querySelector(`.dashboard-nav-item[href="#${sections[0].id}"]`);
    if (matchingNav) matchingNav.classList.add('active');
  }

  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      const href = this.getAttribute('href') || '';
      if (href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        showSection(targetId);
      }
      
      navItems.forEach(i => i.classList.remove('active'));
      this.classList.add('active');
      
      const topTitle = document.querySelector('.dashboard-topbar h1');
      if (topTitle) topTitle.textContent = this.textContent.trim();
      
      const menu = document.getElementById('dashNav');
      if (menu) { menu.classList.remove('open'); }
      
      const backdrop = document.getElementById('dashboardBackdrop');
      if (backdrop) { backdrop.classList.remove('show'); }
      
      const ham = document.getElementById('dashHamburger');
      if (ham) { ham.classList.remove('active'); }
    });
  });

  const logoutBtn = document.querySelector('.dashboard-nav-item.logout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('loginName');
      window.location.href = 'login.html';
    });
  }
}

function togglePassword(fieldId, btn) {
  const input = document.getElementById(fieldId);
  if (!input) return;
  const isPassword = input.getAttribute('type') === 'password';
  input.setAttribute('type', isPassword ? 'text' : 'password');
  btn.innerHTML = isPassword ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>'; btn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function initAuthForms() {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const errorEl = document.getElementById('loginError');
      const successEl = document.getElementById('loginSuccess');
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value;

      errorEl.classList.remove('show');
      successEl.classList.remove('show');

      if (!email.endsWith('@gmail.com')) {
        errorEl.textContent = 'Email must end with @gmail.com.';
        errorEl.classList.add('show');
        return;
      }

      if (password.length < 6) {
        errorEl.textContent = 'Password must be at least 6 characters.';
        errorEl.classList.add('show');
        return;
      }

      localStorage.setItem('loginName', email.split('@')[0]);

      const selectedRole = document.querySelector('input[name="role"]:checked');
      const role = selectedRole ? selectedRole.value : 'user';
      const target = role === 'admin' ? 'admin-dashboard.html' : 'user-dashboard.html';

      window.location.href = target;
    });
  }

  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const errorEl = document.getElementById('signupError');
      const successEl = document.getElementById('signupSuccess');
      const username = document.getElementById('signupUsername').value.trim();
      const email = document.getElementById('signupEmail').value.trim();
      const password = document.getElementById('signupPassword').value;
      const confirm = document.getElementById('signupConfirm').value;
      const agree = document.getElementById('agreeTerms');

      errorEl.classList.remove('show');
      successEl.classList.remove('show');

      if (!/^[A-Za-z]+$/.test(username)) {
        errorEl.textContent = 'Username must contain only letters (alphabets).';
        errorEl.classList.add('show');
        return;
      }

      if (!email.endsWith('@gmail.com')) {
        errorEl.textContent = 'Email must end with @gmail.com.';
        errorEl.classList.add('show');
        return;
      }

      if (password.length < 8) {
        errorEl.textContent = 'Password must be at least 8 characters.';
        errorEl.classList.add('show');
        return;
      }

      if (password !== confirm) {
        errorEl.textContent = 'Passwords do not match.';
        errorEl.classList.add('show');
        return;
      }

      if (!agree.checked) {
        errorEl.textContent = 'You must agree to the Terms of Service and Privacy Policy.';
        errorEl.classList.add('show');
        return;
      }

      window.location.href = '404.html';
    });
  }
}




function initDashboardMobileMenu() {
  const trigger = document.getElementById('dashHamburger');
  const nav = document.getElementById('dashNav');
  const backdrop = document.getElementById('dashboardBackdrop');

  if (!trigger || !nav) return;

  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();

    nav.classList.toggle('open');
    trigger.classList.toggle('active');
    backdrop?.classList.toggle('show');
    document.body.classList.toggle('dashboard-nav-open', nav.classList.contains('open'));
  });

  backdrop?.addEventListener('click', () => {
    nav.classList.remove('open');
    trigger.classList.remove('active');
    backdrop.classList.remove('show');
    document.body.classList.remove('dashboard-nav-open');
  });
}
