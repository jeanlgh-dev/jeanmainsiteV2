/* ═══════════════════════════════════════════════════════
   STUDIO WEB PREMIUM — script.js
   All effects: WebGL shader, Wave background, TextRotate
   projects, timeline, cursor, i18n, scroll reveals
═══════════════════════════════════════════════════════ */

'use strict';

/* ── i18n ────────────────────────────────────────────── */
const translations = {
  fr: {
    menu: 'MENU',
    contact_me: 'Me contacter',
    nav_services: 'Services',
    nav_projects: 'Réalisations',
    nav_process: 'Processus',
    nav_contact: 'Contact',
    tagline: 'Design. Code. Élégance.',
    hero_eyebrow: 'Création de sites web',
    hero_title_1: 'Haut de gamme',
    hero_title_2: 'pour commerces locaux.',
    hero_sub: 'Design moderne \u00a0·\u00a0 Rapidité \u00a0·\u00a0 SEO local \u00a0·\u00a0 Hébergement sécurisé',
    scroll: 'Défiler',
    services_title: 'Services & ',
    services_em: 'avantages',
    services_sub: 'Tout ce qu\'il faut pour rayonner en ligne — sans compromis.',
    what_i_do: 'Ce que je fais',
    s1_title: 'Site vitrine sur mesure',
    s1_desc: 'Conçu pour convertir vos visiteurs en clients. Identité unique, jamais un template.',
    s2_title: 'Responsive mobile parfait',
    s2_desc: 'Chaque écran, chaque appareil. Aucun compromis sur l\'expérience utilisateur.',
    s3_title: 'SEO local & Google Maps',
    s3_desc: 'Mots-clés locaux, balises optimisées, fiche Google My Business. Soyez trouvable.',
    s4_title: 'Formulaire de contact',
    s4_desc: 'Intégration Formspree — vos clients vous écrivent directement, sans friction.',
    s5_title: 'Hébergement GitHub + SSL',
    s5_desc: 'Gratuit, rapide, sécurisé. Votre site disponible partout dans le monde.',
    s6_title: 'Maintenance & suivi',
    s6_desc: 'Je reste disponible après la mise en ligne. Mises à jour, corrections, évolutions.',
    why_me: 'Pourquoi me choisir',
    w1_title: 'Rapidité d\'exécution',
    w1_desc: 'Livré en quelques jours, pas en semaines. Pas de lourdeur, juste du travail bien fait.',
    w2_title: 'Code propre & léger',
    w2_desc: 'Pas de CMS lourd. Du HTML/CSS/JS optimisé : performance max, zéro vulnérabilité.',
    w3_title: 'Design vraiment moderne',
    w3_desc: 'Inspiré des meilleures références mondiales. Pas un template — une création unique.',
    w4_title: 'Prix étudiants',
    w4_desc: 'Prestations haut de gamme à tarifs accessibles. Qualité maximale, investissement raisonnable.',
    badge_label: 'Sites livrés\nà temps',
    projects_title: 'Exemples de ',
    projects_em: 'réalisations',
    projects_sub: 'Des projets pensés pour performer et séduire.',
    current_project: 'Projet actuel',
    process_title: 'Le ',
    process_em: 'processus',
    process_sub: 'Quatre étapes, un résultat parfait.',
    t1_title: 'Rencontre',
    t1_desc: 'On discute de vos besoins, votre secteur, vos clients cibles. Pas de formulaire — une vraie conversation.',
    t2_title: 'Design',
    t2_desc: 'Maquette visuelle sur mesure. Vous validez l\'identité avant que la moindre ligne de code ne soit écrite.',
    t3_title: 'Développement',
    t3_desc: 'Code propre, optimisé, rapide. Chaque détail soigné, chaque pixel à sa place.',
    t4_title: 'Mise en ligne',
    t4_desc: 'Déploiement sur GitHub Pages avec SSL. Votre site est live, référencé, prêt à accueillir vos clients.',
    contact_title: 'Me ',
    contact_em: 'contacter',
    contact_sub: 'Un projet ? Une question ? Je réponds sous 24 h.',
    form_name: 'Votre nom',
    form_email: 'Votre email',
    form_business: 'Votre commerce',
    form_message: 'Votre message',
    send_message: 'Envoyer le message',
    form_success: 'Message envoyé — je vous réponds rapidement.',
    service_zone: 'Zone de service',
    response_time: 'Délai de réponse',
    response_time_val: 'Sous 24 heures',
    footer_copy: 'Design & développement artisanal',
  },
  en: {
    menu: 'MENU',
    contact_me: 'Contact me',
    nav_services: 'Services',
    nav_projects: 'Portfolio',
    nav_process: 'Process',
    nav_contact: 'Contact',
    tagline: 'Design. Code. Elegance.',
    hero_eyebrow: 'Web design studio',
    hero_title_1: 'Premium quality',
    hero_title_2: 'for local businesses.',
    hero_sub: 'Modern design \u00a0·\u00a0 Speed \u00a0·\u00a0 Local SEO \u00a0·\u00a0 Secure hosting',
    scroll: 'Scroll',
    services_title: 'Services & ',
    services_em: 'advantages',
    services_sub: 'Everything you need to shine online — no compromises.',
    what_i_do: 'What I do',
    s1_title: 'Custom showcase website',
    s1_desc: 'Designed to convert visitors into customers. Unique identity, never a template.',
    s2_title: 'Perfect mobile responsive',
    s2_desc: 'Every screen, every device. No compromises on user experience.',
    s3_title: 'Local SEO & Google Maps',
    s3_desc: 'Local keywords, optimised tags, Google My Business listing. Be found.',
    s4_title: 'Contact form',
    s4_desc: 'Formspree integration — your clients write directly to you, without friction.',
    s5_title: 'GitHub hosting + SSL',
    s5_desc: 'Free, fast, secure. Your website available worldwide.',
    s6_title: 'Maintenance & support',
    s6_desc: 'I stay available after launch. Updates, fixes, new features.',
    why_me: 'Why choose me',
    w1_title: 'Fast delivery',
    w1_desc: 'Delivered in days, not weeks. No bloat, just quality work.',
    w2_title: 'Clean & lightweight code',
    w2_desc: 'No heavy CMS. Optimised HTML/CSS/JS: max performance, zero vulnerability.',
    w3_title: 'Truly modern design',
    w3_desc: 'Inspired by the world\'s best references. Not a template — a unique creation.',
    w4_title: 'Student prices',
    w4_desc: 'Premium services at accessible rates. Maximum quality, reasonable investment.',
    badge_label: 'Sites delivered\non time',
    projects_title: 'Portfolio ',
    projects_em: 'showcase',
    projects_sub: 'Projects built to perform and impress.',
    current_project: 'Current project',
    process_title: 'The ',
    process_em: 'process',
    process_sub: 'Four steps, one perfect result.',
    t1_title: 'Discovery',
    t1_desc: 'We discuss your needs, your sector, your target customers. No form — a real conversation.',
    t2_title: 'Design',
    t2_desc: 'Custom visual mockup. You approve the identity before a single line of code is written.',
    t3_title: 'Development',
    t3_desc: 'Clean, optimised, fast code. Every detail crafted, every pixel in place.',
    t4_title: 'Launch',
    t4_desc: 'Deployment on GitHub Pages with SSL. Your site is live, indexed, ready to welcome clients.',
    contact_title: 'Get in ',
    contact_em: 'touch',
    contact_sub: 'A project? A question? I reply within 24 h.',
    form_name: 'Your name',
    form_email: 'Your email',
    form_business: 'Your business',
    form_message: 'Your message',
    send_message: 'Send message',
    form_success: 'Message sent — I\'ll reply shortly.',
    service_zone: 'Service area',
    response_time: 'Response time',
    response_time_val: 'Within 24 hours',
    footer_copy: 'Design & crafted development',
  }
};

