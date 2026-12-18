/* =========================================================
   Kimberly G. Urge — Portfolio
   Data-driven sections + small reusable "components".
   Edit the DATA block to change content.
   ========================================================= */

/* ---------------------------- DATA ---------------------------- */

// Real screenshots: put files in /assets/projects/ and list them in `images`.
// `featured: true` projects appear on the main page; all appear in "View all projects".
const PROJECTS = [
  {
    id: 'firesight', no: '01', featured: true,
    name: 'FireSight',
    tagline: 'GIS-Based Fire Incident Reporting and Risk Prediction System',
    category: 'GIS · Web & Mobile',
    year: '2025–2026',
    role: 'System Analyst & UI/UX Designer',
    summary: 'A GIS-based platform designed to improve fire incident reporting, monitoring, and risk assessment for the Bureau of Fire Protection – Lian Fire Station.',
    contributions: [
      'Requirements analysis and user workflow design.',
      'UI/UX design for mobile and web interfaces.',
      'System documentation and process modeling.',
      'Contribution to application development and GIS integration.',
      'System testing and debugging.'
    ],
    stack: ['React Native (Expo)', 'TypeScript', 'PHP', 'MySQL', 'Leaflet / OpenStreetMap', 'Playwright', 'Apache JMeter', 'Maestro'],
    images: []
  },
  {
    id: 'spartheon', no: '02', featured: true,
    name: 'SPARTHEON',
    tagline: 'Centralized Academic Intelligence Dashboard',
    category: 'Data Dashboard · Analytics',
    year: '2026',
    role: null,
    summary: 'A data-driven academic monitoring platform designed to help academic administrators understand student performance, course bottlenecks, and academic progression.',
    contributions: ['Dashboard design.', 'Academic analytics.', 'Data visualization.', 'Decision support.'],
    stack: ['HTML', 'JavaScript'],
    images: []
  },
  {
    id: 'servenience', no: '03', featured: true,
    name: 'ServeNience',
    tagline: 'Digital Service Marketplace',
    category: 'Business Analysis',
    year: '2026',
    role: 'Business Analysis & Project Development',
    summary: 'A platform that simplifies service discovery and online booking by connecting customers with service providers.',
    contributions: [
      'Business analysis and market research.',
      'Value proposition development.',
      'Project planning and documentation.',
      'Business presentation and feasibility assessment.'
    ],
    stack: [],
    images: []
  },
  {
    id: 'dampa', no: '04', featured: false,
    name: 'Dampa sa Tabing Dagat',
    tagline: 'Resort Booking and Management System',
    category: 'Quality Assurance',
    year: null,
    role: 'QA Tester',
    summary: 'A resort booking and management system, tested for both customer-facing and administrative workflows.',
    contributions: [
      'Test case execution.',
      'Functional testing.',
      'Defect identification and documentation.',
      'Validation of user and administrative workflows.'
    ],
    stack: [],
    images: []
  },
  { id: 'creative-dreams', no: '05', featured: false, name: 'Creative Dreams School Portal', tagline: null, category: 'Additional project', year: null, role: null, summary: null, contributions: [], stack: [], images: [] },
  { id: 'teleclinicmed', no: '06', featured: false, name: 'TeleclinicMed', tagline: null, category: 'Additional project', year: null, role: null, summary: null, contributions: [], stack: [], images: [] },
  { id: 'vromski', no: '07', featured: false, name: 'Vromski', tagline: null, category: 'Additional project', year: null, role: null, summary: null, contributions: [], stack: [], images: [] }
];

// Main-page tech stack cards (2–4). Full list lives in SKILLS below.
const MAIN_STACK = [
  { icon: 'fa-solid fa-chart-column', title: 'Data & Analytics', items: ['Excel', 'Power BI', 'SQL'] },
  { icon: 'fa-brands fa-react', title: 'Web & Mobile Development', items: ['HTML · CSS · JavaScript', 'PHP', 'React Native'] },
  { icon: 'fa-brands fa-figma', title: 'UI/UX Design', items: ['Figma', 'Prototyping', 'User Flows'] },
  { icon: 'fa-solid fa-map-location-dot', title: 'GIS & Quality Assurance', items: ['OpenStreetMap', 'Playwright', 'Apache JMeter'] }
];

