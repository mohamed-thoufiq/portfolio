  // ── CURSOR ──
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
  });
  function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();


  // ── HERO SLIDESHOW ──
  let heroIdx = 0;
  const heroSlides = document.querySelectorAll('.hero-img-slide');
  const heroCounter = document.getElementById('heroCounter');
  function nextHeroSlide() {
    heroSlides[heroIdx].classList.remove('active');
    heroIdx = (heroIdx + 1) % heroSlides.length;
    heroSlides[heroIdx].classList.add('active');
    heroCounter.textContent = '0' + (heroIdx + 1) + ' / 0' + heroSlides.length;
  }
  setInterval(nextHeroSlide, 5000);

  // ── ABOUT SLIDESHOW ──
  let aboutIdx = 0;
  const aboutSlides = document.querySelectorAll('.about-img-slide');
  const aboutDots = document.querySelectorAll('.adot');
  function nextAboutSlide() {
    aboutSlides[aboutIdx].classList.remove('active');
    aboutDots[aboutIdx].style.cssText = 'width:8px;height:2px;background:var(--dim)';
    aboutIdx = (aboutIdx + 1) % aboutSlides.length;
    aboutSlides[aboutIdx].classList.add('active');
    aboutDots[aboutIdx].style.cssText = 'width:24px;height:2px;background:var(--accent)';
  }
  setInterval(nextAboutSlide, 4000);

  // ── PROJECTS SCROLL-LOCK (directional flow) ──
  const projWrap = document.getElementById('projStickyWrap');
  const projVisuals = document.querySelectorAll('.project-visual');
  const projEntries = document.querySelectorAll('.project-entry');
  const progressBar = document.getElementById('projProgressBar');
  const projPagination = document.getElementById('projPagination');
  const projCount = document.getElementById('projCount');
  let currentProj = 0;

  function setSlide(els, idx, dir) {
    // dir: 'forward' = scrolling down, 'backward' = scrolling up
    const exitClass  = dir === 'forward' ? 'exit-forward' : 'exit-backward';
    const enterClass = dir === 'forward' ? 'exit-backward' : 'exit-forward';
    els.forEach((el, i) => {
      el.classList.remove('active', 'exit-forward', 'exit-backward');
      if (i === idx) {
        // force enter position before activating
        el.classList.add(enterClass);
        requestAnimationFrame(() => {
          el.classList.remove(enterClass);
          el.classList.add('active');
        });
      } else if (i < idx) {
        el.classList.add('exit-forward');
      } else {
        el.classList.add('exit-backward');
      }
    });
  }

  function updateProject(idx) {
    if (idx === currentProj) return;
    const dir = idx > currentProj ? 'forward' : 'backward';
    // Projects: text (left panel) slides left↔right, visual (right panel) slides right↔left
    setSlide(projEntries, idx, dir);
    setSlide(projVisuals, idx, dir);
    currentProj = idx;
    const num = '0' + (currentProj + 1) + ' / 0' + projEntries.length;
    projPagination.textContent = num;
    projCount.textContent = num;
  }

  function onScroll() {
    const rect = projWrap.getBoundingClientRect();
    const total = projWrap.offsetHeight - window.innerHeight;
    const scrolled = -rect.top;
    const progress = Math.max(0, Math.min(1, scrolled / total));
    progressBar.style.height = (progress * 100) + '%';
    const projIdx = Math.min(projEntries.length - 1, Math.floor(progress * projEntries.length));
    updateProject(projIdx);
  }

  // ── EXPERIENCE SCROLL-LOCK (directional flow — opposite to projects) ──
  const expWrap = document.getElementById('expStickyWrap');
  const expVisuals = document.querySelectorAll('.exp-visual-slide');
  const expEntries = document.querySelectorAll('.exp-entry');
  const expProgressBar = document.getElementById('expProgressBar');
  const expPagination = document.getElementById('expPagination');
  const expCount = document.getElementById('expCount');
  const expDotEls = document.querySelectorAll('.exp-timeline-dot');
  let currentExp = 0;

  function setExpSlide(els, idx, dir) {
    const exitClass  = dir === 'forward' ? 'exit-forward' : 'exit-backward';
    const enterClass = dir === 'forward' ? 'exit-backward' : 'exit-forward';
    els.forEach((el, i) => {
      el.classList.remove('active', 'exit-forward', 'exit-backward');
      if (i === idx) {
        el.classList.add(enterClass);
        requestAnimationFrame(() => {
          el.classList.remove(enterClass);
          el.classList.add('active');
        });
      } else if (i < idx) {
        el.classList.add('exit-forward');
      } else {
        el.classList.add('exit-backward');
      }
    });
  }

  function updateExp(idx) {
    if (idx === currentExp) return;
    const dir = idx > currentExp ? 'forward' : 'backward';
    // Experience: visual (left panel) slides right↔left, text (right panel) slides left↔right
    setExpSlide(expVisuals, idx, dir);
    setExpSlide(expEntries, idx, dir);
    expDotEls[currentExp].classList.remove('active');
    currentExp = idx;
    expDotEls[currentExp].classList.add('active');
    const num = '0' + (currentExp + 1) + ' / 03';
    expPagination.textContent = num;
    expCount.textContent = num;
  }

  function onExpScroll() {
    const rect = expWrap.getBoundingClientRect();
    const total = expWrap.offsetHeight - window.innerHeight;
    const scrolled = -rect.top;
    const progress = Math.max(0, Math.min(1, scrolled / total));
    expProgressBar.style.height = (progress * 100) + '%';
    const expIdx = Math.min(2, Math.floor(progress * 3));
    updateExp(expIdx);
  }

  // ── REVEAL ON SCROLL ──
  const reveals = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.15 });
  reveals.forEach(r => revealObs.observe(r));

  // ── ACTIVE NAV ──
  const sections = ['home','about','skills','projects','experience','contact'];
  const navLinks = document.querySelectorAll('.nav-links a');
  const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const link = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { threshold: 0.3 });
  sections.forEach(s => {
    const el = document.getElementById(s);
    if (el) sectionObs.observe(el);
  });

  // ── RESUME MODAL ──
  const modal = document.getElementById('resumeModal');
  document.getElementById('resumeBtn').addEventListener('click', e => {
    e.preventDefault(); modal.classList.add('open');
  });
  document.getElementById('modalClose').addEventListener('click', () => {
    modal.classList.remove('open');
  });
  modal.addEventListener('click', e => {
    if (e.target === modal) modal.classList.remove('open');
  });

  // ── FORM LABEL FLOAT ──
  document.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('input', () => {
      input.closest('.form-group').classList.toggle('filled', input.value.length > 0);
    });
  });


  // ── MOBILE NAV ──
  const mobHamburger = document.getElementById('mobHamburger');
  const mobDrawer = document.getElementById('mob-drawer');
  const mobDrawerLinks = mobDrawer.querySelectorAll('a');
  const mobResumeBtn = document.getElementById('mobResumeBtn');

  mobHamburger.addEventListener('click', () => {
    mobHamburger.classList.toggle('open');
    mobDrawer.classList.toggle('open');
  });
  mobDrawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobHamburger.classList.remove('open');
      mobDrawer.classList.remove('open');
    });
  });
  mobResumeBtn.addEventListener('click', () => {
    document.getElementById('resumeModal').classList.add('open');
  });

  // active link sync for mobile drawer
  const mobSectionObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        mobDrawerLinks.forEach(l => l.classList.remove('active'));
        const link = mobDrawer.querySelector(`a[data-label="${e.target.id.toUpperCase()}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { threshold: 0.3 });
  sections.forEach(s => {
    const el = document.getElementById(s);
    if (el) mobSectionObs.observe(el);
  });

  // Disable sticky scroll logic on mobile (projects & experience shown as stacked)
  function isMobile() { return window.innerWidth <= 768; }
  const _origOnScroll = onScroll;
  const _origOnExpScroll = onExpScroll;
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('scroll', onExpScroll);
  window.addEventListener('scroll', () => {
    if (!isMobile()) { _origOnScroll(); _origOnExpScroll(); }
  }, { passive: true });

  // ── FORM SUBMIT (Web3Forms AJAX Integration) ──
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.querySelector('.form-submit');

    // Disable button and show sending state
    btn.disabled = true;
    btn.textContent = 'SENDING MESSAGE...';
    btn.style.background = 'var(--dim)';
    btn.style.color = 'var(--grey)';

    const formData = new FormData(contactForm);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: json
    })
    .then(async (response) => {
      let jsonRes = await response.json();
      if (response.status === 200) {
        // Save message locally to demonstrate data flow
        const messages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
        messages.push({
          name: object.name,
          email: object.email,
          message: object.message,
          date: new Date().toISOString()
        });
        localStorage.setItem('contact_messages', JSON.stringify(messages));

        // Clear form
        contactForm.reset();
        document.querySelectorAll('.form-group').forEach(group => group.classList.remove('filled'));

        btn.textContent = 'MESSAGE SENT ✓';
        btn.style.background = 'var(--white)';
        btn.style.color = '#000';
      } else {
        throw new Error(jsonRes.message || 'Submission failed');
      }
    })
    .catch(error => {
      btn.textContent = 'SUBMISSION FAILED ✕';
      btn.style.background = 'var(--accent2)';
      btn.style.color = '#fff';
      console.error('Error submitting form:', error);
    })
    .finally(() => {
      btn.disabled = false;
      setTimeout(() => {
        btn.textContent = 'SEND MESSAGE →';
        btn.style.background = 'var(--accent)';
        btn.style.color = '#000';
      }, 3000);
    });
  });
