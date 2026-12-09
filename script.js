/**
 * SRVON STUDIO -  Interactive Engine & Real Email Delivery
 * Features: FormSubmit AJAX integration, Scroll-triggered Animations, Cursor Spotlight,
 * 3D Perspective Tilt, Modal System & Portfolio Filters.
 */

document.addEventListener('DOMContentLoaded', () => {
  initCleanUrls();
  initHeader();
  initMobileMenu();
  initProjectModal();
  initCustomSelects();
  initWorkFilters();
  initWorkVideoPlayer();
  initStatsCounter();
  initContactForms();
  initScrollAnimations();
  initCursorSpotlight();
  initCard3DTilt();
});

// Clean URLs Handling (displays clean paths like /contact instead of /contact.html)
function initCleanUrls() {
  if (window.location.pathname.endsWith('.html')) {
    const cleanPath = window.location.pathname.replace(/\.html$/, '') || '/';
    try {
      window.history.replaceState(null, '', cleanPath + window.location.search + window.location.hash);
    } catch (e) {}
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="/"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (window.location.protocol === 'file:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      const pageMap = {
        '/': 'index.html',
        '/about': 'about.html',
        '/services': 'services.html',
        '/work': 'work.html',
        '/contact': 'contact.html'
      };
      if (pageMap[href]) {
        e.preventDefault();
        window.location.href = pageMap[href];
      }
    }
  });
}

// 1. Header scroll effect
function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// 2. Mobile Drawer Navigation
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-nav-drawer');
  if (!toggleBtn || !drawer) return;

  function toggleMenu(forceState) {
    const isOpen = forceState !== undefined ? forceState : !drawer.classList.contains('open');
    drawer.classList.toggle('open', isOpen);
    toggleBtn.classList.toggle('active', isOpen);
    toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    document.body.style.overflow = isOpen ? 'hidden' : '';

    // Morph hamburger icon lines to X and back
    const iconPath = toggleBtn.querySelector('svg path');
    if (iconPath) {
      if (isOpen) {
        iconPath.setAttribute('d', 'M18 6L6 18M6 6l12 12');
      } else {
        iconPath.setAttribute('d', 'M3 12h18M3 6h18M3 18h18');
      }
    }
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  const drawerItems = drawer.querySelectorAll('a, button');
  drawerItems.forEach(item => {
    item.addEventListener('click', () => {
      toggleMenu(false);
    });
  });

  // Close drawer on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      toggleMenu(false);
    }
  });

  // Close when window resized to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && drawer.classList.contains('open')) {
      toggleMenu(false);
    }
  });
}

// 3. Universal Project Modal & Real Email Sending via FormSubmit
function initProjectModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;

  const openTriggers = document.querySelectorAll('[data-open-modal="projectModal"]');
  const closeBtn = modal.querySelector('.modal-close');

  const openModal = () => {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  openTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });

  // Modal Form Submit (Delivers Real Email to Samarpreet)
  const modalForm = modal.querySelector('#projectBriefForm');
  if (modalForm) {
    modalForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = modalForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Sending to SRVON Studios...';
      submitBtn.disabled = true;

      const name = document.getElementById('modal-client-name')?.value || 'Client';
      const email = document.getElementById('modal-client-email')?.value || '';
      const service = document.getElementById('modal-service-type')?.value || 'Custom AI Production';
      const notes = document.getElementById('modal-client-notes')?.value || '';

      try {
        const response = await fetch("https://formsubmit.co/ajax/Samar@srvonstudios.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            _subject: `New Project Inquiry: ${name} (${service})`,
            name: name,
            email: email,
            service: service,
            brief: notes,
            _template: "table"
          })
        });

        const data = await response.json();
        
        modalForm.innerHTML = `
          <div style="text-align: center; padding: 40px 10px;">
            <div style="width: 64px; height: 64px; border-radius: 50%; background: rgba(255, 30, 39, 0.15); border: 1px solid #FF1E27; color: #FF1E27; display: flex; align-items: center; justify-content: center; font-size: 30px; margin: 0 auto 20px; box-shadow: 0 0 25px rgba(255, 30, 39, 0.3);">✓</div>
            <h3 style="font-size: 1.65rem; margin-bottom: 12px; color: #fff;">Brief Delivered!</h3>
            <p style="color: #9E9EAC; font-size: 1rem; line-height: 1.6; max-width: 440px; margin: 0 auto 20px;">
              Your message has been sent directly to <strong style="color:#fff;">contact@srvonstudios.com</strong>.
            </p>
            <p style="color: #626270; font-size: 0.85rem; margin-bottom: 24px;">
              (If this is the first submission, FormSubmit sends a 1-click activation link to your inbox).
            </p>
            <button type="button" class="btn btn-secondary" onclick="document.getElementById('projectModal').classList.remove('active'); document.body.style.overflow='';" style="margin-top: 10px;">Close Window</button>
          </div>
        `;
      } catch (err) {
        console.error("Form submission error:", err);
        // Fallback gracefully so user can mailto directly
        modalForm.innerHTML = `
          <div style="text-align: center; padding: 35px 10px;">
            <h3 style="font-size: 1.4rem; margin-bottom: 10px; color: #fff;">Connect Directly</h3>
            <p style="color: #9E9EAC; font-size: 0.95rem; margin-bottom: 20px;">You can email SRVON Studios directly with your pre-filled brief:</p>
            <a href="mailto:contact@srvonstudios.com?subject=Project%20Inquiry%20from%20${encodeURIComponent(name)}&body=Name:%20${encodeURIComponent(name)}%0AEmail:%20${encodeURIComponent(email)}%0AService:%20${encodeURIComponent(service)}%0ABrief:%20${encodeURIComponent(notes)}" class="btn btn-primary" style="margin-bottom: 16px;">
              Open in Mail Client ↗
            </a>
          </div>
        `;
      }
    });
  }
}