let currentLang = 'fr';

function setLang(lang) {
  currentLang = lang;
  const t = translations[lang];

  // Update all [data-i18n] elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      el.innerHTML = t[key];
    }
  });

  // Update active lang button
  document.getElementById('btnFR').classList.toggle('active', lang === 'fr');
  document.getElementById('btnEN').classList.toggle('active', lang === 'en');

  // Update projects panel — re-apply current project in new language
  const p = PROJECTS[currentProject];
  if (p && projectRotateTitle) {
    projectRotateTitle.textContent = lang === 'fr' ? p.title_fr : p.title_en;
    projectRotateDesc.textContent  = lang === 'fr' ? p.desc_fr  : p.desc_en;
    projectMainImg.alt = lang === 'fr' ? p.title_fr : p.title_en;
  }
}

// Expose globally for inline onclick
window.setLang = setLang;

/* ── Loader ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    document.getElementById('year').textContent = new Date().getFullYear();
  }, 1600);
});

/* ── Custom Cursor ── */
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');
let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

(function animTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  cursorTrail.style.left = trailX + 'px';
  cursorTrail.style.top  = trailY + 'px';
  requestAnimationFrame(animTrail);
})();

document.querySelectorAll('a, button, input, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(2.2)';
    cursor.style.background = 'rgba(74,111,165,0.6)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    cursor.style.background = '';
  });
});

