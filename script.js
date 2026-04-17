/* ============================================================
   Push Digital || EL — Static HTML version
   All GSAP animations, Lenis smooth scroll, scroll spy,
   cursor effects, and interactivity converted from Home.jsx
   ============================================================ */

gsap.registerPlugin(ScrollTrigger);

// ---- Section → nav label mapping ----
const NAV_SECTIONS = [
  { id: 'hero',           label: 'Home' },
  { id: 'about',          label: 'About' },
  { id: 'capabilities',   label: 'Capabilities' },
  { id: 'infrastructure', label: 'Infrastructure' },
  { id: 'process',        label: 'Process' },
  { id: 'applications',   label: 'Applications' },
  { id: 'benefits',       label: 'Benefits' },
  { id: 'contact',        label: 'Contact' },
];

let lenis = null;
let spyLock = false;
let activeSection = 'hero';

// Reads real navbar height
const navOffset = () => -(document.querySelector('.nav')?.offsetHeight ?? 10);

// ---- Helper: set active link ----
function setActive(sectionId) {
  activeSection = sectionId;
  // Nav links
  document.querySelectorAll('.nav_links a[data-section]').forEach(a => {
    a.classList.toggle('active', a.dataset.section === sectionId);
  });
  // Footer links
  document.querySelectorAll('.footer_links_grid a[data-section]').forEach(a => {
    a.classList.toggle('active', a.dataset.section === sectionId);
  });
}

