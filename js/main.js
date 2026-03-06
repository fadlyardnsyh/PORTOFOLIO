/* ═══════════════════════════════════════════════════════════════
   MAIN.JS — Web Portofolio PWK
   Fitur: Navbar, Particle Canvas, Scroll Animations, 
           Skill Bars, Project Filter, Modal, Scroll-to-Top
   ═══════════════════════════════════════════════════════════════ */

'use strict';

// ── 1. DOMAIN DATA — Edit bagian ini sesuai proyekmu ──────────────
const PROJECTS_DATA = [
  {
    id: 1,
    title: 'Analisis Spasial Kepadatan Penduduk Terhadap Fasilitas Kesehatan',
    thumbnail: 'assets/img/projects/project-1.jpg',
    problem: 'Ketimpangan distribusi fasilitas kesehatan di wilayah perkotaan menyebabkan sebagian warga harus menempuh jarak yang jauh untuk mengakses layanan medis dasar.',
    method: 'Analisis buffer berbasis jaringan jalan (network buffer analysis) dan Nearest Facility menggunakan QGIS. Data kepadatan penduduk diolah dari data Sensus BPS dan dioverlay dengan titik fasilitas kesehatan.',
    result: 'Teridentifikasi 5 kelurahan dengan deficit akses tertinggi (>2 km), memberikan dasar rekomendasi prioritas pembangunan puskesmas pembantu.',
    tags: ['QGIS', 'Analisis Spasial', 'GIS', 'Statistik'],
  },
  {
    id: 2,
    title: 'Pemodelan Regresi Perubahan Penggunaan Lahan',
    thumbnail: 'assets/img/projects/project-2.jpg',
    problem: 'Konversi lahan pertanian ke permukiman berlangsung cepat tanpa pemahaman mendalam terhadap faktor penyebabnya, menyulitkan perencanaan kebijakan yang tepat sasaran.',
    method: 'Regresi logistik biner dijalankan di R Studio dengan variabel prediktor: jarak ke pusat kota, kepadatan penduduk, nilai lahan, dan akses jalan. Data spasial diproses di ArcGIS sebelum diekspor ke R.',
    result: 'Model berhasil menjelaskan 78% variance perubahan lahan (Nagelkerke R² = 0.78). Kepadatan penduduk dan jarak ke pusat kota menjadi prediktor terkuat.',
    tags: ['R Studio', 'ArcGIS', 'Regresi Logistik', 'Statistik', 'Perencanaan'],
  },
  {
    id: 3,
    title: 'Evaluasi Kesesuaian Lahan Permukiman Berbasis Multi-Kriteria',
    thumbnail: 'assets/img/projects/project-3.jpg',
    problem: 'Pengembangan kawasan permukiman baru seringkali tidak mempertimbangkan aspek kesesuaian lahan secara komprehensif sehingga berpotensi menimbulkan risiko bencana dan degradasi lingkungan.',
    method: 'Multi-Criteria Evaluation (MCE) dengan Analytic Hierarchy Process (AHP) untuk pembobotan kriteria: kelerengan, jenis tanah, bahaya banjir, jarak sumber air, dan aksesibilitas jalan. Weighted Overlay dilakukan di ArcGIS.',
    result: 'Peta kelas kesesuaian lahan (sangat sesuai, sesuai, kurang sesuai, tidak sesuai) dihasilkan dan digunakan sebagai masukan revisi RDTR kawasan.',
    tags: ['ArcGIS', 'MCE', 'AHP', 'Perencanaan', 'GIS'],
  },
  {
    id: 4,
    title: 'AI-Assisted Urban Planning Report & Visualization',
    thumbnail: 'assets/img/projects/project-4.jpg',
    problem: 'Proses penyusunan laporan perencanaan kawasan sering memakan waktu lama pada fase analisis awal dan pembuatan ilustrasi konseptual.',
    method: 'ChatGPT dimanfaatkan untuk akselerasi sintesis literatur, outlining laporan, dan perumusan rekomendasi kebijakan. Midjourney digunakan untuk menghasilkan visualisasi skenario pengembangan kawasan masa depan sebagai alternatif ilustrasi konseptual.',
    result: 'Waktu pengerjaan laporan analisis awal berkurang ~40%. Visualisasi AI berhasil digunakan sebagai bahan diskusi komunitas yang lebih mudah dipahami publik awam.',
    tags: ['ChatGPT', 'Midjourney', 'AI Prompting', 'AI', 'Perencanaan'],
  },
];