/* ── Header scroll ── */
const header = document.getElementById('header');
const logoSvg = document.getElementById('logoRotate');
let lastScroll = 0, logoAngle = 0;

window.addEventListener('scroll', () => {
  const st = window.scrollY;
  header.classList.toggle('scrolled', st > 40);
  const delta = st - lastScroll;
  logoAngle += delta * 0.08;
  logoSvg.style.transform = `rotate(${logoAngle}deg)`;
  lastScroll = st;

  updateTimeline();
  updateParallax();
});

/* ── Nav Toggle ── */
const navToggle  = document.getElementById('navToggle');
const navOverlay = document.getElementById('navOverlay');
let navOpen = false;

navToggle.addEventListener('click', () => {
  navOpen = !navOpen;
  navToggle.classList.toggle('active', navOpen);
  navOverlay.classList.toggle('open', navOpen);
  document.body.style.overflow = navOpen ? 'hidden' : '';
});

navOverlay.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navOpen = false;
    navToggle.classList.remove('active');
    navOverlay.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ── Parallax ── */
function updateParallax() {
  const sy = window.scrollY;
  document.querySelectorAll('.parallax-layer[data-speed]').forEach(layer => {
    const speed = parseFloat(layer.dataset.speed);
    layer.style.transform = `translateY(${sy * speed}px)`;
  });
}

/* ── Scroll Reveals ── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = parseInt(el.dataset.delay || 0);
      setTimeout(() => el.classList.add('visible'), delay);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal-block').forEach(el => revealObserver.observe(el));

/* ── Highlight title animation ── */
const highlightObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.highlight-word').forEach(w => {
        setTimeout(() => w.classList.add('animated'), 300);
      });
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.highlight-title').forEach(el => highlightObserver.observe(el));

/* ── Timeline Progress ── */
function updateTimeline() {
  const processSection = document.getElementById('process');
  const bar = document.getElementById('timelineProgress');
  if (!processSection || !bar) return;

  const rect = processSection.getBoundingClientRect();
  const sectionHeight = processSection.offsetHeight;
  const windowH = window.innerHeight;

  // Start animating when section enters view
  const start = rect.top - windowH * 0.8;
  const end   = rect.bottom - windowH * 0.2;
  const total = end - start;
  const progress = Math.max(0, Math.min(1, -start / total));

  bar.style.height = (progress * 100) + '%';

  // Activate dots
  const items = document.querySelectorAll('.timeline-item');
  items.forEach((item, i) => {
    const iRect = item.getBoundingClientRect();
    item.classList.toggle('active', iRect.top < windowH * 0.65);
  });
}

