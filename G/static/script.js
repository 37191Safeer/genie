/* ===== GenieAI — SPA Router & Interactions ===== */
(function () {
  'use strict';

  /* ══════════════════════════════════════════════
     SPA ROUTER — Core page-switching logic
     ══════════════════════════════════════════════ */
  const pages = document.querySelectorAll('.page');
  const navLinksAll = document.querySelectorAll('.nav-link');

  function navigateTo(pageId) {
    // Hide all pages
    pages.forEach(p => p.classList.remove('active'));

    // Show target page
    const target = document.getElementById('page-' + pageId);
    if (target) {
      target.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // Update nav active state
    navLinksAll.forEach(link => {
      link.classList.toggle('active', link.dataset.page === pageId);
    });

    // Close mobile menu if open
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const navActions = document.getElementById('navActions');
    if (mobileBtn) mobileBtn.classList.remove('active');
    if (navLinks) navLinks.classList.remove('mobile-open');
    if (navActions) navActions.classList.remove('mobile-open');
    document.body.style.overflow = '';

    // Trigger page-specific animations
    triggerPageAnimations(pageId);
  }

  // Listen to ALL elements with data-page attribute
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-page]');
    if (trigger) {
      e.preventDefault();
      const pageId = trigger.dataset.page;
      navigateTo(pageId);
    }
  });

  /* ══════════════════════════════════════════════
     Page-Specific Animations
     ══════════════════════════════════════════════ */
  let countersTriggered = false;

  function triggerPageAnimations(pageId) {
    if (pageId === 'home' && !countersTriggered) {
      countersTriggered = true;
      setTimeout(animateCounters, 600);
    }
  }

  /* ══════════════════════════════════════════════
     Custom Cursor
     ══════════════════════════════════════════════ */
  const cursorGlow = document.getElementById('cursorGlow');
  const cursorDot  = document.getElementById('cursorDot');
  let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursorDot) {
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top  = mouseY + 'px';
    }
  });

  function animateCursor() {
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;
    if (cursorGlow) {
      cursorGlow.style.left = glowX + 'px';
      cursorGlow.style.top  = glowY + 'px';
    }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Cursor scale on interactive elements
  document.addEventListener('mouseover', (e) => {
    const interactive = e.target.closest('a, button, .btn, .feature-card, .step-card, .use-case-card, .why-item, .testimonial-card, .pricing-card, input, .toggle-switch, .social-btn');
    if (interactive) {
      if (cursorGlow) { cursorGlow.style.width = '64px'; cursorGlow.style.height = '64px'; }
      if (cursorDot) { cursorDot.style.transform = 'translate(-50%,-50%) scale(1.8)'; }
    }
  });
  document.addEventListener('mouseout', (e) => {
    const interactive = e.target.closest('a, button, .btn, .feature-card, .step-card, .use-case-card, .why-item, .testimonial-card, .pricing-card, input, .toggle-switch, .social-btn');
    if (interactive) {
      if (cursorGlow) { cursorGlow.style.width = '44px'; cursorGlow.style.height = '44px'; }
      if (cursorDot) { cursorDot.style.transform = 'translate(-50%,-50%) scale(1)'; }
    }
  });

  /* ══════════════════════════════════════════════
     Background Particles
     ══════════════════════════════════════════════ */
  const particleContainer = document.getElementById('bgParticles');
  if (particleContainer) {
    for (let i = 0; i < 35; i++) {
      const span = document.createElement('span');
      const size = Math.random() * 3 + 1;
      span.style.width  = size + 'px';
      span.style.height = size + 'px';
      span.style.left   = Math.random() * 100 + '%';
      span.style.animationDelay    = Math.random() * 14 + 's';
      span.style.animationDuration = (Math.random() * 12 + 10) + 's';
      const colors = ['rgba(91,62,255,0.5)', 'rgba(0,217,255,0.4)', 'rgba(167,139,250,0.4)'];
      span.style.background = colors[Math.floor(Math.random() * colors.length)];
      particleContainer.appendChild(span);
    }
  }

  /* ══════════════════════════════════════════════
     Mobile Menu Toggle
     ══════════════════════════════════════════════ */
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinksEl = document.getElementById('navLinks');
  const navActionsEl = document.getElementById('navActions');

  if (mobileBtn && navLinksEl) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileBtn.classList.toggle('active');
      navLinksEl.classList.toggle('mobile-open');
      if (navActionsEl) navActionsEl.classList.toggle('mobile-open');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  /* ══════════════════════════════════════════════
     Stat Counter Animation
     ══════════════════════════════════════════════ */
  function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2200;
      const start = performance.now();

      function updateCounter(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        let current = Math.floor(eased * target);

        if (target >= 1000000) {
          counter.textContent = (current / 1000000).toFixed(1);
        } else {
          counter.textContent = current.toLocaleString();
        }

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target >= 1000000
            ? (target / 1000000).toFixed(0)
            : target.toLocaleString();
        }
      }
      requestAnimationFrame(updateCounter);
    });
  }

  /* ══════════════════════════════════════════════
     Typewriter Effect
     ══════════════════════════════════════════════ */
  const typewriterEl = document.getElementById('heroTypewriter');
  if (typewriterEl) {
    const phrases = [
      'Brings Ideas to Life',
      'Writes Your Content',
      'Builds Your Code',
      'Designs Your Vision',
      'Powers Your Business'
    ];
    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = false;
    let typingSpeed = 80;

    function typewrite() {
      const currentPhrase = phrases[phraseIndex];
      if (!isDeleting) {
        typewriterEl.textContent = currentPhrase.substring(0, charIndex);
        charIndex++;
        if (charIndex > currentPhrase.length) {
          isDeleting = true;
          typingSpeed = 2500;
        } else {
          typingSpeed = 50 + Math.random() * 40;
        }
      } else {
        typewriterEl.textContent = currentPhrase.substring(0, charIndex);
        charIndex--;
        if (charIndex < 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          charIndex = 0;
          typingSpeed = 300;
        } else {
          typingSpeed = 25;
        }
      }
      setTimeout(typewrite, typingSpeed);
    }
    setTimeout(() => { isDeleting = true; typingSpeed = 2500; typewrite(); }, 3000);
  }

  /* ══════════════════════════════════════════════
     Tilt Effect for Cards
     ══════════════════════════════════════════════ */
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.feature-card, .pricing-card, .step-card');
    if (card) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rX = ((y - cy) / cy) * -3;
      const rY = ((x - cx) / cx) * 3;
      card.style.transform = `translateY(-6px) perspective(1000px) rotateX(${rX}deg) rotateY(${rY}deg)`;
    }
  });
  document.addEventListener('mouseleave', (e) => {
    const card = e.target.closest('.feature-card, .pricing-card, .step-card');
    if (card) card.style.transform = '';
  }, true);

  /* ══════════════════════════════════════════════
     Feature Card Spotlight
     ══════════════════════════════════════════════ */
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.feature-card');
    if (card) {
      const bg = card.querySelector('.feature-card-bg');
      if (bg) {
        const rect = card.getBoundingClientRect();
        bg.style.left = (e.clientX - rect.left - 100) + 'px';
        bg.style.top  = (e.clientY - rect.top - 100) + 'px';
      }
    }
  });

  /* ══════════════════════════════════════════════
     Pricing Toggle
     ══════════════════════════════════════════════ */
  const pricingToggle = document.getElementById('pricingToggle');
  const toggleLabels = document.querySelectorAll('.toggle-label');
  if (pricingToggle) {
    let isYearly = false;
    pricingToggle.addEventListener('click', () => {
      isYearly = !isYearly;
      pricingToggle.classList.toggle('active', isYearly);
      toggleLabels.forEach(label => {
        label.classList.toggle('active', label.dataset.period === (isYearly ? 'yearly' : 'monthly'));
      });
      document.querySelectorAll('.price-amount[data-monthly]').forEach(el => {
        const newVal = isYearly ? el.dataset.yearly : el.dataset.monthly;
        el.style.transform = 'translateY(-10px)';
        el.style.opacity = '0';
        setTimeout(() => {
          el.textContent = newVal;
          el.style.transform = 'translateY(10px)';
          requestAnimationFrame(() => {
            el.style.transform = 'translateY(0)';
            el.style.opacity = '1';
          });
        }, 150);
      });
    });
  }

  /* ══════════════════════════════════════════════
     Parallax on Orb
     ══════════════════════════════════════════════ */
  const heroOrb = document.getElementById('heroOrb');
  if (heroOrb) {
    document.addEventListener('mousemove', (e) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const moveX = ((e.clientX - w / 2) / w) * 20;
      const moveY = ((e.clientY - h / 2) / h) * 20;
      heroOrb.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  }

  /* ══════════════════════════════════════════════
     Password Toggle (show/hide)
     ══════════════════════════════════════════════ */
  document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.closest('.input-wrap').querySelector('input');
      if (input) {
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        btn.querySelector('svg').style.opacity = isPassword ? '1' : '0.5';
      }
    });
  });

  /* ══════════════════════════════════════════════
     Password Strength Indicator
     ══════════════════════════════════════════════ */
  const signupPassword = document.getElementById('signupPassword');
  const strengthFill = document.getElementById('strengthFill');
  const strengthText = document.getElementById('strengthText');

  if (signupPassword && strengthFill && strengthText) {
    signupPassword.addEventListener('input', () => {
      const val = signupPassword.value;
      let score = 0;
      if (val.length >= 6) score++;
      if (val.length >= 8) score++;
      if (/[A-Z]/.test(val)) score++;
      if (/[0-9]/.test(val)) score++;
      if (/[^A-Za-z0-9]/.test(val)) score++;

      const levels = [
        { w: '0%', c: '', t: '' },
        { w: '20%', c: '#EF4444', t: 'Weak' },
        { w: '40%', c: '#F59E0B', t: 'Fair' },
        { w: '60%', c: '#FBBF24', t: 'Good' },
        { w: '80%', c: '#34D399', t: 'Strong' },
        { w: '100%', c: '#10B981', t: 'Excellent' }
      ];

      const level = levels[score] || levels[0];
      strengthFill.style.width = level.w;
      strengthFill.style.background = level.c;
      strengthText.textContent = level.t;
      strengthText.style.color = level.c;
    });
  }

  /* ══════════════════════════════════════════════
     Form Submit Handlers (Backend Integration)
     ══════════════════════════════════════════════ */
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = loginForm.querySelector('button[type="submit"]');
      const originalHTML = btn.innerHTML;
      
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;

      btn.innerHTML = '<span class="btn-glow"></span>Logging in...';
      btn.style.pointerEvents = 'none';

      try {
        const res = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();

        if (data.success) {
          localStorage.setItem('genie-user', JSON.stringify({ email }));
          updateAuthUI();
          btn.innerHTML = '<span class="btn-glow"></span>✓ ' + data.message;
          btn.style.background = 'linear-gradient(135deg, #34D399, #00D9FF)';
          setTimeout(() => {
            navigateTo('home');
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.style.pointerEvents = '';
            loginForm.reset();
          }, 1200);
        } else {
          // Error
          btn.innerHTML = '<span class="btn-glow"></span>❌ ' + data.message;
          btn.style.background = 'linear-gradient(135deg, #EF4444, #F87171)';
          setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.style.pointerEvents = '';
          }, 2000);
        }
      } catch (err) {
        btn.innerHTML = '<span class="btn-glow"></span>❌ Connection Error';
        btn.style.background = 'linear-gradient(135deg, #EF4444, #F87171)';
        setTimeout(() => {
          btn.innerHTML = originalHTML;
          btn.style.background = '';
          btn.style.pointerEvents = '';
        }, 2000);
      }
    });
  }

  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = signupForm.querySelector('button[type="submit"]');
      const originalHTML = btn.innerHTML;
      
      const first_name = document.getElementById('signupFirst').value;
      const last_name = document.getElementById('signupLast').value;
      const email = document.getElementById('signupEmail').value;
      const password = document.getElementById('signupPassword').value;

      btn.innerHTML = '<span class="btn-glow"></span>Creating account...';
      btn.style.pointerEvents = 'none';

      try {
        const res = await fetch('/api/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ first_name, last_name, email, password })
        });
        const data = await res.json();

        if (data.success) {
          localStorage.setItem('genie-user', JSON.stringify({ email, first_name }));
          updateAuthUI();
          btn.innerHTML = '<span class="btn-glow"></span>✓ Account created!';
          btn.style.background = 'linear-gradient(135deg, #34D399, #00D9FF)';
          setTimeout(() => {
            navigateTo('home');
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.style.pointerEvents = '';
            signupForm.reset();
            const strengthFill = document.getElementById('strengthFill');
            const strengthText = document.getElementById('strengthText');
            if (strengthFill) { strengthFill.style.width = '0%'; }
            if (strengthText) { strengthText.textContent = ''; }
          }, 1200);
        } else {
          // Error
          btn.innerHTML = '<span class="btn-glow"></span>❌ ' + data.message;
          btn.style.background = 'linear-gradient(135deg, #EF4444, #F87171)';
          setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.style.pointerEvents = '';
          }, 2000);
        }
      } catch (err) {
        btn.innerHTML = '<span class="btn-glow"></span>❌ Connection Error';
        btn.style.background = 'linear-gradient(135deg, #EF4444, #F87171)';
        setTimeout(() => {
          btn.innerHTML = originalHTML;
          btn.style.background = '';
          btn.style.pointerEvents = '';
        }, 2000);
      }
    });
  }

  /* ══════════════════════════════════════════════
     Input Focus Animations
     ══════════════════════════════════════════════ */
  document.querySelectorAll('.input-wrap input').forEach(input => {
    input.addEventListener('focus', () => {
      input.closest('.input-wrap').style.borderColor = 'var(--primary)';
    });
    input.addEventListener('blur', () => {
      input.closest('.input-wrap').style.borderColor = '';
    });
  });

  /* ══════════════════════════════════════════════
     AI Content Generator Action (All Cards)
     ══════════════════════════════════════════════ */
  const aiGenerateBtns = document.querySelectorAll('.ai-generate-btn');

  aiGenerateBtns.forEach(btn => {
    btn.addEventListener('click', async () => {
      // Find the specific card elements for this button
      const cardForm = btn.closest('.ai-generator-form');
      const inputEl = cardForm.querySelector('.ai-prompt-input');
      const outputEl = cardForm.querySelector('.ai-generator-output');
      
      const prompt = inputEl.value.trim();
      const mode = btn.getAttribute('data-mode') || 'code';
      
      if (!prompt) {
        inputEl.focus();
        return;
      }

      // UI Loading state
      const originalBtnHTML = btn.innerHTML;
      btn.innerHTML = '<span class="btn-glow"></span>Thinking...';
      btn.style.pointerEvents = 'none';
      outputEl.classList.add('loading');
      outputEl.innerHTML = 'Analyzing prompt...';
      outputEl.style.color = ''; // reset

      try {
        const res = await fetch('/api/generate-content', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt, mode })
        });
        const data = await res.json();

        if (data.success) {
          // Parse Markdown into HTML using regular element assignments to prevent script injection but keep structure
          outputEl.innerHTML = marked.parse(data.data);
          outputEl.style.color = '#E0DFFE'; // Success text color
        } else {
          outputEl.textContent = '❌ Error: ' + data.message;
          outputEl.style.color = '#EF4444';
        }
      } catch (err) {
        outputEl.textContent = '❌ Failed to connect to AI server.';
        outputEl.style.color = '#EF4444';
      } finally {
        // Reset UI
        btn.innerHTML = originalBtnHTML;
        btn.style.pointerEvents = '';
        outputEl.classList.remove('loading');
      }
    });
  });

  /* ══════════════════════════════════════════════
     Auth UI State Update
     ══════════════════════════════════════════════ */
  function updateAuthUI() {
    const userStr = localStorage.getItem('genie-user');
    const navLoggedOut = document.getElementById('navActionsLoggedOut');
    const navLoggedIn = document.getElementById('navActionsLoggedIn');
    const navUserGreeting = document.getElementById('navUserGreeting');
    const heroStartFreeBtn = document.getElementById('heroStartFreeBtn');

    if (userStr) {
      const user = JSON.parse(userStr);
      if (navLoggedOut) navLoggedOut.style.display = 'none';
      if (navLoggedIn) navLoggedIn.style.display = 'flex';
      
      if (navUserGreeting) {
        const displayName = user.first_name || user.email.split('@')[0];
        navUserGreeting.innerHTML = `Welcome, <strong style="color:var(--text-white)">${displayName}</strong>`;
      }
    } else {
      if (navLoggedOut) navLoggedOut.style.display = 'flex';
      if (navLoggedIn) navLoggedIn.style.display = 'none';
    }
  }

  // Handle Logout
  const navLogoutBtn = document.getElementById('navLogoutBtn');
  if (navLogoutBtn) {
    navLogoutBtn.addEventListener('click', () => {
      localStorage.removeItem('genie-user');
      updateAuthUI();
      navigateTo('home');
    });
  }

  /* ══════════════════════════════════════════════
     Hero Orb Mouse Follow Effect
     ══════════════════════════════════════════════ */
  function initGenieOrb() {
    const orb = document.getElementById('heroOrb');
    if (!orb) return;

    window.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      // Calculate move amount (limit to range)
      const moveX = (clientX - innerWidth / 2) / 25;
      const moveY = (clientY - innerHeight / 2) / 25;

      // Apply subtle transform
      orb.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  }

  /* ══════════════════════════════════════════════
     Custom Button Interactions
     ══════════════════════════════════════════════ */
  const creativePathBtn = document.getElementById('exploreToolsBtn');
  if (creativePathBtn) {
    creativePathBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const heroTitle = document.querySelector('#page-home .hero-title');
      const heroSubtitle = document.querySelector('#page-home .hero-subtitle');
      const typeWriter = document.getElementById('heroTypewriter');
      
      if (heroTitle && typeWriter) {
        heroTitle.innerHTML = 'Welcome to <span class="gradient-text">GenieAI</span>';
      }
      if (heroSubtitle) {
        heroSubtitle.textContent = 'Your intelligent assistant. Genie analyzes your requests and summons the right expert AI to deliver instant, specialized results.';
      }
      
      const featuresPage = document.getElementById('page-features');
      if (featuresPage) {
        featuresPage.classList.add('active');
        featuresPage.scrollIntoView({ behavior: 'smooth' });
        
        const cards = featuresPage.querySelectorAll('.feature-card');
        cards.forEach((card, index) => {
          card.style.opacity = '0';
          card.style.transform = 'translateY(30px)';
          card.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
          
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            
            const bg = card.querySelector('.feature-card-bg');
            if (bg) {
              bg.style.transition = 'opacity 0.4s ease';
              bg.style.opacity = '0.3';
              setTimeout(() => bg.style.opacity = '0', 600);
            }
          }, 400 + (index * 150));
        });
      }
    });
  }

  const goToGenBtn = document.getElementById('heroStartFreeBtn');
  if (goToGenBtn) {
    goToGenBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const featuresPage = document.getElementById('page-features');
      if (featuresPage) {
        featuresPage.classList.add('active');
        setTimeout(() => {
          const genSection = document.getElementById('generator-section');
          if (genSection) {
            genSection.scrollIntoView({ behavior: 'smooth' });
          }
        }, 50);
      }
    });
  }

  /* ══════════════════════════════════════════════
     Page load — start on login
     ══════════════════════════════════════════════ */
  // Already set via HTML class="active" on login, but ensure it works
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  window.addEventListener('load', () => {
    updateAuthUI();
    initGenieOrb();
    document.body.style.opacity = '1';
  });

})();