// ── 2. SELECTORS ───────────────────────────────────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileOverlay = document.getElementById('mobileOverlay');
const mobileLinks = document.querySelectorAll('.mobile-nav__link, .mobile-nav__cta');
const navLinks = document.querySelectorAll('.navbar__link');
const sections = document.querySelectorAll('section[id]');
const canvas = document.getElementById('particleCanvas');
const skillBarsEl = document.getElementById('skillBars');
const projectGrid = document.getElementById('projectGrid');
const filterTabs = document.querySelectorAll('.filter-tab');
const noProjects = document.getElementById('noProjects');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const scrollTopBtn = document.getElementById('scrollTop');

// ── 3. NAVBAR — scroll & active link ──────────────────────────────
let lastScroll = 0;

function handleScroll() {
  const y = window.scrollY;

  // Navbar bg toggle
  if (y > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');

  // Scroll-to-top button
  if (y > 400) scrollTopBtn.classList.add('visible');
  else scrollTopBtn.classList.remove('visible');

  lastScroll = y;
}

window.addEventListener('scroll', handleScroll, { passive: true });

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Active nav link via Intersection Observer
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'active',
          link.dataset.section === entry.target.id
        );
      });
    }
  });
}, { rootMargin: `-${68}px 0px -60% 0px` });

sections.forEach(s => sectionObserver.observe(s));

// ── 4. HAMBURGER MENU ─────────────────────────────────────────────
const mobileCloseBtn = document.getElementById('mobileClose');

function openMenu() {
  hamburger.classList.add('open');
  mobileOverlay.classList.add('open');
  mobileOverlay.setAttribute('aria-hidden', 'false');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  hamburger.classList.remove('open');
  mobileOverlay.classList.remove('open');
  mobileOverlay.setAttribute('aria-hidden', 'true');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  hamburger.classList.contains('open') ? closeMenu() : openMenu();
});

// Close button inside overlay
if (mobileCloseBtn) {
  mobileCloseBtn.addEventListener('click', closeMenu);
}

// Auto-close on link click, then smooth scroll
mobileLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    closeMenu();
    // Wait for overlay transition to finish, then scroll
    setTimeout(() => {
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 350);
  });
});

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeMenu();
    closeModal();
  }
});