/* ══════════════════════════════════════════════════════
   PROJECTS — TextRotate effect
══════════════════════════════════════════════════════ */
const PROJECTS = [
  {
    id: 0,
    title_fr: 'Boulangerie Artisanale',
    title_en: 'Artisan Bakery',
    desc_fr: 'Site vitrine avec galerie produits et SEO local optimisé pour Arlon. Commandes en ligne intégrées dès le premier jour.',
    desc_en: 'Showcase site with product gallery and local SEO optimised for Arlon. Online orders integrated from day one.',
    tag: 'Arlon',
    img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 1,
    title_fr: 'Salon de Coiffure',
    title_en: 'Hair Salon',
    desc_fr: 'Réservation en ligne, galerie avant/après et formulaire de contact. Design épuré taillé pour Attert et environs.',
    desc_en: 'Online booking, before/after gallery and contact form. Clean design crafted for Attert and surroundings.',
    tag: 'Attert',
    img: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    title_fr: 'Restaurant Gastronomique',
    title_en: 'Fine Dining Restaurant',
    desc_fr: 'Menu digital, réservation table et fiche Google Maps. Une identité luxueuse pour le Luxembourg belge.',
    desc_en: 'Digital menu, table booking and Google Maps card. A luxury identity for the Belgian Luxembourg.',
    tag: 'Luxembourg belge',
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    title_fr: 'Menuiserie Locale',
    title_en: 'Local Joinery',
    desc_fr: 'Portfolio de réalisations, devis en ligne et SEO métier. Visibilité maximale dans la Province du Luxembourg.',
    desc_en: 'Project portfolio, online quote and trade SEO. Maximum visibility across Luxembourg Province.',
    tag: 'Province du Luxembourg',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&auto=format&fit=crop&q=80',
  },
];

let currentProject = 0;
let projectAutoTimer = null;
let isAnimatingProject = false;

const projectMainImg   = document.getElementById('projectMainImg');
const projectTag       = document.getElementById('projectTag');
const projectRotateTitle = document.getElementById('projectRotateTitle');
const projectRotateDesc  = document.getElementById('projectRotateDesc');
const projectDots      = document.getElementById('projectDots');
const imgFrame         = document.querySelector('.project-img-frame');

function renderCurrentProject(newIdx, dir) {
  const p = PROJECTS[newIdx !== undefined ? newIdx : currentProject];
  const isNew = newIdx !== undefined && newIdx !== currentProject;

  if (isNew && isAnimatingProject) return;
  if (isNew) {
    isAnimatingProject = true;
    currentProject = newIdx;

    // Animate out
    projectRotateTitle.classList.add('exit');
    projectRotateDesc.classList.add('exit');
    projectMainImg.style.opacity = '0';
    projectMainImg.style.transform = 'scale(1.04)';

    setTimeout(() => {
      // swap content
      applyProject(p);

      // Animate in
      projectRotateTitle.classList.remove('exit');
      projectRotateTitle.classList.add('enter');
      projectRotateDesc.classList.remove('exit');
      projectRotateDesc.classList.add('enter');

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          projectRotateTitle.classList.remove('enter');
          projectRotateDesc.classList.remove('enter');
          projectMainImg.style.opacity = '1';
          projectMainImg.style.transform = 'scale(1)';
          isAnimatingProject = false;
        });
      });
    }, 380);
  } else {
    applyProject(p);
  }

  // Update dots
  document.querySelectorAll('.pdot').forEach((dot, i) => {
    dot.classList.toggle('active', i === (newIdx !== undefined ? newIdx : currentProject));
  });

  // Restart progress bar
  if (imgFrame) {
    imgFrame.classList.remove('progressing');
    void imgFrame.offsetWidth;
    imgFrame.classList.add('progressing');
  }
}

function applyProject(p) {
  const t = translations[currentLang];
  projectMainImg.src = p.img;
  projectMainImg.alt = currentLang === 'fr' ? p.title_fr : p.title_en;
  projectTag.textContent = p.tag;
  projectRotateTitle.textContent = currentLang === 'fr' ? p.title_fr : p.title_en;
  projectRotateDesc.textContent  = currentLang === 'fr' ? p.desc_fr  : p.desc_en;
}

function startProjectAuto() {
  clearInterval(projectAutoTimer);
  projectAutoTimer = setInterval(() => {
    const next = (currentProject + 1) % PROJECTS.length;
    renderCurrentProject(next);
  }, 4000);
}

// Init first project
renderCurrentProject();
startProjectAuto();

// Dots click
document.querySelectorAll('.pdot').forEach(dot => {
  dot.addEventListener('click', () => {
    const idx = parseInt(dot.dataset.idx);
    if (idx !== currentProject) {
      renderCurrentProject(idx);
      startProjectAuto();
    }
  });
});

// Arrows
document.getElementById('projPrev').addEventListener('click', () => {
  const prev = (currentProject - 1 + PROJECTS.length) % PROJECTS.length;
  renderCurrentProject(prev);
  startProjectAuto();
});