const SKILLS = [
  { title: 'Data & Analytics', items: ['Excel', 'Power BI', 'SQL', 'MySQL', 'Data Analysis', 'Data Visualization', 'Statistical Analysis'] },
  { title: 'Systems & Development', items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Java', 'Python', 'React Native', 'REST API Integration'] },
  { title: 'GIS & Quality Assurance', items: ['Geographic Information Systems', 'OpenStreetMap', 'Playwright', 'Apache JMeter', 'Maestro'] },
  { title: 'UI/UX & Systems Analysis', items: ['Figma', 'Interface Design', 'Prototyping', 'User Flows', 'Requirements Analysis', 'Use Case Diagrams', 'Data Flow Diagrams', 'ERD', 'System Documentation'] },
  { title: 'Tools & Platforms', items: ['Visual Studio Code', 'GitHub', 'XAMPP', 'MySQL Workbench', 'phpMyAdmin', 'NetBeans'] }
];

const TIMELINE = [
  { when: 'A.Y. 2025–2026', title: 'CICS Student Council', sub: 'Secretary' },
  { when: '2025–2026', title: 'FireSight', sub: 'System Analyst & UI/UX Designer', link: 'firesight' },
  { when: '2026', title: 'ServeNience', sub: 'Business Analysis & Project Development', link: 'servenience' }
];

const ACHIEVEMENTS = [
  { id: 'sikap-tala', title: '2nd Place', sub: 'SIKAP TALA Academic/Research Competition' },
  { id: 'best-pitch', title: 'Best Pitch', sub: 'Techno Fair' },
  { title: "Dean's Lister", sub: 'First and Second Semesters, A.Y. 2023–2024' },
  { title: "Dean's Lister", sub: 'Second Semester, A.Y. 2025–2026' }
];

// The first certificate is shown first and most prominently.
// Image files for projects / certificates live in /assets (see IMAGE MAPS below).
const ASSET_DIR = 'assets/';
const CERTS = [
  { id: 'philnits', title: 'PhilNITS IT Passport Examination', badge: 'Passer', issuer: null, date: null, featured: true },
  { id: 'data-analytics', title: 'Data Analytics', issuer: 'Certiport', date: 'May 2026' },
  { id: 'device-config', title: 'Device Configuration and Management', issuer: 'ITS Specialist, Certiport', date: 'December 2025' },
  { id: 'ccna-srwe', title: 'CCNA: Switching, Routing, and Wireless Essentials', issuer: null, date: 'April 2026' },
  { id: 'mos-excel', title: 'Microsoft Office Specialist — Office Excel 2016', issuer: null, date: 'December 2023' },
  { id: 'ai-fundamentals', title: 'AI Fundamentals with IBM SkillsBuild', issuer: 'Cisco Networking Academy', date: 'November 2025' },
  { id: 'apply-ai', title: 'Apply AI: Analyze Customer Reviews', issuer: null, date: 'October 2025' },
  { id: 'hardware-basics', title: 'Computer Hardware Basics', issuer: null, date: 'June 2025' },
  { id: 'da-essentials', title: 'Data Analytics Essentials', issuer: null, date: 'May 2025' },
  { id: 'intro-data-science', title: 'Introduction to Data Science', issuer: null, date: 'November 2025' },
  { id: 'intro-modern-ai', title: 'Introduction to Modern AI', issuer: null, date: 'November 2025' },
  { id: 'packet-tracer', title: 'Introduction to Packet Tracer', issuer: null, date: 'August 2024' },
  { id: 'digital-awareness', title: 'Digital Awareness', issuer: null, date: 'June 2025' },
  { id: 'english-it', title: 'English for IT 1 and English for IT 2', issuer: null, date: 'November 2025' }
];

/* ------------------------- IMAGE MAPS -------------------------
   File names inside /assets (case-sensitive on Vercel!).
   Add or reorder files here; first file is the thumbnail. */
const PROJECT_IMAGES = {
  firesight: ['firesightweb1.png', 'firesightweb2.png', 'firesightcamera.png'],
  spartheon: ['spartheon.png'],
  servenience: ['serveniencemain.png', 'servenience2.png'],
  teleclinicmed: ['teleclinic1.png', 'teleclinic2.png', 'teleclinic3.png'],
  vromski: ['vroomski1.png', 'vroomski2.png', 'vroomski3.png']
};
const CERT_FILES = {
  'philnits': ['itPassportPasser.png'],
  'data-analytics': ['dataanalytics.png'],
  'device-config': ['deviceconfi.png'],
  'ccna-srwe': ['ccnaroutingswitching.png'],
  'mos-excel': ['microsoftspecialistexcel.png'],
  'ai-fundamentals': ['aifundamentals.png'],
  'apply-ai': ['applyAI.png'],
  'da-essentials': ['datanalyticsessentials.png'],
  'intro-data-science': ['introtodatascience.png'],
  'intro-modern-ai': ['introtomodernAI.png'],
  'english-it': ['engforIT1.png', 'ENGFORit2.png'],
  'sikap-tala': ['sikaptalacert.png'],
  'best-pitch': ['bestPitchTechnoFair.png']
};
PROJECTS.forEach((p) => { p.images = (PROJECT_IMAGES[p.id] || []).map((f) => ASSET_DIR + f); });
[...CERTS, ...ACHIEVEMENTS].forEach((c) => { c.files = (CERT_FILES[c.id] || []).map((f) => ASSET_DIR + f); });

/* ------------------------- HELPERS ------------------------- */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');

/* ------------------------ COMPONENTS ------------------------ */

// Project thumbnail: real screenshot if provided, otherwise an honest placeholder.
function thumb(p) {
  if (p.images && p.images.length) {
    return `<span class="thumb"><img src="${esc(p.images[0])}" alt="${esc(p.name)} screenshot" loading="lazy"></span>`;
  }
  return `<span class="thumb thumb--ph" aria-hidden="true">
    <span class="thumb-no">${esc(p.no)}</span>
    <span class="thumb-bars"><i></i><i></i><i class="s"></i></span>
    <span class="thumb-label">Screenshot coming soon</span>
  </span>`;
}

function projectCard(p) {
  const meta = [p.year, p.category].filter(Boolean).join(' · ');
  return `
  <button class="pcard" type="button" data-project="${p.id}" aria-label="Open ${esc(p.name)} details">
    ${thumb(p)}
    <span class="pcard-body">
      <span class="mono pcard-meta">${esc(meta)}</span>
      <span class="pcard-title">${esc(p.name)}</span>
      <span class="pcard-desc">${esc(p.tagline || 'Details coming soon.')}</span>
      <span class="pcard-cta mono">View project →</span>
    </span>
  </button>`;
}

function stackCard(s) {
  return `
  <article class="scard reveal">
    <span class="scard-icon"><i class="${s.icon}" aria-hidden="true"></i></span>
    <h3>${esc(s.title)}</h3>
    <ul>${s.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
  </article>`;
}

function skillGroup(g) {
  return `
  <section class="sgroup">
    <h4 class="mono">${esc(g.title)}</h4>
    <ul class="chips">${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
  </section>`;
}

function timelineItem(t) {
  return `
  <li class="tl-item reveal">
    <span class="tl-dot"></span>
    <p class="mono tl-when">${esc(t.when)}</p>
    <h3>${esc(t.title)}</h3>
    <p>${esc(t.sub)}</p>
    ${t.link ? `<button class="text-link" type="button" data-project="${t.link}">Read the case study →</button>` : ''}
  </li>`;
}

function certCard(c, i) {
  const meta = [c.issuer, c.date].filter(Boolean).join(' · ');
  return `
  <li class="cert-slide${c.featured ? ' cert-slide--lead' : ''}">
    <button class="cert" type="button" data-cert="${c.id}" aria-label="View certificate: ${esc(c.title)}">
      <span class="cert-thumb${c.files.length ? '' : ' no-img'}">${c.files.length ? `<img src="${esc(c.files[0])}" alt="" loading="lazy"
        onerror="this.parentNode.classList.add('no-img');this.remove()">` : ''}</span>
      <span class="cert-info">
        <span class="mono cert-no">${c.featured ? 'Featured' : pad(i + 1)}${c.badge ? `<b class="badge">${esc(c.badge)}</b>` : ''}</span>
        <span class="cert-title">${esc(c.title)}</span>
        ${meta ? `<span class="mono cert-meta">${esc(meta)}</span>` : ''}
      </span>
    </button>
  </li>`;
}

/* --------------------------- RENDER --------------------------- */

function renderAll() {
  $('#projectGrid').innerHTML = PROJECTS.filter((p) => p.featured).map(projectCard).join('');
  $('#allProjects').innerHTML = PROJECTS.map(projectCard).join('');
  $('#stackGrid').innerHTML = MAIN_STACK.map(stackCard).join('');
  $('#allSkills').innerHTML = SKILLS.map(skillGroup).join('');
  $('#timeline').innerHTML = TIMELINE.map(timelineItem).join('');
  $('#achievements').innerHTML = ACHIEVEMENTS.map((a) => a.files.length
    ? `<li><button class="award award--btn" type="button" data-cert="${a.id}" aria-label="View: ${esc(a.title)} — ${esc(a.sub)}"><b>${esc(a.title)}</b><span>${esc(a.sub)}</span><em class="mono">View certificate →</em></button></li>`
    : `<li class="award"><b>${esc(a.title)}</b><span>${esc(a.sub)}</span></li>`).join('');
  $('#certTrack').innerHTML = CERTS.map(certCard).join('');
  $('#year').textContent = new Date().getFullYear();
}

/* ---------------------------- MODALS ---------------------------- */

let lastFocus = null;
function openModal(el) {
  lastFocus = document.activeElement;
  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  const c = $('.modal-close', el);
  if (c) c.focus();
}
function closeModal(el) {
  el.classList.remove('is-open');
  el.setAttribute('aria-hidden', 'true');
  if (!$('.modal.is-open')) document.body.classList.remove('no-scroll');
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}

const pm = { images: [], i: 0, project: null };
function showPmImage() {
  const stage = $('#pmMock'), nav = $('#pmNav');
  if (!pm.images.length) {
    stage.innerHTML = thumb(pm.project);
    nav.hidden = true;
    return;
  }
  stage.innerHTML = `<img class="pm-img" src="${esc(pm.images[pm.i])}" alt="${esc(pm.project.name)} screenshot ${pm.i + 1}"
    onerror="this.outerHTML='<p class=&quot;cm-missing&quot;>Image not found: ${esc(pm.images[pm.i])}</p>'">`;
  nav.hidden = pm.images.length < 2;
  $('#pmCount').textContent = `${pad(pm.i + 1)} / ${pad(pm.images.length)}`;
}
function stepPm(d) {
  if (pm.images.length < 2) return;
  pm.i = (pm.i + d + pm.images.length) % pm.images.length;
  showPmImage();
}

function openProject(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  const m = $('#projectModal');
  const set = (sel, v) => { $(sel, m).textContent = v || ''; };
  set('#pmMeta', ['Project ' + p.no, p.year, p.category].filter(Boolean).join(' · '));
  set('#pmTitle', p.name);
  set('#pmTag', p.tagline);
  $('#pmTag', m).hidden = !p.tagline;
  set('#pmSummary', p.summary || 'More details about this project are coming soon.');
  $('#pmRoleWrap', m).hidden = !p.role;
  set('#pmRole', p.role);
  $('#pmContribWrap', m).hidden = !p.contributions.length;
  set('#pmContribLabel', p.role ? 'My contributions' : 'Highlights');
  $('#pmContrib', m).innerHTML = p.contributions.map((c) => `<li>${esc(c)}</li>`).join('');
  $('#pmStackWrap', m).hidden = !p.stack.length;
  $('#pmStack', m).innerHTML = p.stack.map((t) => `<li>${esc(t)}</li>`).join('');
  pm.images = p.images || [];
  pm.i = 0;
  pm.project = p;
  showPmImage();
  openModal(m);
}

function openCert(id) {
  const c = [...CERTS, ...ACHIEVEMENTS].find((x) => x.id === id);
  if (!c) return;
  const m = $('#certModal');
  $('#cmTitle', m).textContent = c.sub ? `${c.title} — ${c.sub}` : c.title + (c.badge ? ' – ' + c.badge : '');
  $('#cmMeta', m).textContent = [c.issuer, c.date].filter(Boolean).join(' · ');
  $('#cmImage', m).innerHTML = c.files.length
    ? c.files.map((f) => `<img src="${esc(f)}" alt="Certificate: ${esc(c.title)}"
        onerror="this.outerHTML='<p class=&quot;cm-missing&quot;>Image not found: ${esc(f)}</p>'">`).join('')
    : '<p class="cm-missing">Certificate scan coming soon.</p>';
  openModal(m);
}

function bindModals() {
  document.addEventListener('click', (e) => {
    const proj = e.target.closest('[data-project]');
    if (proj) {
      const open = $('.modal.is-open');
      if (open) closeModal(open);
      return openProject(proj.dataset.project);
    }
    const cert = e.target.closest('[data-cert]');
    if (cert) return openCert(cert.dataset.cert);
    const opener = e.target.closest('[data-open]');
    if (opener) return openModal($('#' + opener.dataset.open));
    if (e.target.closest('#pmPrev')) return stepPm(-1);
    if (e.target.closest('#pmNext')) return stepPm(1);
    const m = e.target.closest('.modal');
    if (m && (e.target === m || e.target.closest('.modal-close'))) closeModal(m);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const open = $('.modal.is-open');
      if (open) closeModal(open);
      closeMenu();
    }
    if (e.key === 'Tab') {
      const open = $('.modal.is-open');
      if (!open) return;
      const f = $$('button, a[href]', open).filter((x) => !x.hidden && x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

/* ------------------------- CAROUSEL ------------------------- */

function bindCarousel() {
  const track = $('#certTrack');
  const prev = $('#certPrev'), next = $('#certNext'), count = $('#certCount');
  const slides = $$('.cert-slide', track);
  const step = () => (slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth);
  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
    const idx = Math.min(slides.length, Math.round(track.scrollLeft / Math.max(step(), 1)) + 1);
    count.textContent = `${pad(idx)} / ${pad(slides.length)}`;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
  });
  window.addEventListener('resize', update);
  update();
}

/* ------------------- NAV + REVEAL OBSERVERS ------------------- */

const menuBtn = () => $('#menuBtn');
function closeMenu() {
  const b = menuBtn();
  if (!b) return;
  b.setAttribute('aria-expanded', 'false');
  $('.nav-links').classList.remove('is-open');
}

function bindNav() {
  const links = $$('.nav-links a');
  const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const setActive = (id) => links.forEach((a) => {
    const on = a === map.get(id);
    a.classList.toggle('is-active', on);
    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
  const targets = [...map.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    targets.forEach((t) => io.observe(t));
  }
  menuBtn().addEventListener('click', () => {
    const open = menuBtn().getAttribute('aria-expanded') === 'true';
    menuBtn().setAttribute('aria-expanded', String(!open));
    $('.nav-links').classList.toggle('is-open', !open);
  });
  links.forEach((a) => a.addEventListener('click', closeMenu));
}

function bindReveal() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window)) return els.forEach((e) => e.classList.add('is-visible'));
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
  }), { threshold: 0.1 });
  els.forEach((e) => io.observe(e));
}

/* ----------------------------- INIT ----------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  renderAll();
  bindModals();
  bindNav();
  bindCarousel();
  bindReveal();
});