// Custom Interactive Select (Black text in dropdown, Blood-Red hover/pointer bar)
function initCustomSelects() {
  const selects = document.querySelectorAll('.form-select');
  selects.forEach(select => {
    if (select.closest('.custom-select-wrapper')) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'custom-select-wrapper';
    select.parentNode.insertBefore(wrapper, select);

    select.style.display = 'none';
    wrapper.appendChild(select);

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'custom-select-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    const selectedOption = select.options[select.selectedIndex] || select.options[0];
    trigger.textContent = selectedOption ? selectedOption.textContent : 'Select Production Service';
    wrapper.appendChild(trigger);

    const menu = document.createElement('div');
    menu.className = 'custom-select-menu';
    menu.setAttribute('role', 'listbox');

    Array.from(select.options).forEach((opt, idx) => {
      const optionEl = document.createElement('div');
      optionEl.className = 'custom-select-option' + (idx === select.selectedIndex ? ' is-selected' : '');
      optionEl.setAttribute('role', 'option');
      optionEl.setAttribute('data-value', opt.value);
      optionEl.textContent = opt.textContent;

      optionEl.addEventListener('click', () => {
        select.selectedIndex = idx;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        trigger.textContent = opt.textContent;
        wrapper.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
        menu.querySelectorAll('.custom-select-option').forEach(o => o.classList.remove('is-selected'));
        optionEl.classList.add('is-selected');
      });

      menu.appendChild(optionEl);
    });

    wrapper.appendChild(menu);

    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = wrapper.classList.contains('open');
      document.querySelectorAll('.custom-select-wrapper.open').forEach(w => {
        w.classList.remove('open');
        w.querySelector('.custom-select-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        wrapper.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-select-wrapper')) {
      document.querySelectorAll('.custom-select-wrapper.open').forEach(w => {
        w.classList.remove('open');
        w.querySelector('.custom-select-trigger')?.setAttribute('aria-expanded', 'false');
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.custom-select-wrapper.open').forEach(w => {
        w.classList.remove('open');
        w.querySelector('.custom-select-trigger')?.setAttribute('aria-expanded', 'false');
      });
    }
  });
}

// 4. Portfolio Filter Grid on Work Page
function initWorkFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');
  if (!filterBtns.length || !portfolioCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const wasActive = btn.classList.contains('active');
      filterBtns.forEach(b => b.classList.remove('active'));

      const filterValue = wasActive ? 'all' : (btn.getAttribute('data-filter') || 'all');
      if (!wasActive) {
        btn.classList.add('active');
      }

      portfolioCards.forEach(card => {
        const category = card.getAttribute('data-category') || '';
        const matches = filterValue === 'all' || category === filterValue || category.includes(filterValue);
        card.classList.toggle('is-filtered-out', !matches);
        if (matches) {
          card.classList.add('is-revealed');
        }
      });
    });
  });
}