(function initParticles() {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let w, h, raf;

  const COUNT = 70;
  const MAX_DIST = 130;
  const COLOR = '45,212,191';  // --accent-teal RGB

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }

  function randomBetween(a, b) { return a + Math.random() * (b - a); }

  function createParticle() {
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      vx: randomBetween(-0.3, 0.3),
      vy: randomBetween(-0.3, 0.3),
      r: randomBetween(1.5, 3),
      o: randomBetween(0.3, 0.7),
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: COUNT }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);

    // Update & draw particles
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${COLOR},${p.o})`;
      ctx.fill();
    });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.25;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${COLOR},${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    raf = requestAnimationFrame(draw);
  }

  init();
  draw();

  const resizeObs = new ResizeObserver(() => { resize(); });
  resizeObs.observe(canvas.parentElement);

  // Pause when tab not visible
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else draw();
  });
})();

// ── 6. SCROLL REVEAL ANIMATIONS ───────────────────────────────────
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// ── 7. SKILL BAR ANIMATIONS ───────────────────────────────────────
const skillBarFills = document.querySelectorAll('.skill-bar__fill');
let skillsAnimated = false;

const skillObserver = new IntersectionObserver((entries) => {
  if (entries.some(e => e.isIntersecting) && !skillsAnimated) {
    skillsAnimated = true;
    skillBarFills.forEach(fill => {
      const target = fill.dataset.width;
      // Delay slightly for visual effect
      requestAnimationFrame(() => {
        fill.style.width = `${target}%`;
      });
    });
    skillObserver.disconnect();
  }
}, { threshold: 0.3 });

if (skillBarsEl) skillObserver.observe(skillBarsEl);

// ── 8. PROJECT CARDS — render & filter ────────────────────────────
function getTagCategories(tags) {
  const map = {
    'gis': ['GIS', 'QGIS', 'ArcGIS', 'Analisis Spasial', 'MCE'],
    'statistik': ['Statistik', 'Regresi Logistik', 'R Studio'],
    'perencanaan': ['Perencanaan', 'AHP'],
    'ai': ['AI', 'ChatGPT', 'Midjourney', 'AI Prompting'],
  };
  const result = new Set();
  tags.forEach(tag => {
    Object.entries(map).forEach(([cat, keywords]) => {
      if (keywords.includes(tag)) result.add(cat);
    });
  });
  return [...result];
}

function createProjectCard(proj) {
  const categories = getTagCategories(proj.tags).join(' ');
  const tagsHTML = proj.tags.map(t => `<span class="tag">${t}</span>`).join('');
  const article = document.createElement('article');
  article.className = 'project-card reveal-up';
  article.dataset.category = categories;
  article.dataset.id = proj.id;
  article.tabIndex = 0;
  article.role = 'button';
  article.setAttribute('aria-label', `Buka detail proyek: ${proj.title}`);
  article.innerHTML = `
    <div class="project-card__thumb">
      <img src="${proj.thumbnail}" alt="Gambar proyek: ${proj.title}" class="project-card__img"
           onerror="this.style.display='none'" loading="lazy" />
      <div class="project-card__overlay">
        <span class="project-card__view">Lihat Detail →</span>
      </div>
    </div>
    <div class="project-card__body">
      <h3 class="project-card__title">${proj.title}</h3>
      <p class="project-card__desc">${proj.problem.slice(0, 140)}…</p>
      <div class="project-card__tags">${tagsHTML}</div>
    </div>
  `;

  // Click & keyboard handlers
  function openProject() { openModal(proj); }
  article.addEventListener('click', openProject);
  article.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProject(); } });

  return article;
}

// Render cards
PROJECTS_DATA.forEach(proj => {
  const card = createProjectCard(proj);
  projectGrid.appendChild(card);
});

// Re-apply reveal observer to dynamically added cards
document.querySelectorAll('.project-card').forEach(card => {
  revealObserver.observe(card);
});

// Filter logic
let activeFilter = 'all';

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    activeFilter = tab.dataset.filter;
    filterTabs.forEach(t => {
      t.classList.toggle('filter-tab--active', t === tab);
      t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
    });

    const cards = projectGrid.querySelectorAll('.project-card');
    let visibleCount = 0;

    cards.forEach(card => {
      const cats = card.dataset.category || '';
      const show = activeFilter === 'all' || cats.split(' ').includes(activeFilter);
      card.classList.toggle('hidden', !show);
      if (show) visibleCount++;
    });

    noProjects.style.display = visibleCount === 0 ? 'block' : 'none';
  });
});

// ── 9. MODAL ──────────────────────────────────────────────────────
function openModal(proj) {
  document.getElementById('modalTitle').textContent = proj.title;
  document.getElementById('modalImage').src = proj.thumbnail;
  document.getElementById('modalImage').alt = `Gambar proyek: ${proj.title}`;
  document.getElementById('modalProblem').textContent = proj.problem;
  document.getElementById('modalMethod').textContent = proj.method;
  document.getElementById('modalResult').textContent = proj.result;

  const tagsContainer = document.getElementById('modalTags');
  tagsContainer.innerHTML = proj.tags.map(t => `<span class="tag">${t}</span>`).join('');

  modalBackdrop.classList.add('open');
  modalBackdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // Focus trap: focus the modal close button
  setTimeout(() => modalClose.focus(), 50);
}

function closeModal() {
  modalBackdrop.classList.remove('open');
  modalBackdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', e => {
  if (e.target === modalBackdrop) closeModal();
});

// ── 10. SMOOTH SCROLL OFFSET (navbar height compensation) ─────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const id = this.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const offset = 70;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── 11. SCROLL TO TOP ──────────────────────────────────────────────
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── 12. INIT ───────────────────────────────────────────────────────
handleScroll();     // initial state check

// Add pulse class to CV download button
const contactCvBtn = document.getElementById('contactCvBtn');
if (contactCvBtn) contactCvBtn.classList.add('pulse');

// ── 13. SKILL TAG POPUP ────────────────────────────────────────────
(function initSkillTagModal() {
  const SKILL_DATA = {
    'ArcMap': {
      logo: 'assets/img/logos/arcmap.png',
      category: 'GIS & Remote Sensing',
      desc: 'ArcMap adalah aplikasi utama dalam suite ArcGIS Desktop dari Esri untuk membuat peta, melakukan analisis spasial, dan mengelola data geografis. Digunakan secara luas dalam perencanaan wilayah, analisis lingkungan, dan kartografi profesional.'
    },
    'ArcGIS Pro': {
      logo: 'assets/img/logos/arcgis-pro.png',
      category: 'GIS & Remote Sensing',
      desc: 'ArcGIS Pro adalah platform GIS desktop generasi terbaru dari Esri yang menggantikan ArcMap. Mendukung visualisasi 2D & 3D, analisis spasial tingkat lanjut, machine learning, serta integrasi langsung dengan ArcGIS Online dan cloud computing.'
    },
    'ENVI': {
      logo: 'assets/img/logos/envi.png',
      category: 'GIS & Remote Sensing',
      desc: 'ENVI (Environment for Visualizing Images) adalah software pengolahan citra penginderaan jauh yang digunakan untuk analisis citra satelit, klasifikasi tutupan lahan, deteksi perubahan, dan pengolahan data hiperspektral maupun multispektral.'
    },
    'QGIS': {
      logo: 'assets/img/logos/qgis.png',
      category: 'GIS & Remote Sensing',
      desc: 'QGIS adalah software GIS open-source yang powerful dan gratis. Mendukung berbagai format data vektor dan raster, memiliki ekosistem plugin yang luas, serta mampu melakukan analisis spasial, pembuatan peta tematik, dan geoprocessing.'
    },
    'GWR4': {
      logo: 'assets/img/logos/gwr4.png',
      category: 'GIS & Remote Sensing',
      desc: 'GWR4 (Geographically Weighted Regression) adalah software statistik spasial untuk menganalisis hubungan variabel yang bervariasi secara geografis. Sangat berguna dalam analisis regional, perencanaan kota, dan studi lingkungan yang mempertimbangkan heterogenitas spasial.'
    },
    'Earth Engine': {
      logo: 'assets/img/logos/earth-engine.png',
      category: 'GIS & Remote Sensing',
      desc: 'Google Earth Engine adalah platform cloud computing untuk analisis geospasial skala besar. Menyediakan akses ke petabyte data satelit (Landsat, Sentinel, MODIS) dan memungkinkan pemrosesan citra, monitoring perubahan lingkungan, serta analisis temporal secara global.'
    },
    'Google Collab': {
      logo: 'assets/img/logos/google-collab.png',
      category: 'GIS & Remote Sensing',
      desc: 'Google Colaboratory adalah platform notebook berbasis cloud yang mendukung Python dan GPU gratis. Sangat berguna untuk pemrosesan data geospasial, machine learning, analisis statistik, serta scripting otomatis untuk pengolahan citra satelit.'
    },
    'Affinity by Canva': {
      logo: 'assets/img/logos/affinity.png',
      category: 'Creative Tools',
      desc: 'Affinity (sekarang bagian dari Canva) adalah suite desain profesional yang mencakup Affinity Designer, Photo, dan Publisher. Digunakan untuk desain grafis vektor, editing foto, dan layout publikasi dengan performa tinggi dan tanpa biaya langganan.'
    },
    'Corel Draw': {
      logo: 'assets/img/logos/coreldraw.png',
      category: 'Creative Tools',
      desc: 'CorelDRAW adalah software desain grafis vektor profesional yang digunakan untuk membuat logo, layout poster, desain kartografi, ilustrasi teknis, dan materi publikasi. Sangat populer di kalangan desainer grafis dan kartografer.'
    },
    'Canva': {
      logo: 'assets/img/logos/canva.png',
      category: 'Creative Tools',
      desc: 'Canva adalah platform desain online yang intuitif dan mudah digunakan untuk membuat presentasi, infografis, poster, konten media sosial, dan berbagai materi visual lainnya. Dilengkapi dengan ribuan template dan aset desain siap pakai.'
    },
    'Photoshop': {
      logo: 'assets/img/logos/photoshop.png',
      category: 'Creative Tools',
      desc: 'Adobe Photoshop adalah standar industri untuk editing foto, manipulasi gambar, dan desain digital. Digunakan untuk retouching foto, pembuatan mockup, komposisi citra, dan pengolahan visual tingkat profesional.'
    },
    'CapCut': {
      logo: 'assets/img/logos/capcut.png',
      category: 'Creative Tools',
      desc: 'CapCut adalah aplikasi video editing yang powerful dan mudah digunakan. Mendukung editing multi-layer, efek visual, motion graphics, serta fitur AI seperti auto-caption dan background removal — ideal untuk membuat konten presentasi dan media sosial.'
    }
  };

  const backdrop = document.getElementById('skillModalBackdrop');
  const modal = document.getElementById('skillModal');
  const elIcon = document.getElementById('skillModalIcon');
  const elTitle = document.getElementById('skillModalTitle');
  const elCat = document.getElementById('skillModalCategory');
  const elDesc = document.getElementById('skillModalDesc');
  const closeBtn = document.getElementById('skillModalClose');

  if (!backdrop || !modal) return;

  function openSkillModal(name) {
    const data = SKILL_DATA[name];
    if (!data) return;

    // Render logo image (fallback to wrench emoji if file not found)
    elIcon.innerHTML = `<img src="${data.logo}" alt="${name} logo" style="width:36px;height:36px;" onerror="this.style.display='none';this.parentElement.textContent='🔧'">`;
    elTitle.textContent = name;
    elCat.textContent = data.category;
    elDesc.textContent = data.desc;

    backdrop.classList.add('active');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeSkillModal() {
    backdrop.classList.remove('active');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Click on any skill tag
  document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.style.cursor = 'pointer';
    tag.addEventListener('click', () => {
      openSkillModal(tag.textContent.trim());
    });
  });

  // Close events
  closeBtn.addEventListener('click', closeSkillModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeSkillModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('active')) {
      closeSkillModal();
    }
  });
})();

// ── 14. LANGUAGE TOGGLE (i18n) ─────────────────────────────────────
(function initI18n() {
  const translations = {
    en: {
      nav_about: 'About',
      nav_skills: 'Skills',
      nav_projects: 'Projects',
      nav_contact: 'Contact',
      download_cv: 'Download CV',
      hero_badge: 'Urban & Regional Planning',
      hero_title_1: 'Data Analysis',
      hero_title_2: 'GIS Enthusiast.',
      hero_subtitle: 'Fresh Graduate in Urban and Regional Planning, specializing in WebGIS, Remote Sensing, and Spatial Data Analytics.',
      hero_cta_projects: 'View Projects',
      about_tag: 'About Me',
      about_title_1: 'Urban & Regional Planner',
      about_title_2: 'Spatial Data Analyst.',
      about_text_1: 'I am an Urban and Regional Planning graduate from Muhammadiyah University of Bulukumba (GPA 3.56). My academic and professional interests focus on environmental, urban, and regional analysis utilizing GIS and remote sensing.',
      about_text_2: 'I am passionate about integrating emerging technologies, particularly AI and programming, into spatial analysis. My goal is to leverage spatial data to provide accurate insights and support data-driven decision-making in urban planning.',
      meta_university: 'University',
      meta_location: 'Location',
      meta_status: 'Status',
      skills_tag: 'Technical Expertise',
      skills_title_1: 'Tools I use to analyze',
      skills_title_2: 'the world.',
      projects_tag: 'Projects & Case Studies',
      projects_title_1: 'Featured',
      projects_title_2: 'Projects.',
      filter_all: 'All',
      filter_gis: 'GIS Mapping',
      filter_stats: 'Statistics',
      filter_planning: 'Planning',
      no_projects: 'No projects found for this category.',
      contact_tag: 'Contact',
      contact_title: 'Ready to Collaborate?',
      contact_subtitle: "I'm open to job opportunities, freelance projects, or just chatting about data and spatial planning. Let's connect!",
      download_my_cv: 'Download My CV',
      send_email: 'Send Email',
      footer_text: 'All rights reserved © 2026',
      modal_problem: 'Problem',
      modal_method: 'Method',
      modal_result: 'Result',
      lock_title: 'Case Studies in Development',
      lock_subtitle: 'Coming Soon. Currently crafting the details.',
    },
    id: {
      nav_about: 'Tentang',
      nav_skills: 'Keahlian',
      nav_projects: 'Proyek',
      nav_contact: 'Kontak',
      download_cv: 'Unduh CV',
      hero_badge: 'Perencanaan Wilayah & Kota',
      hero_title_1: 'Analisis Data',
      hero_title_2: 'Peminat GIS.',
      hero_subtitle: 'Fresh Graduate Perencanaan Wilayah dan Kota, berspesialisasi dalam WebGIS, Penginderaan Jauh, dan Analitik Data Spasial.',
      hero_cta_projects: 'Lihat Proyek',
      about_tag: 'Tentang Saya',
      about_title_1: 'Perencana Wilayah & Kota',
      about_title_2: 'Analis Data Spasial.',
      about_text_1: 'Saya lulusan Perencanaan Wilayah dan Kota dari Universitas Muhammadiyah Bulukumba (IPK 3.56). Minat akademis dan profesional saya berfokus pada analisis lingkungan, perkotaan, dan regional menggunakan GIS dan penginderaan jauh.',
      about_text_2: 'Saya antusias mengintegrasikan teknologi terkini, khususnya AI dan pemrograman, ke dalam analisis spasial. Tujuan saya adalah memanfaatkan data spasial untuk memberikan wawasan akurat dan mendukung pengambilan keputusan berbasis data dalam perencanaan kota.',
      meta_university: 'Universitas',
      meta_location: 'Lokasi',
      meta_status: 'Status',
      skills_tag: 'Keahlian Teknis',
      skills_title_1: 'Alat yang saya gunakan',
      skills_title_2: 'untuk menganalisis dunia.',
      projects_tag: 'Proyek & Studi Kasus',
      projects_title_1: 'Proyek',
      projects_title_2: 'Unggulan.',
      filter_all: 'Semua',
      filter_gis: 'Pemetaan GIS',
      filter_stats: 'Statistik',
      filter_planning: 'Perencanaan',
      no_projects: 'Tidak ada proyek untuk kategori ini.',
      contact_tag: 'Kontak',
      contact_title: 'Siap Berkolaborasi?',
      contact_subtitle: 'Saya terbuka untuk peluang kerja, proyek freelance, atau sekadar ngobrol tentang data dan tata ruang. Mari terhubung!',
      download_my_cv: 'Unduh CV Saya',
      send_email: 'Kirim Email',
      footer_text: 'All rights reserved © 2026',
      modal_problem: 'Permasalahan',
      modal_method: 'Metode',
      modal_result: 'Hasil',
      lock_title: 'Studi Kasus dalam Pengembangan',
      lock_subtitle: 'Segera Hadir. Sedang menyusun detailnya.',
    },
  };

  let currentLang = localStorage.getItem('portfolioLang') || 'en';

  function applyTranslations(lang) {
    const t = translations[lang];
    if (!t) return;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (t[key] !== undefined) {
        el.textContent = t[key];
      }
    });

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Update page title
    document.title = lang === 'en'
      ? 'Portfolio — FADLI'
      : 'Portofolio — FADLI';
  }

  function updateToggleUI(lang) {
    const label = lang === 'en' ? 'EN' : 'ID';

    // Desktop toggle
    const langLabel = document.getElementById('langLabel');
    if (langLabel) langLabel.textContent = label;

    // Mobile toggle
    const langLabelM = document.getElementById('langLabelMobile');
    if (langLabelM) langLabelM.textContent = label;
  }

  function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'id' : 'en';
    localStorage.setItem('portfolioLang', currentLang);
    applyTranslations(currentLang);
    updateToggleUI(currentLang);
  }

  // Bind click events
  const desktopToggle = document.getElementById('langToggle');
  const mobileToggle = document.getElementById('langToggleMobile');
  if (desktopToggle) desktopToggle.addEventListener('click', toggleLanguage);
  if (mobileToggle) mobileToggle.addEventListener('click', toggleLanguage);

  // Apply on load
  applyTranslations(currentLang);
  updateToggleUI(currentLang);
})();