// ============================================================
// PAGE LOADER
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.overflow = 'hidden';
  const pct = { val: 0 };
  const tl = gsap.timeline();
  tl
    .fromTo('#__loader__ .loader_logo',
      { autoAlpha: 0, y: 28 },
      { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out' }
    )
    .fromTo('#__loader__ .loader_tagline',
      { autoAlpha: 0, y: 12 },
      { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo('#__loader__ .loader_bar_inner',
      { scaleX: 0, transformOrigin: 'left center' },
      { scaleX: 1, duration: 1.5, ease: 'power2.inOut' },
      '-=0.3'
    )
    .add(() => {
      gsap.to(pct, {
        val: 100, duration: 1.5, ease: 'power2.inOut',
        onUpdate: () => {
          const el = document.querySelector('#__loader__ .loader_percent');
          if (el) el.textContent = Math.round(pct.val) + '%';
        }
      });
    }, '<')
    .to('#__loader__', { yPercent: -100, duration: 0.9, ease: 'power4.inOut', delay: 0.3 })
    .call(() => {
      document.body.style.overflow = '';
      document.getElementById('__loader__')?.remove();
    });
});

// ============================================================
// MAIN INIT — runs after DOM ready
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('mainRef');
  if (!el) return;

  // ============ LENIS ULTRA-SMOOTH SCROLL ============
  lenis = new Lenis({
    duration: 1.8,
    easing: (t) => 1 - Math.pow(1 - t, 5),
    lerp: 0.06,
    smoothWheel: true,
    smoothTouch: true,
    wheelMultiplier: 1.2,
    touchMultiplier: 1.8,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // ============ SCROLL SPY ============
  const updateSpy = (e) => {
    if (spyLock) return;
    // Lenis CDN may use 'scroll', 'animatedScroll', or neither
    const scroll = (e && (e.scroll ?? e.animatedScroll)) ?? window.scrollY ?? 0;
    const navH = document.querySelector('.nav')?.offsetHeight ?? 1;
    const triggerOffset = navH + window.innerHeight * 0.25;
    let current = NAV_SECTIONS[0].id;
    NAV_SECTIONS.forEach(({ id }) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      const sectionTop = sec.getBoundingClientRect().top + scroll;
      if (scroll + triggerOffset >= sectionTop) current = id;
    });
    setActive(current);
  };
  lenis.on('scroll', updateSpy);
  updateSpy({});

  // ============ NAV LINK CLICKS ============
  document.querySelectorAll('.nav_links a[data-section], .footer_links_grid a[data-section]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const id = link.dataset.section;
      // Close mobile menu
      document.getElementById('navLinks')?.classList.remove('open');
      document.getElementById('hamburgerBtn')?.classList.remove('open');
      document.getElementById('navOverlay')?.classList.remove('open');

      setActive(id);
      spyLock = true;
      lenis.scrollTo(`#${id}`, {
        offset: navOffset(),
        duration: 1.2,
        onComplete: () => { spyLock = false; }
      });
    });
  });

  // ============ LOGO CLICK → scroll to top ============
  document.getElementById('navLogoBtn')?.addEventListener('click', () => {
    lenis.scrollTo('#hero', { offset: navOffset(), duration: 1.6 });
  });

  // ============ HERO BUTTON CLICKS ============
  document.getElementById('heroStartBtn')?.addEventListener('click', () => {
    lenis.scrollTo('#contact', { offset: navOffset(), duration: 1.5 });
  });
  document.getElementById('heroExploreBtn')?.addEventListener('click', () => {
    lenis.scrollTo('#about', { offset: navOffset(), duration: 1.5 });
  });

  // ============ HAMBURGER MENU ============
  const hamburger = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');
  const overlay = document.getElementById('navOverlay');

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    overlay.classList.toggle('open');
  });
  overlay?.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    overlay.classList.remove('open');
  });

  // ============ HIDE ELEMENTS BEFORE ANIMATING ============
  gsap.set(el.querySelectorAll('.big_text, .small_text, .items p, .hero_button button'), { autoAlpha: 0 });
  gsap.set(el.querySelectorAll('.center h2, .center p, .what_we_do > p, .what_we, .dialoge > p:first-child, .dialoge > p:nth-child(2), .dialoge > div > div > div, .line > p, .rounded, .weserve > p, .serve_flex > div, .why_title, .why_card, .faq_tag, .faq_title, .faq_item, .cta_title, .cta_buttons, .footer_col, .footer_bottom'), { autoAlpha: 0 });

  // ============ HERO ENTRANCE ============
  gsap.set('.big_text', { y: 60 });
  gsap.set('.small_text', { y: 40 });
  gsap.set('.items p', { y: 30 });
  gsap.set('.hero_button button', { y: 20 });

  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.2 });
  heroTl
    .to('.big_text', { autoAlpha: 1, y: 0, duration: 1 })
    .to('.small_text', { autoAlpha: 1, y: 0, duration: 0.8 }, '-=0.5')
    .to('.items p', { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.15 }, '-=0.4')
    .to('.hero_button button', { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.2 }, '-=0.3');

  // ============ HERO PARALLAX FADE ON SCROLL ============
  gsap.to('.hero-inner', {
    y: -80, autoAlpha: 0, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: '60% top', end: 'bottom top', scrub: true }
  });

  // ============ ABOUT VIDEO PARALLAX ============
  gsap.fromTo('.about_vid video',
    { scale: 0.88, autoAlpha: 0, y: 60 },
    {
      scale: 1, autoAlpha: 1, y: 0, duration: 1.4, ease: 'power2.out',
      scrollTrigger: { trigger: '.about', start: 'top 80%', toggleActions: 'play none none reverse' }
    }
  );
  gsap.to('.about_vid video', {
    y: -40, ease: 'none',
    scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true }
  });

  // ============ ABOUT TEXT ============
  gsap.fromTo('.center h2',
    { autoAlpha: 0, y: 50, scale: 0.95 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: 'power2.out', scrollTrigger: { trigger: '.center', start: 'top 80%', toggleActions: 'play none none reverse' } }
  );
  gsap.fromTo('.center p',
    { autoAlpha: 0, y: 30 },
    { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.25, ease: 'power2.out', scrollTrigger: { trigger: '.center', start: 'top 75%', toggleActions: 'play none none reverse' } }
  );

  // ============ WHAT WE DO — TITLE ============
  gsap.fromTo('.what_we_do > p',
    { autoAlpha: 0, y: 50, scale: 0.9 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.what_we_do', start: 'top 80%', toggleActions: 'play none none reverse' } }
  );

  // ============ WHAT WE DO — CARDS ============
  gsap.fromTo('.what_we',
    { autoAlpha: 0, y: 70, rotationX: 15 },
    { autoAlpha: 1, y: 0, rotationX: 0, duration: 0.8, stagger: 0.18, ease: 'power3.out', clearProps: 'transform', scrollTrigger: { trigger: '.we_flex', start: 'top 85%', toggleActions: 'play none none reverse' } }
  );

  // ============ INFRASTRUCTURE HEADING ============
  gsap.fromTo('.dialoge > p:first-child',
    { autoAlpha: 0, y: 40, letterSpacing: '8px' },
    { autoAlpha: 1, y: 0, letterSpacing: '0px', duration: 1, ease: 'power2.out', scrollTrigger: { trigger: '.advance_infra', start: 'top 80%', toggleActions: 'play none none reverse' } }
  );
  gsap.fromTo('.dialoge > p:nth-child(2)',
    { autoAlpha: 0, y: 25 },
    { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: '.advance_infra', start: 'top 75%', toggleActions: 'play none none reverse' } }
  );

  // ============ INFRASTRUCTURE CARDS ============
  gsap.fromTo('.dialoge > div > div > div',
    { autoAlpha: 0, scale: 0.8, y: 40 },
    { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'back.out(1.5)', clearProps: 'transform', scrollTrigger: { trigger: '.dialoge > div', start: 'top 80%', toggleActions: 'play none none reverse' } }
  );

  // ============ IDEA VIDEO PARALLAX ============
  gsap.to('.idea_vid video', {
    y: -30, ease: 'none',
    scrollTrigger: { trigger: '.market', start: 'top bottom', end: 'bottom top', scrub: true }
  });

  // ============ TIMELINE HEADING ============
  gsap.fromTo('.line > p',
    { autoAlpha: 0, y: 40, scale: 0.95 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: 'power2.out', scrollTrigger: { trigger: '.line', start: 'top 80%', toggleActions: 'play none none reverse' } }
  );

  // ============ TIMELINE CIRCLES ============
  gsap.fromTo('.rounded',
    { autoAlpha: 0, scale: 0, rotation: -180 },
    { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.6, stagger: 0.12, ease: 'back.out(2)', clearProps: 'transform', scrollTrigger: { trigger: '.line > div', start: 'top 80%', toggleActions: 'play none none reverse' } }
  );

  // ============ TIMELINE HR LINE DRAW ============
  gsap.fromTo('.market .line hr',
    { scaleX: 0, transformOrigin: 'left center' },
    { scaleX: 1, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.line > div', start: 'top 80%', toggleActions: 'play none none reverse' } }
  );

  // ============ INDUSTRIES TITLE ============
  gsap.fromTo('.weserve > p',
    { autoAlpha: 0, y: 50, scale: 0.9 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.weserve', start: 'top 80%', toggleActions: 'play none none reverse' } }
  );

  // ============ INDUSTRIES CARDS — LEFT/RIGHT ============
  el.querySelectorAll('.serve_flex > div').forEach((card, i) => {
    gsap.fromTo(card,
      { autoAlpha: 0, x: i % 2 === 0 ? -60 : 60 },
      { autoAlpha: 1, x: 0, duration: 0.7, ease: 'power2.out', clearProps: 'transform', scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none reverse' } }
    );
  });

  // ============ WHY CHOOSE US TITLE ============
  gsap.fromTo('.why_title',
    { autoAlpha: 0, y: 50, scale: 0.9 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.us', start: 'top 80%', toggleActions: 'play none none reverse' } }
  );

  // ============ WHY CARDS ============
  el.querySelectorAll('.why_card').forEach((card, i) => {
    const icon = card.querySelector('.why_ic');
    gsap.fromTo(card,
      { autoAlpha: 0, y: 60 },
      { autoAlpha: 1, y: 0, duration: 0.7, delay: i * 0.1, ease: 'power2.out', clearProps: 'transform', scrollTrigger: { trigger: '.why_grid', start: 'top 85%', toggleActions: 'play none none reverse' } }
    );
    if (icon) {
      gsap.fromTo(icon,
        { rotation: -90, scale: 0.5 },
        { rotation: 0, scale: 1, duration: 0.8, delay: i * 0.1, ease: 'back.out(1.7)', scrollTrigger: { trigger: '.why_grid', start: 'top 85%', toggleActions: 'play none none reverse' } }
      );
    }
  });

  // ============ VID SECTION PARALLAX ============
  gsap.to('.vid_section video', {
    y: -30, ease: 'none',
    scrollTrigger: { trigger: '.vid_section', start: 'top bottom', end: 'bottom top', scrub: true }
  });

  // ============ FAQ ============
  gsap.fromTo('.faq_tag',
    { autoAlpha: 0, y: 20, letterSpacing: '6px' },
    { autoAlpha: 1, y: 0, letterSpacing: '1.2px', duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: '.faq', start: 'top 80%', toggleActions: 'play none none reverse' } }
  );
  gsap.fromTo('.faq_title',
    { autoAlpha: 0, y: 30, scale: 0.95 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: '.faq', start: 'top 78%', toggleActions: 'play none none reverse' } }
  );
  el.querySelectorAll('.faq_item').forEach((item, i) => {
    gsap.fromTo(item,
      { autoAlpha: 0, x: -50, rotationY: -10 },
      { autoAlpha: 1, x: 0, rotationY: 0, duration: 0.6, delay: i * 0.1, ease: 'power2.out', clearProps: 'transform', scrollTrigger: { trigger: '.faq_list', start: 'top 85%', toggleActions: 'play none none reverse' } }
    );
  });

  // ============ CTA ============
  gsap.fromTo('.cta_title',
    { autoAlpha: 0, scale: 0.85, y: 30 },
    { autoAlpha: 1, scale: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.cta', start: 'top 80%', toggleActions: 'play none none reverse' } }
  );
  gsap.fromTo('.cta_buttons',
    { autoAlpha: 0, y: 30 },
    { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: '.cta', start: 'top 75%', toggleActions: 'play none none reverse' } }
  );
  gsap.fromTo('.cta_primary',
    { boxShadow: '0 0 20px rgba(0,212,255,0.3)' },
    { boxShadow: '0 0 40px rgba(0,212,255,0.6), 0 0 80px rgba(0,212,255,0.2)', duration: 1.5, repeat: -1, yoyo: true, ease: 'sine.inOut', scrollTrigger: { trigger: '.cta', start: 'top 70%', toggleActions: 'play pause resume pause' } }
  );

  // ============ FOOTER ============
  gsap.fromTo('.footer_col',
    { autoAlpha: 0, y: 80 },
    { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.2, ease: 'bounce.out', scrollTrigger: { trigger: '.footer', start: 'top 90%', toggleActions: 'play none none reverse' } }
  );
  gsap.fromTo('.footer_bottom',
    { autoAlpha: 0 },
    { autoAlpha: 1, duration: 0.8, delay: 0.6, ease: 'power2.out', scrollTrigger: { trigger: '.footer', start: 'top 90%', toggleActions: 'play none none reverse' } }
  );

  // ============ NAVBAR SCRUB ============
  gsap.to('.nav', {
    background: 'rgba(5, 8, 25, 0.97)',
    boxShadow: '0 8px 48px rgba(0,0,0,0.95), 0 0 80px rgba(0,212,255,0.04), inset 0 1px 0 rgba(255,255,255,0.04)',
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: '50% top', scrub: true }
  });

  // ============ CLIP-PATH CURTAIN REVEALS ============
  ['.what_we_do', '.advance_infra', '.serve', '.us'].forEach(sel => {
    gsap.fromTo(sel,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: sel, start: 'top 85%', toggleActions: 'play none none reverse' } }
    );
  });

  // ============ FOOTER HEADINGS SLIDE IN ============
  gsap.fromTo('.footer_head',
    { autoAlpha: 0, x: -30 },
    { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.15, ease: 'power2.out', scrollTrigger: { trigger: '.footer', start: 'top 90%', toggleActions: 'play none none reverse' } }
  );

  // ============ FOOTER CONTACT ROWS ============
  gsap.fromTo('.footer_contact_row',
    { autoAlpha: 0, x: -40 },
    { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out', scrollTrigger: { trigger: '.footer_contact', start: 'top 92%', toggleActions: 'play none none reverse' } }
  );

  // ============ FOOTER ABOUT PARA ============
  gsap.fromTo('.footer_about p',
    { autoAlpha: 0, y: 20 },
    { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: '.footer_about', start: 'top 92%', toggleActions: 'play none none reverse' } }
  );

  // ============ SERVE ICONS — ELASTIC POP ============
  gsap.fromTo('.serve_icon',
    { autoAlpha: 0, scale: 0, rotation: -30 },
    { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.7, stagger: 0.1, ease: 'back.out(2)', scrollTrigger: { trigger: '.serve_flex', start: 'top 88%', toggleActions: 'play none none reverse' } }
  );

  // ============ WHY ICON GLOW PULSE ============
  gsap.fromTo('.why_ic',
    { filter: 'drop-shadow(0 0 0px rgba(0,212,255,0))' },
    { filter: 'drop-shadow(0 0 12px rgba(0,212,255,0.6))', duration: 1.4, repeat: -1, yoyo: true, ease: 'sine.inOut', scrollTrigger: { trigger: '.why_grid', start: 'top 80%', toggleActions: 'play pause resume pause' } }
  );

  // ============ SCROLL PROGRESS BAR ============
  const progressBar = document.createElement('div');
  progressBar.id = '__scroll_progress__';
  progressBar.style.cssText = [
    'position:fixed', 'top:0', 'left:0', 'height:3px', 'width:0%',
    'background:linear-gradient(90deg,#00d4ff,#7b5eed,#00d4ff)',
    'background-size:200% auto',
    'z-index:9999', 'pointer-events:none',
    'box-shadow:0 0 12px rgba(0,212,255,0.8)',
    'border-radius:0 2px 2px 0',
    'transform-origin:left center',
  ].join(';');
  document.body.appendChild(progressBar);

  gsap.to(progressBar, {
    width: '100%', ease: 'none',
    scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.3 }
  });
  gsap.to(progressBar, {
    backgroundPosition: '200% center', duration: 3, repeat: -1, ease: 'none',
  });

  // ============ 3D TILT ON VIDEOS ============
  const aboutVid = el.querySelector('.about_vid');
  const vidSection = el.querySelector('.vid_section');
  const ideaVid = el.querySelector('.idea_vid');
  [aboutVid, vidSection, ideaVid].filter(Boolean).forEach(container => {
    const video = container.querySelector('video');
    if (!video) return;
    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const xPos = (e.clientX - rect.left) / rect.width - 0.5;
      const yPos = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(video, { rotateY: xPos * 20, rotateX: -yPos * 20, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
    });
    container.addEventListener('mouseleave', () => {
      gsap.to(video, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power2.out' });
    });
  });

  // ============ 3D TILT ON CAPABILITY CARDS ============
  el.querySelectorAll('.what_we').forEach(card => {
    card.style.transformStyle = 'preserve-3d';
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(card, { rotateY: x * 18, rotateX: -y * 18, scale: 1.04, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.5)' });
    });
  });

  // ============ 3D TILT ON INFRA CARDS ============
  el.querySelectorAll('.dialoge > div > div > div').forEach(card => {
    card.style.transformStyle = 'preserve-3d';
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(card, { rotateY: x * 14, rotateX: -y * 14, scale: 1.05, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    });
  });

  // ============ MAGNETIC BUTTONS ============
  el.querySelectorAll('.hero_button button, .cta_primary, .cta_secondary').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.38;
      const y = (e.clientY - r.top - r.height / 2) * 0.38;
      gsap.to(btn, { x, y, duration: 0.4, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' });
    });
  });

  // ============ NEON MOUSE FOLLOWER + SPARKLE TRAIL ============
  const isPointerDevice = window.matchMedia('(pointer: fine)').matches;
  if (isPointerDevice) {
    // Sparkle canvas
    const sparkCanvas = document.createElement('canvas');
    sparkCanvas.id = '__sparkle_canvas__';
    sparkCanvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:99997;';
    document.body.appendChild(sparkCanvas);

    // Cursor dot
    const cursorDot = document.createElement('div');
    cursorDot.id = '__cursor_dot__';
    cursorDot.style.cssText = [
      'position:fixed', 'width:13px', 'height:13px', 'border-radius:50%',
      'background:#00d4ff', 'pointer-events:none', 'z-index:99999',
      'top:0', 'left:0', 'transform:translate(-50%,-50%)',
      'box-shadow:0 0 10px #00d4ff,0 0 24px #00d4ff,0 0 45px rgba(0,212,255,0.55)',
      'mix-blend-mode:screen',
    ].join(';');
    document.body.appendChild(cursorDot);

    const sparkCtx = sparkCanvas.getContext('2d');
    const resizeSpark = () => { sparkCanvas.width = window.innerWidth; sparkCanvas.height = window.innerHeight; };
    resizeSpark();
    window.addEventListener('resize', resizeSpark);

    const SPARK_COLORS = ['#00d4ff', '#7b5eed', '#38bdf8', '#a78bfa', '#00ffee', '#60a5fa'];
    const sparks = [];

    class Spark {
      constructor(x, y, dx, dy) {
        this.x = x; this.y = y;
        this.vx = dx * 0.5 + (Math.random() - 0.5) * 2.5;
        this.vy = dy * 0.5 + (Math.random() - 0.5) * 2.5;
        this.life = 1;
        this.decay = 0.022 + Math.random() * 0.04;
        this.size = 0.6 + Math.random() * 2.2;
        this.color = SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];
        this.isLine = Math.random() > 0.35;
        this.angle = Math.atan2(dy, dx);
        this.lineLen = 4 + Math.random() * 12;
        this.glow = Math.random() > 0.5;
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        this.vx *= 0.93; this.vy *= 0.93;
        this.life -= this.decay;
      }
      draw(c) {
        if (this.life <= 0) return;
        c.save();
        c.globalAlpha = Math.pow(this.life, 1.5);
        c.shadowBlur = this.glow ? 10 : 4;
        c.shadowColor = this.color;
        if (this.isLine) {
          c.strokeStyle = this.color;
          c.lineWidth = this.size * 0.7;
          c.lineCap = 'round';
          c.beginPath();
          c.moveTo(this.x, this.y);
          c.lineTo(
            this.x - Math.cos(this.angle) * this.lineLen * this.life,
            this.y - Math.sin(this.angle) * this.lineLen * this.life
          );
          c.stroke();
        } else {
          c.fillStyle = this.color;
          c.beginPath();
          c.arc(this.x, this.y, this.size * this.life, 0, Math.PI * 2);
          c.fill();
        }
        c.restore();
      }
    }

    const setDotX = gsap.quickSetter(cursorDot, 'x', 'px');
    const setDotY = gsap.quickSetter(cursorDot, 'y', 'px');
    let prevX = -200, prevY = -200, curX = -200, curY = -200;

    window.addEventListener('mousemove', (e) => {
      prevX = curX; prevY = curY;
      curX = e.clientX; curY = e.clientY;
      const dx = curX - prevX, dy = curY - prevY;
      const speed = Math.sqrt(dx * dx + dy * dy);
      setDotX(curX); setDotY(curY);
      const count = Math.min(Math.ceil(speed * 0.25) + 1, 5);
      for (let i = 0; i < count; i++) sparks.push(new Spark(curX, curY, dx, dy));
    });

    gsap.ticker.add(() => {
      sparkCtx.clearRect(0, 0, sparkCanvas.width, sparkCanvas.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        sparks[i].update();
        sparks[i].draw(sparkCtx);
        if (sparks[i].life <= 0) sparks.splice(i, 1);
      }
    });
  }

});