// 4b. Cinema Video Lightbox Player for Work Archive
function initWorkVideoPlayer() {
  const modal = document.getElementById('videoPlayerModal');
  const video = document.getElementById('workVideoPlayer');
  const stage = document.getElementById('video-modal-stage');
  const titleEl = document.getElementById('video-modal-title');
  const tagEl = document.getElementById('video-modal-tag');
  const durationEl = document.getElementById('video-modal-duration');
  const descEl = document.getElementById('video-modal-desc');
  const closeBtn = modal?.querySelector('.video-modal-close');
  const prevBtn = document.getElementById('videoPrevBtn');
  const nextBtn = document.getElementById('videoNextBtn');
  const cards = Array.from(document.querySelectorAll('.portfolio-card[data-video]'));

  if (!modal || !video || !cards.length) return;

  let activeCard = null;

  const getVisibleCards = () =>
    cards.filter(card => !card.classList.contains('is-filtered-out'));

  const openVideoCard = (card) => {
    activeCard = card;
    const src = card.getAttribute('data-video') || '';
    const poster = card.getAttribute('data-poster') || '';
    const title = card.getAttribute('data-title') || '';
    const tag = card.getAttribute('data-tag') || 'WORK SHOWCASE';
    const duration = card.getAttribute('data-duration') || '';
    const aspect = card.getAttribute('data-aspect') || '16/9';
    const orientation = card.getAttribute('data-orientation') || 'landscape';
    const description = card.getAttribute('data-description') || '';

    if (titleEl) titleEl.textContent = title;
    if (tagEl) tagEl.textContent = tag;
    if (durationEl) durationEl.textContent = duration;
    if (descEl) descEl.textContent = description;

    if (stage) {
      stage.classList.toggle('is-portrait', orientation === 'portrait');
      stage.classList.toggle('is-widescreen', aspect === '992/432');
    }

    video.pause();
    video.poster = poster;
    video.src = src;
    video.load();

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  };

  const closeVideoModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    video.pause();
    video.removeAttribute('src');
    video.load();
    activeCard = null;
  };

  const stepVideo = (delta) => {
    const visible = getVisibleCards();
    if (!visible.length) return;
    const currentIndex = activeCard ? visible.indexOf(activeCard) : 0;
    const nextIndex = (Math.max(currentIndex, 0) + delta + visible.length) % visible.length;
    openVideoCard(visible[nextIndex]);
  };

  cards.forEach(card => {
    card.addEventListener('click', () => openVideoCard(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openVideoCard(card);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeVideoModal);
  if (prevBtn) prevBtn.addEventListener('click', () => stepVideo(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepVideo(1));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeVideoModal();
  });

  window.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeVideoModal();
    if (e.key === 'ArrowLeft') stepVideo(-1);
    if (e.key === 'ArrowRight') stepVideo(1);
  });
}

// 5. Animated Counter for Homepage Stats
function initStatsCounter() {
  const statCards = document.querySelectorAll('.stat-card');
  if (!statCards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const valueElem = entry.target.querySelector('.stat-value');
        if (valueElem && !entry.target.dataset.counted) {
          entry.target.dataset.counted = "true";
          const rawText = valueElem.innerText.trim();
          
          if (rawText.includes('%')) {
            const targetNum = parseInt(rawText, 10);
            animateNumber(valueElem, targetNum, '%');
          } else if (rawText.includes('48')) {
            animateNumber(valueElem, 48, '');
          }
        }
      }
    });
  }, { threshold: 0.3 });

  statCards.forEach(card => observer.observe(card));
}

function animateNumber(element, target, suffix = '') {
  let current = 0;
  const increment = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.innerText = `${current}${suffix}`;
  }, 25);
}