document.getElementById('projNext').addEventListener('click', () => {
  const next = (currentProject + 1) % PROJECTS.length;
  renderCurrentProject(next);
  startProjectAuto();
});



/* ══════════════════════════════════════════════════════
   HERO SHADER — WebGL (grey bg + site palette)
══════════════════════════════════════════════════════ */
(function initHeroShader() {
  const canvas = document.getElementById('heroShader');
  if (!canvas) return;

  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  if (!gl) return;

  const vert = `
    attribute vec2 a_pos;
    void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
  `;

  // Site palette: navy (#0d1b2a) as bg, steel-blue grid lines
  const frag = `
    precision mediump float;
    uniform vec2  u_res;
    uniform float u_time;
    uniform vec2  u_mouse;

    float rand(vec2 st) {
      return fract(sin(dot(st, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec2 uv    = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
      vec2 mouse = (u_mouse        - 0.5 * u_res) / u_res.y;

      float t = u_time * 0.15;

      // Mouse warp
      float md = length(uv - mouse);
      float warp = sin(md * 18.0 - t * 3.0) * 0.07;
      warp *= smoothstep(0.45, 0.0, md);
      uv += warp;

      // Grid lines — steel blue
      vec2 gUV = abs(fract(uv * 9.0) - 0.5);
      float line = pow(1.0 - min(gUV.x, gUV.y), 55.0);

      // Base: dark navy-grey background
      vec3 bg   = vec3(0.07, 0.11, 0.17);
      vec3 gridCol = vec3(0.29, 0.435, 0.647); // steel blue
      vec3 col  = bg + gridCol * line * (0.45 + sin(t * 1.8) * 0.15);

      // Pulse — lavender highlight
      float energy = sin(uv.x * 18.0 + t * 4.0) * sin(uv.y * 18.0 + t * 2.5);
      energy = smoothstep(0.75, 1.0, energy);
      col += vec3(0.69, 0.77, 0.87) * energy * line * 0.6;

      // Mouse glow — cream
      float glow = smoothstep(0.12, 0.0, md);
      col += vec3(0.96, 0.94, 0.92) * glow * 0.35;

      // Subtle noise
      col += rand(uv + t * 0.08) * 0.025;

      // Vignette
      float vig = length(uv) * 1.4;
      col *= smoothstep(1.2, 0.3, vig);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vert));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);

  const aPos = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes   = gl.getUniformLocation(prog, 'u_res');
  const uTime  = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');

  let mx = canvas.width / 2, my = canvas.height / 2;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = canvas.height - e.clientY;
  });

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  window.addEventListener('resize', resize);
  resize();

  let start = null;
  function frame(ts) {
    if (!start) start = ts;
    const t = (ts - start) * 0.001;
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, t);
    gl.uniform2f(uMouse, mx, my);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* ══════════════════════════════════════════════════════
   CONTACT WAVE — SVG simplex-noise approximation
   (pure canvas, no npm — self-contained)
══════════════════════════════════════════════════════ */
(function initWaveCanvas() {
  const canvas = document.getElementById('waveCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H;

  const mouse = { x: -999, y: 0, lx: 0, ly: 0, sx: 0, sy: 0, vx: 0, vy: 0, set: false };

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  // Track mouse only inside contact section
  const section = document.getElementById('contact');
  section.addEventListener('mousemove', e => {
    const r = section.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
    if (!mouse.set) { mouse.sx = mouse.x; mouse.sy = mouse.y; mouse.lx = mouse.x; mouse.ly = mouse.y; mouse.set = true; }
  });

  section.addEventListener('touchmove', e => {
    const r = section.getBoundingClientRect();
    const t = e.touches[0];
    mouse.x = t.clientX - r.left;
    mouse.y = t.clientY - r.top;
    if (!mouse.set) { mouse.sx = mouse.x; mouse.sy = mouse.y; mouse.lx = mouse.x; mouse.ly = mouse.y; mouse.set = true; }
  }, { passive: true });

  // Pseudo-noise: sum of sines
  function noise2(x, y, t) {
    return (
      Math.sin(x * 1.7 + t * 0.8) * 0.4 +
      Math.sin(y * 2.1 - t * 0.5) * 0.3 +
      Math.sin((x + y) * 1.3 + t * 1.1) * 0.2 +
      Math.sin(x * 3.4 - y * 1.9 + t * 0.6) * 0.1
    );
  }

  const xGap = 14, yGap = 14;
  let points = [];
  let paths  = [];

  function buildGrid() {
    const cols = Math.ceil((W + 200) / xGap);
    const rows = Math.ceil((H + 30)  / yGap);
    const xStart = (W - xGap * cols) / 2;
    const yStart = (H - yGap * rows) / 2;

    paths = [];
    for (let i = 0; i < cols; i++) {
      const col = [];
      for (let j = 0; j < rows; j++) {
        col.push({
          ox: xStart + xGap * i,
          oy: yStart + yGap * j,
          wx: 0, wy: 0,
          cx: 0, cy: 0,
          cvx: 0, cvy: 0,
        });
      }
      paths.push(col);
    }
  }

  buildGrid();
  window.addEventListener('resize', () => { resize(); buildGrid(); });

  let startTime = null;

  function frame(ts) {
    if (!startTime) startTime = ts;
    const t = (ts - startTime) * 0.001;

    // Smooth mouse
    mouse.sx += (mouse.x - mouse.sx) * 0.1;
    mouse.sy += (mouse.y - mouse.sy) * 0.1;
    const dx = mouse.x - mouse.lx, dy = mouse.y - mouse.ly;
    const spd = Math.hypot(dx, dy);
    mouse.vx = spd;
    mouse.lx = mouse.x; mouse.ly = mouse.y;
    const angle = Math.atan2(dy, dx);

    ctx.clearRect(0, 0, W, H);

    // Wave lines color: steel-blue to lavender
    const gradient = ctx.createLinearGradient(0, 0, 0, H);
    gradient.addColorStop(0,   'rgba(74,111,165,0.55)');
    gradient.addColorStop(0.5, 'rgba(124,163,208,0.45)');
    gradient.addColorStop(1,   'rgba(176,196,222,0.35)');

    ctx.strokeStyle = gradient;
    ctx.lineWidth = 0.9;

    paths.forEach(col => {
      ctx.beginPath();
      col.forEach((p, j) => {
        // noise wave
        const n = noise2(p.ox * 0.004, p.oy * 0.003, t);
        p.wx = Math.cos(n) * 10;
        p.wy = Math.sin(n) * 5;

        // mouse influence
        const ddx = p.ox - mouse.sx, ddy = p.oy - mouse.sy;
        const d   = Math.hypot(ddx, ddy);
        const lim = Math.max(160, mouse.vx * 3);
        if (d < lim) {
          const s = 1 - d / lim;
          const f = Math.cos(d * 0.002) * s;
          p.cvx += Math.cos(angle) * f * lim * mouse.vx * 0.0004;
          p.cvy += Math.sin(angle) * f * lim * mouse.vx * 0.0004;
        }
        p.cvx += (0 - p.cx) * 0.012;
        p.cvy += (0 - p.cy) * 0.012;
        p.cvx *= 0.96; p.cvy *= 0.96;
        p.cx += p.cvx; p.cy += p.cvy;
        p.cx = Math.max(-45, Math.min(45, p.cx));
        p.cy = Math.max(-45, Math.min(45, p.cy));

        const fx = p.ox + p.wx + p.cx;
        const fy = p.oy + p.wy + p.cy;

        if (j === 0) ctx.moveTo(fx, fy);
        else ctx.lineTo(fx, fy);
      });
      ctx.stroke();
    });

    // Pointer dot
    if (mouse.set) {
      const dotSize = 5;
      ctx.beginPath();
      ctx.arc(mouse.sx, mouse.sy, dotSize, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(176,196,222,0.7)';
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* ── Contact Form ── */
(function initForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const btnLbl  = document.getElementById('btnLabel');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btnLbl.textContent = '…';

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        form.reset();
        success.style.display = 'block';
        btnLbl.textContent = translations[currentLang].send_message || 'Envoyer le message';
      }
    } catch (_) {
      btnLbl.textContent = translations[currentLang].send_message || 'Envoyer le message';
    }
    btn.disabled = false;
  });
})();

/* ── Footer year ── */
document.getElementById('year').textContent = new Date().getFullYear();