// 6. Direct Fast Contact Form on Contact Page (Sends Real Email)
function initContactForms() {
  const contactForm = document.getElementById('directContactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Sending to SRVON Studios...';
    btn.disabled = true;

    const name = contactForm.querySelector('[name="client_name"]')?.value || 'Inquirer';
    const email = contactForm.querySelector('[name="client_email"]')?.value || '';
    const message = contactForm.querySelector('[name="client_message"]')?.value || '';

    try {
      const response = await fetch("https://formsubmit.co/ajax/contact@srvonstudios.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          _subject: `Direct Contact Note from ${name}`,
          name: name,
          email: email,
          message: message,
          _template: "table"
        })
      });

      const data = await response.json();

      const formContainer = contactForm.parentElement;
      formContainer.innerHTML = `
        <div style="background: rgba(14, 14, 18, 0.95); border: 1px solid rgba(255, 30, 39, 0.45); border-radius: 20px; padding: 40px; text-align: center; box-shadow: 0 0 35px rgba(255, 30, 39, 0.2);">
          <div style="width: 58px; height: 58px; border-radius: 50%; background: rgba(255, 30, 39, 0.15); border: 1px solid #FF1E27; color: #FF1E27; display: flex; align-items: center; justify-content: center; font-size: 26px; margin: 0 auto 16px;">✓</div>
          <h3 style="font-size: 1.5rem; color: #fff; margin-bottom: 8px;">Direct Message Delivered</h3>
          <p style="color: #9E9EAC; font-size: 0.96rem; line-height: 1.6; margin-bottom: 12px;">
            Your inquiry has been sent to <strong style="color: #fff;">contact@srvonstudios.com</strong>.
          </p>
          <p style="color: #626270; font-size: 0.84rem;">SRVON Studios will review and follow up with you directly.</p>
        </div>
      `;
    } catch (err) {
      console.error("Direct form error:", err);
      const formContainer = contactForm.parentElement;
      formContainer.innerHTML = `
        <div style="background: rgba(14, 14, 18, 0.95); border: 1px solid rgba(255, 30, 39, 0.45); border-radius: 20px; padding: 30px; text-align: center;">
          <h3 style="font-size: 1.3rem; color: #fff; margin-bottom: 12px;">Send Directly via Mail</h3>
          <a href="mailto:contact@srvonstudios.com?subject=Note%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(message)}" class="btn btn-primary">
            Send via Mail App ↗
          </a>
        </div>
      `;
    }
  });

  // Services Inline Production Inquiry Form (Sends Real Email)
  const servicesInlineForm = document.getElementById('servicesInlineBriefForm');
  if (servicesInlineForm) {
    servicesInlineForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = servicesInlineForm.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = 'Submitting Production Brief...';
      btn.disabled = true;

      const name = servicesInlineForm.querySelector('[name="name"]')?.value || 'Client';
      const email = servicesInlineForm.querySelector('[name="email"]')?.value || '';
      const service = servicesInlineForm.querySelector('[name="service"]')?.value || '';
      const brief = servicesInlineForm.querySelector('[name="brief"]')?.value || '';

      try {
        await fetch("https://formsubmit.co/ajax/contact@srvonstudios.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            _subject: `Services Production Inquiry from ${name} [${service}]`,
            name: name,
            email: email,
            service: service,
            brief: brief,
            _template: "table"
          })
        });

        const formContainer = servicesInlineForm.parentElement;
        formContainer.innerHTML = `
          <div style="background: rgba(14, 14, 18, 0.95); border: 1px solid rgba(255, 0, 51, 0.45); border-radius: 20px; padding: 40px; text-align: center; box-shadow: 0 0 35px rgba(255, 0, 51, 0.2);">
            <div style="width: 58px; height: 58px; border-radius: 50%; background: rgba(255, 0, 51, 0.15); border: 1px solid #FF0033; color: #FF0033; display: flex; align-items: center; justify-content: center; font-size: 26px; margin: 0 auto 16px;">✓</div>
            <h3 style="font-size: 1.5rem; color: #fff; margin-bottom: 8px;">Production Brief Delivered</h3>
            <p style="color: #A0A0A0; font-size: 0.96rem; line-height: 1.6; margin-bottom: 12px;">
              Your inquiry has been sent to <strong style="color: #fff;">contact@srvonstudios.com</strong>.
            </p>
            <p style="color: #666672; font-size: 0.84rem;">Our directors will review your requirements and follow up with a tailored production path.</p>
          </div>
        `;
      } catch (err) {
        console.error("Services form error:", err);
        const formContainer = servicesInlineForm.parentElement;
        formContainer.innerHTML = `
          <div style="background: rgba(14, 14, 18, 0.95); border: 1px solid rgba(255, 0, 51, 0.45); border-radius: 20px; padding: 30px; text-align: center;">
            <h3 style="font-size: 1.3rem; color: #fff; margin-bottom: 12px;">Send Directly via Mail</h3>
            <a href="mailto:contact@srvonstudios.com?subject=Brief%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(brief)}" class="btn btn-primary">
              Send via Mail App ↗
            </a>
          </div>
        `;
      }
    });
  }
}

// 7. Scroll-Triggered Reveal Animations
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (!revealElements.length) return;

  // If on mobile / small screen or reduced motion, reveal immediately so content is never blank
  if (window.innerWidth <= 768 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealElements.forEach(el => el.classList.add('is-revealed'));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px 60px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

// 8. Interactive Cursor Spotlight (Atmospheric Torch Effect)
function initCursorSpotlight() {
  if (window.innerWidth < 1024) return; // Skip on mobile/tablets

  let spotlight = document.querySelector('.cursor-spotlight');
  if (!spotlight) {
    spotlight = document.createElement('div');
    spotlight.className = 'cursor-spotlight';
    document.body.appendChild(spotlight);
  }

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;
  let isMoving = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!isMoving) {
      spotlight.style.opacity = '1';
      isMoving = true;
    }
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    spotlight.style.opacity = '0';
  });

  function renderSpotlight() {
    currentX += (mouseX - currentX) * 0.15;
    currentY += (mouseY - currentY) * 0.15;
    spotlight.style.left = `${currentX}px`;
    spotlight.style.top = `${currentY}px`;
    requestAnimationFrame(renderSpotlight);
  }

  requestAnimationFrame(renderSpotlight);
}

// 9. Card 3D Perspective Tilt on Mouse Movement
function initCard3DTilt() {
  if (window.innerWidth < 1024) return;

  const tiltCards = document.querySelectorAll('.portfolio-card, .team-card, .glass-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
