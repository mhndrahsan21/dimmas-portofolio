// Bilingual Dictionary (ID / EN)
const translations = {
  id: {
    "nav.menu": "Menu",
    "nav.contact": "Contact",
    "nav.home": "Home",
    "nav.works": "Selected Works",
    "nav.profile": "Profile & Strengths",
    "nav.expertise": "Expertise & FAQ",
    "nav.resume": "View CV",
    "hero.greeting": "Halo, saya",
    "hero.bio":
      "Menggabungkan pengalaman nyata di 3 bisnis keluarga, 1 tahun handling jamaah umroh di Arab Saudi, serta keahlian UI/UX Design, Business Process & Marketing.",
    "hero.line3": "Business & Systems.",
    "hero.monoSub": "S1 SISTEM INFORMASI &bull; UI/UX, BUSINESS PROCESS &amp; MARKETING<br/>3 BISNIS KELUARGA &bull; 1 TAHUN HANDLING UMROH ARAB SAUDI",
    "hero.ctaWorks": "EXPLORE SELECTED WORKS &darr;",
    "tunnel.title": "From business process to real-world execution.",
    "about.m1": "Family Ventures",
    "about.m2": "Saudi Arabia",
    "about.m3": "Languages",
    "works.heading": "Bisnis nyata, pelayanan lapangan, dan desain sistem yang bergerak maju.",
    "works.sub": "Klik kartu mana saja untuk menonton video HD & detail studi kasus.",
    "works.seeCase": "See Case",
    "v1.lead": "<strong>MahendraAutoHouse</strong> — pemasaran unit kendaraan keluarga, komunikasi persuasif calon pembeli, dan negosiasi penawaran.",
    "v1.scopeNote": "Bisnis Keluarga &bull; Direct Sales, Negosiasi, dan Customer Retention di bidang otomotif.",
    "v2.lead": "<strong>Kost Endang Suprapti</strong> — pengelolaan properti hunian kos keluarga, promosi ketersediaan kamar, dan menjaga okupansi optimal.",
    "v2.scopeNote": "Bisnis Keluarga &bull; Property Operations, Tenant Care, dan pemasaran hunian berkelanjutan.",
    "v3.lead": "<strong>RUMINI Meat Supply</strong> — penjualan dan distribusi daging segar ke pelanggan rumah tangga maupun mitra usaha dengan kualitas konsisten.",
    "v3.scopeNote": "Bisnis Keluarga &bull; B2B/B2C Sales, Order Fulfillment, dan kontrol kesegaran produk.",
    "v4.lead": "<strong>Handling Jamaah Umroh</strong> — 1 tahun penuh di Arab Saudi melayani jamaah secara langsung bersama Muthawwif dengan Bahasa Arab aktif.",
    "v4.scopeNote": "Saudi Arabia (1 Tahun) &bull; Pilgrim Hospitality, Logistik Lapangan, &amp; 7 Dokumentasi Asli HD.",
    "v5.lead": "<strong>TRIMME App</strong> — studi kasus analisis sistem &amp; UI/UX booking antrean barbershop end-to-end dari riset, BPMN, ERD hingga prototipe.",
    "v5.scopeNote": "S1 Sistem Informasi &bull; User Research, BPO/BPMN, Database ERD, &amp; Figma UI/UX Prototype.",
    "prof.heading": "Berpikir terstruktur seperti analis sistem, bergerak sigap seperti praktisi lapangan.",
    "prof.lead": "Saya adalah mahasiswa semester 6 S1 Sistem Informasi yang tumbuh di lingkungan usaha nyata dan pengalaman pelayanan internasional. Kombinasi latar belakang akademik, kedisiplinan menghafal Al-Qur'an, dan kebiasaan berinteraksi langsung dengan banyak karakter orang membentuk cara kerja saya: tenang, komunikatif, dan berorientasi pada solusi.",
    "str.t1": "Komunikasi & Persuasi",
    "str.d1": "Terbiasa berkomunikasi langsung, bernegosiasi, dan membangun kepercayaan pelanggan dengan pendekatan yang jujur dan empatik.",
    "str.t2": "Berpikir Analitis & Sistematis",
    "str.d2": "Mampu memetakan masalah operasional menjadi alur kerja yang jelas, rapi, dan mudah dijalankan oleh tim maupun sistem digital.",
    "str.t3": "Adaptif & Tangguh di Lapangan",
    "str.d3": "Teruji menjaga ketenangan di situasi dinamis lintas budaya, cepat belajar hal baru, dan siap bekerja kolaboratif dalam tim.",
    "str.t4": "Disiplin & Multibahasa",
    "str.d4": "Latar belakang Tahfidz Al-Qur'an membentuk integritas serta konsistensi, didukung penguasaan Bahasa Indonesia, Arab, dan Inggris.",
    "pf.eduLbl": "PENDIDIKAN",
    "pf.eduVal": "S1 Sistem Informasi (Sem. 6)",
    "pf.langLbl": "BAHASA",
    "pf.statLbl": "STATUS",
    "pf.statVal": "Terbuka untuk Magang",
    "pf.cvBtn": "Lihat CV &rarr;",
    "exp.heading": "Dari analisis sistem hingga eksekusi pemasaran di lapangan.",
    "c1.title": "UI/UX, Coding & System Analysis",
    "c1.sub": "Pondasi teknis S1 Sistem Informasi untuk merancang produk digital dan proses bisnis yang terstruktur.",
    "c1.b1": "UI/UX Design, Wireframing & Prototyping (Figma)",
    "c1.b2": "Business Process Modeling (BPO / BPMN) & Flowchart",
    "c1.b3": "Database ERD, Normalization & MySQL / SQL",
    "c1.b4": "Web Development (VS Code, HTML/CSS/JS, PHP, Git)",
    "c2.title": "Marketing, Business Ops & Hospitality",
    "c2.sub": "Pengalaman lapangan langsung menjual produk, mengelola pelanggan, dan melayani jamaah internasional.",
    "c2.b1": "Direct Selling, Persuasive Communication & Negotiation",
    "c2.b2": "Operasional 3 Bisnis Keluarga (Otomotif, Properti, Daging)",
    "c2.b3": "1 Tahun Handling Jamaah Umroh & Kolaborasi Muthawwif",
    "c2.b4": "Komunikasi Lintas Budaya (Indonesia, Arab Fasih, Inggris)",
    "faq.q1": "01. Apa pengalaman terbesar saya di lapangan selama ini?",
    "faq.a1":
      "Selama 1 tahun di Arab Saudi, saya menangani jamaah umroh secara langsung dan berkolaborasi erat dengan para Muthawwif. Didukung kemampuan Bahasa Arab dari latar belakang menghafal Al-Qur'an, saya terbiasa menjaga ketenangan, koordinasi cepat, dan kepuasan jamaah di situasi nyata.",
    "faq.q2": "02. Bagaimana peran saya di 3 unit bisnis keluarga?",
    "faq.a2":
      "Saya membantu operasional harian, komunikasi calon pembeli, dan pemasaran langsung di MahendraAutoHouse (otomotif), Kost Endang Suprapti (properti kos), dan RUMINI Meat Supply (distribusi daging segar)—melatih naluri penjualan, negosiasi, dan kepercayaan pelanggan.",
    "faq.q3": "03. Posisi magang apa yang saya incar di semester 6 ini?",
    "faq.a3":
      "Saya terbuka untuk peran magang di bidang UI/UX Design, Business / System Analyst (BPMN & ERD), Digital Marketing / Sales, Business Operations, maupun Hospitality & Client Relations.",
    "faq.q4": "04. Bagaimana cara tercepat menghubungi atau mengajak kolaborasi?",
    "faq.a4":
      "Langsung klik tombol WhatsApp (+62 813-2768-2644) atau Gmail (mhndrstory21@gmail.com) di bagian bawah halaman—pesan Anda akan langsung terhubung ke saya tanpa perantara.",
    "contact.heading": "Mari bekerja sama.<br/>Siap berkontribusi.",
    "contact.nameLabel": "NAMA ANDA",
    "contact.emailLabel": "EMAIL ANDA",
    "contact.msgLabel": "PESAN",
    "contact.sendWa": "Kirim via WhatsApp &rarr;",
    "contact.sendGmail": "Kirim via Gmail &rarr;",
    "mac.status": "TERBUKA UNTUK MAGANG",
    "mac.headline": "Siap berkontribusi untuk tim Anda.",
    "mac.sub": "Dari analisis proses bisnis hingga eksekusi nyata di lapangan.",
  },
  en: {
    "nav.menu": "Menu",
    "nav.contact": "Contact",
    "nav.home": "Home",
    "nav.works": "Selected Works",
    "nav.profile": "Profile & Strengths",
    "nav.expertise": "Expertise & FAQ",
    "nav.resume": "View CV",
    "hero.greeting": "Hello, I'm",
    "hero.bio":
      "Combining hands-on experience across 3 family businesses, 1 year of Umrah pilgrim handling in Saudi Arabia, and Information Systems expertise in UI/UX, Business Process & Marketing.",
    "hero.line3": "Business & Systems.",
    "hero.monoSub": "B.SC. INFORMATION SYSTEMS &bull; UI/UX, BUSINESS PROCESS &amp; MARKETING<br/>3 FAMILY VENTURES &bull; 1 YEAR UMRAH HOSPITALITY IN SAUDI ARABIA",
    "hero.ctaWorks": "EXPLORE SELECTED WORKS &darr;",
    "tunnel.title": "From business process to real-world execution.",
    "about.m1": "Family Ventures",
    "about.m2": "Saudi Arabia",
    "about.m3": "Languages",
    "works.heading": "Real ventures, field hospitality, and system design that move ideas forward.",
    "works.sub": "Click any card to watch its HD showcase video & full case study.",
    "works.seeCase": "See Case",
    "v1.lead": "<strong>MahendraAutoHouse</strong> — supporting family vehicle marketing, persuasive buyer communication, and deal negotiation.",
    "v1.scopeNote": "Family Business &bull; Direct Sales, Negotiation, and Customer Retention in automotive.",
    "v2.lead": "<strong>Kost Endang Suprapti</strong> — managing family boarding house operations, room promotion, and maintaining optimal occupancy.",
    "v2.scopeNote": "Family Business &bull; Property Operations, Tenant Care, and sustainable residential marketing.",
    "v3.lead": "<strong>RUMINI Meat Supply</strong> — fresh meat sales and distribution to households and business partners with consistent quality.",
    "v3.scopeNote": "Family Business &bull; B2B/B2C Sales, Order Fulfillment, and fresh product quality control.",
    "v4.lead": "<strong>Umrah Pilgrim Handling</strong> — one full year in Saudi Arabia serving pilgrims directly alongside Muthawwifs in fluent Arabic.",
    "v4.scopeNote": "Saudi Arabia (1 Year) &bull; Pilgrim Hospitality, Field Logistics, &amp; 7 Real HD Field Docs.",
    "v5.lead": "<strong>TRIMME App</strong> — end-to-end barbershop booking &amp; queue system case study from user research, BPMN, and ERD to Figma UI/UX.",
    "v5.scopeNote": "B.Sc. Information Systems &bull; User Research, BPO/BPMN, Database ERD, &amp; Interactive Prototype.",
    "prof.heading": "Structured like a systems analyst, agile like a field operator.",
    "prof.lead": "I am a 6th-semester Information Systems undergraduate shaped by hands-on business environments and international hospitality. Combining academic rigor, the discipline of Qur'an memorization, and daily people-facing experience defines how I work: calm, communicative, and solution-driven.",
    "str.t1": "Communication & Persuasion",
    "str.d1": "Experienced in direct buyer conversations, negotiation, and building lasting trust through honest, empathetic communication.",
    "str.t2": "Analytical & Systems Thinking",
    "str.d2": "Skilled at breaking down operational bottlenecks into clear, structured workflows ready for teams and digital systems.",
    "str.t3": "Field Resilience & Adaptability",
    "str.d3": "Proven composure in fast-moving, cross-cultural environments — a quick learner who thrives in collaborative teams.",
    "str.t4": "Discipline & Multilingual",
    "str.d4": "Grounded by a Tahfidz Al-Qur'an background that instills integrity and consistency, fluent in Indonesian, Arabic, and working English.",
    "pf.eduLbl": "EDUCATION",
    "pf.eduVal": "B.Sc. Information Systems (Sem. 6)",
    "pf.langLbl": "LANGUAGES",
    "pf.statLbl": "AVAILABILITY",
    "pf.statVal": "Open for Internship",
    "pf.cvBtn": "View CV &rarr;",
    "exp.heading": "From system analysis to real-world marketing execution.",
    "c1.title": "UI/UX, Coding & System Analysis",
    "c1.sub": "B.Sc. Information Systems technical foundation for crafting digital products and structured business workflows.",
    "c1.b1": "UI/UX Design, Wireframing & Prototyping (Figma)",
    "c1.b2": "Business Process Modeling (BPO / BPMN) & Flowcharts",
    "c1.b3": "Database ERD, Normalization & MySQL / SQL",
    "c1.b4": "Web Development (VS Code, HTML/CSS/JS, PHP, Git)",
    "c2.title": "Marketing, Business Ops & Hospitality",
    "c2.sub": "Real-world field execution in direct sales, customer management, and international pilgrim hospitality.",
    "c2.b1": "Direct Selling, Persuasive Communication & Negotiation",
    "c2.b2": "Operations across 3 Family Businesses (Auto, Property, Meat)",
    "c2.b3": "1 Year Umrah Pilgrim Handling & Muthawwif Collaboration",
    "c2.b4": "Cross-Cultural Communication (Indonesian, Fluent Arabic, English)",
    "faq.q1": "01. What is my biggest real-world field experience so far?",
    "faq.a1":
      "I spent 1 full year in Saudi Arabia directly serving Umrah pilgrims and collaborating closely with local Muthawwifs. Backed by Arabic fluency from my Qur'an memorization background, I learned to coordinate calmly and solve on-site challenges quickly.",
    "faq.q2": "02. What is my role across the 3 family business units?",
    "faq.a2":
      "I support daily operations, customer inquiries, and direct marketing across MahendraAutoHouse (automotive), Kost Endang Suprapti (property), and RUMINI Meat Supply (fresh meat distribution).",
    "faq.q3": "03. Which internship roles am I targeting for Semester 6?",
    "faq.a3":
      "I am open for internships in UI/UX Design, Business / System Analysis (BPMN & ERD), Digital Marketing / Sales, Business Operations, or Client Hospitality.",
    "faq.q4": "04. What is the fastest way to reach me?",
    "faq.a4":
      "Click the WhatsApp (+62 813-2768-2644) or Gmail (mhndrstory21@gmail.com) button at the bottom of the page to connect directly with me.",
    "contact.heading": "Let's get to work.<br/>Ready to contribute.",
    "contact.nameLabel": "YOUR NAME",
    "contact.emailLabel": "YOUR EMAIL",
    "contact.msgLabel": "MESSAGE",
    "contact.sendWa": "Send via WhatsApp &rarr;",
    "contact.sendGmail": "Send via Gmail &rarr;",
    "mac.status": "OPEN FOR INTERNSHIP",
    "mac.headline": "Ready to build &amp; grow with your team.",
    "mac.sub": "From structured system design to real-world execution.",
  },
};

const switcherSlides = [
  {
    media: { src: "images/profile-hd.jpg", pos: "center 38%", title: "Business & Sales", sub: "3 Family Ventures • Direct Negotiation", showLangCard: false },
    id: {
      kicker: "// 01 — ENTREPRENEURIAL MINDSET",
      quote: "“Kepercayaan pelanggan dibangun dari komunikasi yang jujur, respons cepat, dan eksekusi konsisten di lapangan.”",
      detail:
        "Aktif membantu tiga lini bisnis keluarga—MahendraAutoHouse, Kost Endang Suprapti, dan RUMINI Meat Supply—membuat saya terbiasa langsung menjual, bernegosiasi, dan menjaga kepuasan pembeli.",
      pills: ["Direct Selling", "Negotiation", "3 Business Units", "Customer Retention"],
    },
    en: {
      kicker: "// 01 — ENTREPRENEURIAL MINDSET",
      quote: "“Customer trust is built through honest communication, fast response, and consistent execution in the field.”",
      detail:
        "Supporting three family ventures—MahendraAutoHouse, Kost Endang Suprapti, and RUMINI Meat Supply—sharpened my instincts in direct sales, negotiation, and buyer care.",
      pills: ["Direct Selling", "Negotiation", "3 Business Units", "Customer Retention"],
    },
  },
  {
    media: { src: "images/trimme/trimme-brand-thumb.png", pos: "center 48%", title: "UI/UX & System Design", sub: "S1 Sistem Informasi • Figma, BPMN & ERD 3NF", showLangCard: false },
    id: {
      kicker: "// 02 — S1 SISTEM INFORMASI (SEM. 6)",
      quote: "“Menghubungkan alur proses bisnis yang rapi dengan antarmuka UI/UX yang bersih dan mudah dipakai.”",
      detail:
        "Di perkuliahan Sistem Informasi, saya mendalami UI/UX Design (Figma), Business Process Modeling (BPMN), Database ERD/MySQL, serta coding web dengan VS Code, HTML/CSS/JS, dan PHP—terbukti lewat studi kasus TRIMME App.",
      pills: ["UI/UX Design", "BPMN & Flowchart", "PHP & MySQL", "TRIMME Case Study"],
    },
    en: {
      kicker: "// 02 — B.SC. INFORMATION SYSTEMS (SEM. 6)",
      quote: "“Bridging structured business processes with clean, intuitive UI/UX interfaces.”",
      detail:
        "Through my Information Systems coursework, I practice UI/UX Design (Figma), Business Process Modeling (BPMN), Database ERD/MySQL, and web coding (VS Code, HTML/CSS/JS, PHP)—demonstrated in the TRIMME App case study.",
      pills: ["UI/UX Design", "BPMN & Flowchart", "PHP & MySQL", "TRIMME Case Study"],
    },
  },
  {
    media: { src: "images/saudi/saudi-handling.jpg", pos: "center 52%", title: "Saudi Arabia • 1 Year", sub: "Pilgrim Handling & Muthawwif Collaboration", showLangCard: false },
    id: {
      kicker: "// 03 — 1 YEAR IN SAUDI ARABIA",
      quote: "“Satu tahun menangani jamaah umroh di Arab Saudi mengajarkan empati, ketenangan, dan koordinasi lintas budaya.”",
      detail:
        "Berkolaborasi langsung dengan para Muthawwif di lapangan serta melayani ratusan kebutuhan jamaah setiap hari menggunakan Bahasa Indonesia dan Bahasa Arab secara aktif.",
      pills: ["1 Year Saudi Arabia", "Muthawwif Collab", "Pilgrim Hospitality", "On-Site Ops"],
    },
    en: {
      kicker: "// 03 — 1 YEAR IN SAUDI ARABIA",
      quote: "“One year serving Umrah pilgrims in Saudi Arabia taught me empathy, composure, and cross-cultural coordination.”",
      detail:
        "Collaborated directly with local Muthawwifs on-site while serving pilgrims daily using both Indonesian and fluent conversational Arabic.",
      pills: ["1 Year Saudi Arabia", "Muthawwif Collab", "Pilgrim Hospitality", "On-Site Ops"],
    },
  },
  {
    media: { src: "images/saudi/saudi-nabawi.jpg", pos: "center 35%", title: "Languages & Values", sub: "Indonesian • Arabic • English", showLangCard: true },
    id: {
      kicker: "// 04 — LANGUAGES & PERSONAL VALUES",
      quote: "“Latar belakang menghafal Al-Qur'an membentuk kedisiplinan, integritas, dan kelancaran Bahasa Arab saya.”",
      detail:
        "Menguasai Bahasa Indonesia (Native), Bahasa Arab (Fasih/Percakapan), dan Bahasa Inggris (Menengah)—siap berkomunikasi profesional di lingkungan kerja modern maupun internasional.",
      pills: ["Bahasa Indonesia (Native)", "العربية Arabic (Fluent)", "English (Working)", "Tahfidz Discipline"],
    },
    en: {
      kicker: "// 04 — LANGUAGES & PERSONAL VALUES",
      quote: "“My Qur'an memorization background shaped my discipline, integrity, and Arabic fluency.”",
      detail:
        "Proficient in Indonesian (Native), Arabic (Fluent/Conversational), and English (Working)—ready to communicate professionally in modern and international teams.",
      pills: ["Indonesian (Native)", "العربية Arabic (Fluent)", "English (Working)", "Tahfidz Discipline"],
    },
  },
];

let currentLang = "id";
let activeSlide = 0;

function applyLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang] || translations.id;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.innerHTML = dict[k];
  });
  const langBtn = document.getElementById("langSwitchBtn");
  if (langBtn) langBtn.textContent = lang.toUpperCase();
}

document.getElementById("langSwitchBtn")?.addEventListener("click", () => {
  applyLanguage(currentLang === "id" ? "en" : "id");
});

// 1. CINEMATIC ORBITAL SPLIT-CURTAIN PRELOADER (DELIBERATE ~2.4s PACE + SATELLITE ORBIT)
(function initPreloader() {
  const preloader = document.getElementById("preloader");
  const fillEl = document.getElementById("preloaderFill");
  const pctEl = document.getElementById("preloaderPct");
  const statusEl = document.getElementById("preloaderStatus");
  const satEl = preloader?.querySelector(".orbit-satellite");
  if (!preloader || !fillEl || !pctEl) return;

  const startTime = performance.now();
  const duration = 2400; // deliberate, calm, luxury pacing

  function step(now) {
    const t = Math.min(1, (now - startTime) / duration);
    // Smooth ease-in-out-cubic curve so start and finish both feel poised & unhurried
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const pct = Math.round(eased * 100);

    pctEl.textContent = `${String(pct).padStart(2, "0")}%`;
    fillEl.style.width = `${(eased * 100).toFixed(2)}%`;

    // Glide tiny luminous satellite dot smoothly along the outer elliptical orbit (rx=196, ry=54)
    if (satEl) {
      const angle = eased * Math.PI * 2.15 - 0.35;
      satEl.setAttribute("cx", (210 + Math.cos(angle) * 196).toFixed(1));
      satEl.setAttribute("cy", (90 + Math.sin(angle) * 54).toFixed(1));
    }

    // Subtle live status whisper progression
    if (statusEl) {
      if (pct < 36) statusEl.textContent = "INITIALIZING SYSTEMS";
      else if (pct < 78) statusEl.textContent = "MAPPING BUSINESS & DESIGN";
      else statusEl.textContent = "READY TO EXPLORE";
    }

    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      // Poised 340ms pause at 100% before smoothly parting the split curtains
      setTimeout(() => preloader.classList.add("reveal"), 340);
      setTimeout(() => preloader.classList.add("done"), 1320);
    }
  }
  requestAnimationFrame(step);
})();

// 2. EXACT WELLSPIN 3D BOWL + THROAT ACCRETION GALAXY (4-PASS GPU SHADER)
function bowlSurfaceY(r) {
  const yf = -9.0 / (r * 0.45 + 0.35) - 5.5 * Math.exp(-r * 0.32);
  const bowl = 36.0 * Math.pow(r / 90.0, 1.6);
  return yf + bowl;
}

function smoothstep(edge0, edge1, x) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function initHeroVortex() {
  const canvas = document.getElementById("vortexCanvas");
  const track = document.getElementById("home");
  const stickyEl = track?.querySelector(".hero-sticky-viewport");
  const introEl = document.getElementById("heroStageIntro");
  const centerStack = introEl?.querySelector(".hero-center-stack");
  const bottomCaption = introEl?.querySelector(".hero-bottom-caption");
  const bloomCore = document.getElementById("bloomCore");
  const bloomWhite = document.getElementById("bloomWhite");
  if (!canvas || !track || typeof THREE === "undefined") return;

  const isMobile = window.innerWidth < 768;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
  const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2);
  renderer.setPixelRatio(dpr);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(57.3, 1, 0.1, 900);

  let lastResizeW = 0;
  let lastResizeH = 0;
  function resize(force = false) {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    // Ignore minor mobile URL-bar height shifts (<120px) during scroll to prevent WebGL stutter
    if (!force && isMobile && w === lastResizeW && Math.abs(h - lastResizeH) < 120) return;
    lastResizeW = w;
    lastResizeH = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize(true);
  window.addEventListener("resize", () => resize(false));

  const uniforms = {
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uHole: { value: 1.0 },
    uPixelRatio: { value: dpr },
  };

  // Shared GLSL surface & lighting helper matching Wellspin's exact upward bowl + deeper dark throat tunnel
  const BOWL_GLSL = `
    uniform float uHole;
    float bowlY(float r) {
      float yf = -9.0 / (r * 0.45 + 0.35) - 5.5 * exp(-r * 0.32);
      float bowl = 36.0 * pow(clamp(r / 90.0, 0.0, 1.5), 1.6);
      return yf + bowl;
    }
    float throatMask(float r) {
      float yf = -9.0 / (r * 0.45 + 0.35);
      float darkHole = smoothstep(-3.4, -1.25, yf);
      // As camera dives into the throat (uHole: 1 -> 0), deep throat rings illuminate 360deg around you like a tunnel!
      return mix(1.0, darkHole, uHole);
    }
    float brightnessShape(float r, float zWorld) {
      float rimBand = exp(-pow((r - 32.5) / 5.2, 2.0)) * 0.78;
      float innerSwirl = smoothstep(26.0, 5.5, r) * 0.38;
      float outerFade = smoothstep(94.0, 46.0, r) * 0.65 + 0.35;
      // Gently dim far upper wall behind hero headline when at rest; lift during tunnel dive
      float farDim = mix(1.0, 0.38, smoothstep(32.0, 76.0, r) * smoothstep(8.0, -34.0, zWorld) * uHole);
      return (0.44 + rimBand + innerSwirl) * outerFade * farDim * throatMask(r);
    }
  `;

  // --- LAYER A: FRAGMENTED ORBITAL DOT-ARCS + INTER-RING & OUTER COSMIC DUST ---
  const ptCount = isMobile ? 24000 : 145000;
  const pPos = new Float32Array(ptCount * 3);
  const pRad = new Float32Array(ptCount);
  const pAng = new Float32Array(ptCount);
  const pSpd = new Float32Array(ptCount);
  const pY = new Float32Array(ptCount);
  const pSz = new Float32Array(ptCount);
  const pAl = new Float32Array(ptCount);
  const pSeed = new Float32Array(ptCount);

  // 80% grouped into crisp fragmented concentric dotted arcs with uniform angular spacing
  const arcTarget = Math.floor(ptCount * 0.8);
  let idx = 0;
  const numArcs = isMobile ? 260 : 1150;
  for (let aIdx = 0; aIdx < numArcs && idx < arcTarget; aIdx++) {
    // Distribute rings densely across inner throat, mid disk, bright rim (26..36), and sweeping outer bowl (36..90)
    const u = Math.random();
    let r;
    if (u < 0.28) {
      r = 1.15 + Math.pow(Math.random(), 1.2) * 12.5; // deep inner swirling throat tunnel walls
    } else if (u < 0.58) {
      r = 12.0 + Math.random() * 19.0; // mid disk concentric rings
    } else if (u < 0.78) {
      r = 28.0 + (Math.random() - 0.5) * 9.0; // bright dense rim band around r=32.5
    } else {
      r = 35.0 + Math.pow(Math.random(), 0.95) * 55.0; // sweeping outer upper/lower bowl walls
    }

    const startAng = Math.random() * Math.PI * 2;
    const stepAng = (0.0065 + Math.random() * 0.017) * (r < 12 ? 1.45 : 1.0);
    const dotsInArc = Math.min(arcTarget - idx, 55 + Math.floor(Math.random() * 165));
    const arcAlpha = 0.28 + Math.random() * 0.62;
    const arcYJitter = (Math.random() - 0.5) * (0.08 + r * 0.005);

    for (let j = 0; j < dotsInArc; j++) {
      const t = j / Math.max(1, dotsInArc - 1);
      // Taper arc ends smoothly so arcs look like natural cosmic streams
      const endFade = Math.sin(t * Math.PI);
      const rLocal = r + (Math.random() - 0.5) * (0.04 + r * 0.003);
      pRad[idx] = rLocal;
      pAng[idx] = startAng + j * stepAng;
      pSpd[idx] = 1.65 / Math.pow(Math.max(1.8, rLocal), 1.18);
      pY[idx] = arcYJitter + (Math.random() - 0.5) * 0.07;
      pSz[idx] = 0.78 + Math.random() * 1.12;
      pAl[idx] = arcAlpha * (0.25 + 0.75 * endFade);
      pSeed[idx] = Math.random() * 6.2831;
      idx++;
    }
  }

  // Remaining 20%: fine inter-ring & outer sweeping cosmic dust
  for (; idx < ptCount; idx++) {
    const r = 2.0 + Math.pow(Math.random(), 0.85) * 90.0;
    pRad[idx] = r;
    pAng[idx] = Math.random() * Math.PI * 2;
    pSpd[idx] = 1.65 / Math.pow(Math.max(1.8, r), 1.18);
    pY[idx] = (Math.random() - 0.5) * (0.35 + r * 0.032);
    pSz[idx] = 0.72 + Math.random() * 1.0;
    pAl[idx] = 0.12 + Math.random() * 0.38;
    pSeed[idx] = Math.random() * 6.2831;
  }

  const ptGeo = new THREE.BufferGeometry();
  ptGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  ptGeo.setAttribute("aRadius", new THREE.BufferAttribute(pRad, 1));
  ptGeo.setAttribute("aAngle", new THREE.BufferAttribute(pAng, 1));
  ptGeo.setAttribute("aSpeed", new THREE.BufferAttribute(pSpd, 1));
  ptGeo.setAttribute("aYJitter", new THREE.BufferAttribute(pY, 1));
  ptGeo.setAttribute("aSize", new THREE.BufferAttribute(pSz, 1));
  ptGeo.setAttribute("aAlpha", new THREE.BufferAttribute(pAl, 1));
  ptGeo.setAttribute("aSeed", new THREE.BufferAttribute(pSeed, 1));

  const ptMat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float aRadius;
      attribute float aAngle;
      attribute float aSpeed;
      attribute float aYJitter;
      attribute float aSize;
      attribute float aAlpha;
      attribute float aSeed;
      uniform float uTime;
      uniform float uScroll;
      uniform float uPixelRatio;
      varying float vAlpha;
      ${BOWL_GLSL}

      void main() {
        float ang = aAngle + uTime * aSpeed;
        float y = bowlY(aRadius) + aYJitter;
        vec3 pos = vec3(cos(ang) * aRadius, y, sin(ang) * aRadius);

        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPos;

        float dist = max(6.0, -mvPos.z);
        gl_PointSize = clamp(aSize * (34.0 / dist) * uPixelRatio, 0.85, 2.2);

        float twinkle = 0.76 + 0.24 * sin(uTime * 2.4 + aSeed);
        vAlpha = clamp(aAlpha * brightnessShape(aRadius, pos.z) * twinkle, 0.0, 0.95);
      }
    `,
    fragmentShader: `
      varying float vAlpha;
      void main() {
        if (vAlpha < 0.008) discard;
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float sprite = smoothstep(0.5, 0.12, d);
        gl_FragColor = vec4(0.92, 0.95, 0.99, sprite * vAlpha);
      }
    `,
  });
  const ptObj = new THREE.Points(ptGeo, ptMat);
  ptObj.frustumCulled = false;
  scene.add(ptObj);

  // --- LAYER B: SHORT CURVE-HUGGING MOTION-BLUR STREAKS (SEG = 0.045 RAD, QUADRATIC FALLOFF) ---
  const segCount = isMobile ? 6500 : 42000;
  const sPos = new Float32Array(segCount * 2 * 3);
  const sRad = new Float32Array(segCount * 2);
  const sAng = new Float32Array(segCount * 2);
  const sSpd = new Float32Array(segCount * 2);
  const sY = new Float32Array(segCount * 2);
  const sTail = new Float32Array(segCount * 2);
  const sAlpha = new Float32Array(segCount * 2);

  for (let i = 0; i < segCount; i++) {
    const u = Math.random();
    let r;
    if (u < 0.25) {
      r = 2.6 + Math.pow(Math.random(), 1.1) * 14.0;
    } else if (u < 0.65) {
      r = 16.0 + Math.random() * 22.0;
    } else {
      r = 36.0 + Math.pow(Math.random(), 0.95) * 54.0;
    }
    const baseA = Math.random() * Math.PI * 2;
    const segLen = 0.032 + Math.random() * 0.028; // tight 0.045 rad curved-aligned hairlines
    const spd = 1.65 / Math.pow(Math.max(1.8, r), 1.18);
    const yj = (Math.random() - 0.5) * (0.09 + r * 0.006);
    const al = 0.16 + Math.random() * 0.34;

    const v0 = i * 2;
    const v1 = v0 + 1;
    sRad[v0] = r; sAng[v0] = baseA - segLen; sSpd[v0] = spd; sY[v0] = yj; sTail[v0] = 0.0; sAlpha[v0] = al;
    sRad[v1] = r; sAng[v1] = baseA;          sSpd[v1] = spd; sY[v1] = yj; sTail[v1] = 1.0; sAlpha[v1] = al;
  }

  const segGeo = new THREE.BufferGeometry();
  segGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
  segGeo.setAttribute("aRadius", new THREE.BufferAttribute(sRad, 1));
  segGeo.setAttribute("aAngle", new THREE.BufferAttribute(sAng, 1));
  segGeo.setAttribute("aSpeed", new THREE.BufferAttribute(sSpd, 1));
  segGeo.setAttribute("aYJitter", new THREE.BufferAttribute(sY, 1));
  segGeo.setAttribute("aTail", new THREE.BufferAttribute(sTail, 1));
  segGeo.setAttribute("aAlpha", new THREE.BufferAttribute(sAlpha, 1));

  const segMat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float aRadius;
      attribute float aAngle;
      attribute float aSpeed;
      attribute float aYJitter;
      attribute float aTail;
      attribute float aAlpha;
      uniform float uTime;
      uniform float uScroll;
      varying float vTail;
      varying float vAlpha;
      ${BOWL_GLSL}

      void main() {
        float ang = aAngle + uTime * aSpeed;
        float y = bowlY(aRadius) + aYJitter;
        vec3 pos = vec3(cos(ang) * aRadius, y, sin(ang) * aRadius);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        vTail = aTail;
        vAlpha = aAlpha * brightnessShape(aRadius, pos.z);
      }
    `,
    fragmentShader: `
      varying float vTail;
      varying float vAlpha;
      void main() {
        float fade = vTail * vTail * vAlpha;
        if (fade < 0.005) discard;
        gl_FragColor = vec4(0.88, 0.92, 0.97, fade);
      }
    `,
  });
  const segObj = new THREE.LineSegments(segGeo, segMat);
  segObj.frustumCulled = false;
  scene.add(segObj);

  // --- LAYER C: SMOOTH MODULATED LONG-EXPOSURE CONCENTRIC RINGS ---
  const ringRadii = [];
  const rScale = isMobile ? 0.52 : 1.0;
  // Inner throat tunnel (1.15..8.5) — denser walls for deep plunge
  const nInner = Math.round(36 * rScale);
  for (let i = 0; i < nInner; i++) ringRadii.push({ r: 1.15 + (i / nInner) * 7.35, amp: 0.16 });
  // Mid disk (8.5..27)
  const nMid = Math.round(66 * rScale);
  for (let i = 0; i < nMid; i++) ringRadii.push({ r: 8.5 + (i / nMid) * 18.5, amp: 0.16 });
  // Bright rim band (27..36.5)
  const nRim = Math.round(48 * rScale);
  for (let i = 0; i < nRim; i++) ringRadii.push({ r: 27.0 + (i / nRim) * 9.5, amp: 0.24 });
  // Sweeping outer bowl (37..88)
  const nOut = Math.round(44 * rScale);
  for (let i = 0; i < nOut; i++) ringRadii.push({ r: 37.0 + Math.pow(i / nOut, 1.1) * 51.0, amp: 0.14 });

  const segsPerRing = isMobile ? 48 : 128;
  const totalRingVerts = ringRadii.length * segsPerRing * 2;
  const rPos = new Float32Array(totalRingVerts * 3);
  const rRad = new Float32Array(totalRingVerts);
  const rAng = new Float32Array(totalRingVerts);
  const rAmp = new Float32Array(totalRingVerts);
  const rPhase = new Float32Array(totalRingVerts);

  let rv = 0;
  ringRadii.forEach((ring) => {
    const phase = Math.random() * Math.PI * 2;
    const yOff = (Math.random() - 0.5) * 0.06;
    const yVal = bowlSurfaceY(ring.r) + yOff;
    for (let s = 0; s < segsPerRing; s++) {
      const a0 = (s / segsPerRing) * Math.PI * 2;
      const a1 = ((s + 1) / segsPerRing) * Math.PI * 2;
      // Vertex 0
      rPos[rv * 3] = Math.cos(a0) * ring.r;
      rPos[rv * 3 + 1] = yVal;
      rPos[rv * 3 + 2] = Math.sin(a0) * ring.r;
      rRad[rv] = ring.r;
      rAng[rv] = a0;
      rAmp[rv] = ring.amp;
      rPhase[rv] = phase;
      rv++;
      // Vertex 1
      rPos[rv * 3] = Math.cos(a1) * ring.r;
      rPos[rv * 3 + 1] = yVal;
      rPos[rv * 3 + 2] = Math.sin(a1) * ring.r;
      rRad[rv] = ring.r;
      rAng[rv] = a1;
      rAmp[rv] = ring.amp;
      rPhase[rv] = phase;
      rv++;
    }
  });

  const ringGeo = new THREE.BufferGeometry();
  ringGeo.setAttribute("position", new THREE.BufferAttribute(rPos, 3));
  ringGeo.setAttribute("aRadius", new THREE.BufferAttribute(rRad, 1));
  ringGeo.setAttribute("aAngle", new THREE.BufferAttribute(rAng, 1));
  ringGeo.setAttribute("aAmp", new THREE.BufferAttribute(rAmp, 1));
  ringGeo.setAttribute("aPhase", new THREE.BufferAttribute(rPhase, 1));

  const ringMat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float aRadius;
      attribute float aAngle;
      attribute float aAmp;
      attribute float aPhase;
      uniform float uTime;
      varying float vAlpha;
      ${BOWL_GLSL}

      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        // Organic slow-drifting long-exposure modulation so rings fade naturally in/out
        float drift = aAngle - uTime * (0.35 / pow(max(2.0, aRadius), 0.9));
        float mod1 = 0.5 + 0.5 * sin(drift * 3.0 + aPhase);
        float mod2 = 0.5 + 0.5 * sin(drift * 7.0 - aPhase * 1.7);
        float organic = pow(mod1 * 0.65 + mod2 * 0.35, 1.5);
        vAlpha = aAmp * organic * brightnessShape(aRadius, position.z);
      }
    `,
    fragmentShader: `
      varying float vAlpha;
      void main() {
        if (vAlpha < 0.006) discard;
        gl_FragColor = vec4(0.86, 0.90, 0.96, vAlpha);
      }
    `,
  });
  const ringObj = new THREE.LineSegments(ringGeo, ringMat);
  ringObj.frustumCulled = false;
  scene.add(ringObj);

  // --- LAYER D: DISTANT SPHERICAL BACKGROUND STARS ---
  const starCount = isMobile ? 900 : 4000;
  const stPos = new Float32Array(starCount * 3);
  const stAl = new Float32Array(starCount);
  for (let i = 0; i < starCount; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);
    const R = 360.0 + Math.random() * 80.0;
    stPos[i * 3] = R * Math.sin(phi) * Math.cos(theta);
    stPos[i * 3 + 1] = R * Math.cos(phi);
    stPos[i * 3 + 2] = R * Math.sin(phi) * Math.sin(theta);
    stAl[i] = 0.14 + Math.random() * 0.45;
  }
  const stGeo = new THREE.BufferGeometry();
  stGeo.setAttribute("position", new THREE.BufferAttribute(stPos, 3));
  stGeo.setAttribute("aAlpha", new THREE.BufferAttribute(stAl, 1));
  const stMat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float aAlpha;
      uniform float uPixelRatio;
      varying float vAlpha;
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(1.15 * uPixelRatio, 0.9, 1.7);
        vAlpha = aAlpha;
      }
    `,
    fragmentShader: `
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        gl_FragColor = vec4(0.92, 0.95, 1.0, smoothstep(0.5, 0.1, d) * vAlpha);
      }
    `,
  });
  const stObj = new THREE.Points(stGeo, stMat);
  stObj.frustumCulled = false;
  scene.add(stObj);

  let mx = 0;
  let my = 0;
  window.addEventListener("mousemove", (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2.0;
    my = (e.clientY / window.innerHeight - 0.5) * 2.0;
  });

  let smoothMx = 0;
  let smoothMy = 0;
  let lerpedP = 0;
  let simTime = 0;
  let lastNow = performance.now();
  const coreWorld = new THREE.Vector3(0, -16.5, 0);
  const coreProj = new THREE.Vector3();

  function animate(now) {
    requestAnimationFrame(animate);
    if (document.querySelector(".modal-backdrop.open")) {
      lastNow = now;
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
    lastNow = now;

    const trackRect = track.getBoundingClientRect();
    const viewH = stickyEl ? stickyEl.offsetHeight : window.innerHeight;
    const scrollable = Math.max(1, track.offsetHeight - viewH);
    if (trackRect.bottom < -160) return;

    const rawP = Math.min(1, Math.max(0, -trackRect.top / scrollable));
    // Exact Wellspin exponential damping (slightly snappier on mobile touch inertia)
    const damp = 1 - Math.exp(-dt * (isMobile ? 9.5 : 7.0));
    lerpedP += (rawP - lerpedP) * damp;
    if (Math.abs(rawP - lerpedP) < 0.0004) lerpedP = rawP;
    smoothMx += (mx - smoothMx) * (1 - Math.exp(-dt * 4.5));
    smoothMy += (my - smoothMy) * (1 - Math.exp(-dt * 4.5));

    const e = lerpedP;
    // Continuous quadratic acceleration into the tunnel (zero jump when scrolling up/down)
    simTime += dt * (1.0 + 3.4 * e * e);
    uniforms.uTime.value = simTime;
    uniforms.uScroll.value = e;
    uniforms.uHole.value = 1.0 - smoothstep(0.30, 0.70, e);

    // --- EXACT WELLSPIN DEEP SPIRAL CAMERA FLIGHT INTO THROAT TUNNEL (ADAPTIVE FOR PORTRAIT MOBILE!) ---
    const isPortrait = camera.aspect < 0.85;
    const swayScale = 0.3 + 0.7 * (1.0 - e);
    const radStart = isPortrait ? 52.0 : 47.0;
    const rad = radStart * Math.pow(Math.max(0, 1.0 - e), 1.25) + 0.45;
    const ang = 1.5708 + e * 3.4 + smoothMx * 0.055 * swayScale + Math.sin(now * 0.00022) * 0.012;
    const clearance = ((isPortrait ? 2.4 : 1.7) * (1.0 - e) + 0.85 * e) + smoothMy * 0.85 * swayScale;
    const camY = Math.max(-11.8, bowlSurfaceY(rad) + clearance);

    camera.position.set(Math.cos(ang) * rad, camY, Math.sin(ang) * rad);

    // Smooth lookAt pan from grazing off-center [-15, 2, 0] deep down into throat axis [0, -16.5, 0]
    const tt = smoothstep(0.08, 0.78, e);
    const baseLookX = isPortrait ? -5.5 : -15.0;
    const lookX = baseLookX * (1.0 - tt);
    const lookY = 2.0 * (1.0 - tt) + -16.5 * tt;
    camera.lookAt(lookX, lookY, 0);

    // Cinematic banking roll as camera spirals deep down the throat (up to 0.62 rad)
    const roll = -smoothMx * 0.025 * swayScale + Math.sin(now * 0.00027) * 0.009 + e * e * 0.62;
    camera.rotateZ(roll);

    // Quadratic FOV widening (adaptive base FOV on portrait mobile so full bowl rim stays framed!)
    const baseFov = isPortrait ? 72.0 : 57.3;
    const maxFov = isPortrait ? 108.0 : 104.0;
    const targetFov = baseFov + (maxFov - baseFov) * (e * e);
    if (Math.abs(camera.fov - targetFov) > 0.04) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }

    // --- EXACT WELLSPIN HERO COPY FLY-THROUGH ZOOM (FLIES PAST CAMERA INTO TUNNEL!) ---
    if (introEl) {
      const i = Math.min(1, e / 0.42);
      const flown = i >= 1;
      introEl.style.visibility = flown ? "hidden" : "visible";
      introEl.style.pointerEvents = i < 0.35 ? "auto" : "none";
      if (!flown) {
        const copyOpacity = 1.0 - smoothstep(0.28, 0.96, i);
        const zoomMain = Math.exp(2.35 * i);
        const zoomLede = Math.exp(1.85 * i);
        introEl.style.opacity = String(copyOpacity);
        if (centerStack) centerStack.style.transform = `scale(${zoomMain.toFixed(4)})`;
        if (bottomCaption) {
          bottomCaption.style.transform = `scale(${zoomLede.toFixed(4)})`;
          bottomCaption.style.opacity = String(1.0 - smoothstep(0.12, 0.7, i));
        }
      }
    }

    // --- DELAYED DEEP-TUNNEL RADIAL CORE BLOOM -> SEAMLESS PURE WHITE ---
    // Keeps the full deep starry tunnel dark & visible until e=0.56, finishing 100% pure white by e=0.95 (zero iOS/Android seam)
    const coreGlow = smoothstep(0.56, 0.92, e);
    const whiteout = smoothstep(0.82, 0.95, e);

    if (bloomCore) {
      if (coreGlow > 0.002) {
        coreProj.copy(coreWorld).project(camera);
        const cx = ((coreProj.x * 0.5 + 0.5) * 100).toFixed(2);
        const cy = (((-coreProj.y) * 0.5 + 0.5) * 100).toFixed(2);
        // Tight pinpoint at e=0.40 expanding smoothly outward across the viewport by e=0.94
        const radiusPct = (6 + Math.pow(coreGlow, 1.35) * 115).toFixed(1);
        bloomCore.style.opacity = String(Math.min(1, coreGlow * 1.15));
        bloomCore.style.background = `radial-gradient(circle ${radiusPct}vmax at ${cx}% ${cy}%, rgba(255,255,255,1) 0%, rgba(242,247,255,0.88) 22%, rgba(210,224,240,0.34) 50%, rgba(255,255,255,0) 78%)`;
      } else {
        bloomCore.style.opacity = "0";
      }
    }

    if (bloomWhite) {
      bloomWhite.style.opacity = String(whiteout);
    }

    if (whiteout < 0.998) {
      renderer.render(scene, camera);
    }
  }
  requestAnimationFrame(animate);
}
window.addEventListener("load", initHeroVortex);

// 2B. CURVED 3D STARLIGHT FUNNEL TUNNEL IN CHAPTER 4 (EXACT WELLSPIN JOURNEY2)
function initJourneyVortex() {
  const canvas = document.getElementById("journeyVortexCanvas");
  const sec = document.getElementById("expertise");
  const jBloomCore = document.getElementById("journeyBloomCore");
  const jBloomWhite = document.getElementById("journeyBloomWhite");
  const runwayEl = document.getElementById("journeyExitRunway");
  const stickyBg = sec?.querySelector(".journey-sticky-bg");
  if (!canvas || !sec || typeof THREE === "undefined") return;

  const isMobile = window.innerWidth < 768;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
  const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.75);
  renderer.setPixelRatio(dpr);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(64, 1, 0.5, 1200);

  let lastJW = 0;
  let lastJH = 0;
  function resize(force = false) {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    if (!force && isMobile && w === lastJW && Math.abs(h - lastJH) < 120) return;
    lastJW = w;
    lastJH = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize(true);
  window.addEventListener("resize", () => resize(false));

  // Curving 3D funnel tube centerline matching Wellspin's journey2.js CONCEPTS['1h']
  const RT = 320.0;
  const S_END = 520.0;
  const S1 = 230.0;
  const THR = 0.22;

  function tubeCenter(s) {
    const phi = s / RT;
    const x = RT * (1.0 - Math.cos(phi));
    const z = -RT * Math.sin(phi);
    const y = 32.0 * Math.pow(s / S_END, 1.5);
    return new THREE.Vector3(x, y, z);
  }

  function tubeFrame(s) {
    const p0 = tubeCenter(s);
    const p1 = tubeCenter(s + 1.0);
    const T = p1.sub(p0).normalize();
    const worldUp = new THREE.Vector3(0, 1, 0);
    const N = new THREE.Vector3().crossVectors(worldUp, T).normalize();
    const B = new THREE.Vector3().crossVectors(T, N).normalize();
    return { p: p0, T, N, B };
  }

  function funnelScale(s) {
    const t = smoothstep(S1, S_END, s);
    return 1.0 + (THR - 1.0) * Math.pow(t, 1.35);
  }

  const uniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: dpr },
  };

  // --- LAYER 1: SPIRALING TUNNEL WALL PINPOINT STARS (FRAGMENTED CIRCULAR ARCS!) ---
  const ptCount = isMobile ? 11000 : 58000;
  const pPos = new Float32Array(ptCount * 3);
  const pS = new Float32Array(ptCount);
  const pTheta = new Float32Array(ptCount);
  const pRho = new Float32Array(ptCount);
  const pAl = new Float32Array(ptCount);
  const pSz = new Float32Array(ptCount);

  let idx = 0;
  const arcTarget = Math.floor(ptCount * 0.82);
  const numArcs = isMobile ? 240 : 620;
  for (let a = 0; a < numArcs && idx < arcTarget; a++) {
    const s = 12.0 + Math.random() * (S_END - 16.0);
    const baseRho = 36.0 + Math.pow(Math.random(), 1.25) * 52.0;
    const startTheta = Math.random() * Math.PI * 2;
    const step = 0.014 + Math.random() * 0.028;
    const dots = Math.min(arcTarget - idx, 45 + Math.floor(Math.random() * 110));
    const arcAl = 0.25 + Math.random() * 0.65;

    for (let j = 0; j < dots; j++) {
      const f = j / Math.max(1, dots - 1);
      const sLoc = s + (Math.random() - 0.5) * 1.4;
      const rho = baseRho * funnelScale(sLoc) + (Math.random() - 0.5) * 0.7;
      const th = startTheta + j * step + (sLoc / S_END) * 1.4;
      const fr = tubeFrame(sLoc);
      const cx = Math.cos(th) * rho;
      const cy = Math.sin(th) * rho;

      pPos[idx * 3] = fr.p.x + fr.N.x * cx + fr.B.x * cy;
      pPos[idx * 3 + 1] = fr.p.y + fr.N.y * cx + fr.B.y * cy;
      pPos[idx * 3 + 2] = fr.p.z + fr.N.z * cx + fr.B.z * cy;
      pS[idx] = sLoc;
      pTheta[idx] = th;
      pRho[idx] = rho;
      pAl[idx] = arcAl * (0.2 + 0.8 * Math.sin(f * Math.PI));
      pSz[idx] = 0.8 + Math.random() * 1.15;
      idx++;
    }
  }
  for (; idx < ptCount; idx++) {
    const s = Math.random() * S_END;
    const rho = (34.0 + Math.random() * 68.0) * funnelScale(s);
    const th = Math.random() * Math.PI * 2;
    const fr = tubeFrame(s);
    const cx = Math.cos(th) * rho;
    const cy = Math.sin(th) * rho;
    pPos[idx * 3] = fr.p.x + fr.N.x * cx + fr.B.x * cy;
    pPos[idx * 3 + 1] = fr.p.y + fr.N.y * cx + fr.B.y * cy;
    pPos[idx * 3 + 2] = fr.p.z + fr.N.z * cx + fr.B.z * cy;
    pS[idx] = s;
    pTheta[idx] = th;
    pRho[idx] = rho;
    pAl[idx] = 0.14 + Math.random() * 0.35;
    pSz[idx] = 0.75 + Math.random() * 0.95;
  }

  const ptGeo = new THREE.BufferGeometry();
  ptGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  ptGeo.setAttribute("aAlpha", new THREE.BufferAttribute(pAl, 1));
  ptGeo.setAttribute("aSize", new THREE.BufferAttribute(pSz, 1));

  const ptMat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float aAlpha;
      attribute float aSize;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vAlpha;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(14.0, -mv.z);
        gl_PointSize = clamp(aSize * (135.0 / dist) * uPixelRatio, 0.9, 2.3);
        float fog = smoothstep(520.0, 90.0, dist) * smoothstep(6.0, 28.0, dist);
        vAlpha = aAlpha * fog;
      }
    `,
    fragmentShader: `
      varying float vAlpha;
      void main() {
        if (vAlpha < 0.008) discard;
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        gl_FragColor = vec4(0.92, 0.95, 1.0, smoothstep(0.5, 0.12, d) * vAlpha);
      }
    `,
  });
  const ptsObj = new THREE.Points(ptGeo, ptMat);
  ptsObj.frustumCulled = false;
  scene.add(ptsObj);

  // --- LAYER 2: CURVED TUNNEL RINGS (SILKY LONG-EXPOSURE CONTOUR LINES AROUND THE TUNNEL MOUTH) ---
  const ringCount = isMobile ? 36 : 120;
  const segsPerRing = isMobile ? 44 : 96;
  const rPos = new Float32Array(ringCount * segsPerRing * 2 * 3);
  const rAl = new Float32Array(ringCount * segsPerRing * 2);
  let rv = 0;
  for (let i = 0; i < ringCount; i++) {
    const s = 18.0 + (i / ringCount) * (S_END - 24.0);
    const rho = (38.0 + (i % 5) * 9.5) * funnelScale(s);
    const fr = tubeFrame(s);
    const phase = Math.random() * Math.PI * 2;
    for (let k = 0; k < segsPerRing; k++) {
      const a0 = (k / segsPerRing) * Math.PI * 2;
      const a1 = ((k + 1) / segsPerRing) * Math.PI * 2;
      const m0 = Math.pow(0.5 + 0.5 * Math.sin(a0 * 3.0 + phase), 1.6) * 0.24;
      const m1 = Math.pow(0.5 + 0.5 * Math.sin(a1 * 3.0 + phase), 1.6) * 0.24;

      rPos[rv * 3] = fr.p.x + fr.N.x * Math.cos(a0) * rho + fr.B.x * Math.sin(a0) * rho;
      rPos[rv * 3 + 1] = fr.p.y + fr.N.y * Math.cos(a0) * rho + fr.B.y * Math.sin(a0) * rho;
      rPos[rv * 3 + 2] = fr.p.z + fr.N.z * Math.cos(a0) * rho + fr.B.z * Math.sin(a0) * rho;
      rAl[rv] = m0;
      rv++;

      rPos[rv * 3] = fr.p.x + fr.N.x * Math.cos(a1) * rho + fr.B.x * Math.sin(a1) * rho;
      rPos[rv * 3 + 1] = fr.p.y + fr.N.y * Math.cos(a1) * rho + fr.B.y * Math.sin(a1) * rho;
      rPos[rv * 3 + 2] = fr.p.z + fr.N.z * Math.cos(a1) * rho + fr.B.z * Math.sin(a1) * rho;
      rAl[rv] = m1;
      rv++;
    }
  }
  const rGeo = new THREE.BufferGeometry();
  rGeo.setAttribute("position", new THREE.BufferAttribute(rPos, 3));
  rGeo.setAttribute("aAlpha", new THREE.BufferAttribute(rAl, 1));
  const rMat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float aAlpha;
      varying float vAlpha;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(14.0, -mv.z);
        float fog = smoothstep(480.0, 95.0, dist) * smoothstep(8.0, 32.0, dist);
        vAlpha = aAlpha * fog;
      }
    `,
    fragmentShader: `
      varying float vAlpha;
      void main() {
        if (vAlpha < 0.006) discard;
        gl_FragColor = vec4(0.86, 0.91, 0.98, vAlpha);
      }
    `,
  });
  const ringsObj = new THREE.LineSegments(rGeo, rMat);
  ringsObj.frustumCulled = false;
  scene.add(ringsObj);

  let lerpedSecP = 0;
  let lastNow = performance.now();
  const mouthProj = new THREE.Vector3();

  function animate(now) {
    requestAnimationFrame(animate);
    if (document.querySelector(".modal-backdrop.open")) {
      lastNow = now;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
    lastNow = now;

    const rect = sec.getBoundingClientRect();
    if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;

    const totalScroll = Math.max(1, rect.height - window.innerHeight);
    const rawP = Math.min(1, Math.max(0, -rect.top / totalScroll));
    lerpedSecP += (rawP - lerpedSecP) * (1 - Math.exp(-dt * 6.5));
    const p = lerpedSecP;

    uniforms.uTime.value = now * 0.001;

    // Glide smoothly forward along the curved funnel tunnel; adaptive portrait FOV & framing on mobile!
    const isPortrait = camera.aspect < 0.85;
    const sCam = S_END * (0.04 + 0.80 * p);
    const sLook = Math.min(S_END, sCam + 115.0);
    const fr = tubeFrame(sCam);
    const lookPt = tubeCenter(sLook);

    const lateralShift = (isPortrait ? -4.5 : -14.0) * (1.0 - p * 0.85);
    camera.position.copy(fr.p).addScaledVector(fr.N, lateralShift).addScaledVector(fr.B, -3.5 * (1.0 - p));
    camera.lookAt(lookPt);
    camera.rotateZ(p * 0.42 + Math.sin(now * 0.0003) * 0.02);

    const baseFov = isPortrait ? 76.0 : 64.0;
    const targetFov = baseFov + 26.0 * (p * p);
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }

    // Smooth radial white core bloom ONLY AFTER FAQ has scrolled out of the reading zone
    // Uses actual stickyBg height + finishes 100% white at 84% so #contact NEVER peeks underneath on iOS or Android!
    let exitP = 0;
    if (runwayEl) {
      const rRect = runwayEl.getBoundingClientRect();
      const viewH = stickyBg ? stickyBg.offsetHeight : window.innerHeight;
      const startTop = viewH * 0.34;
      const endTop = viewH - runwayEl.offsetHeight;
      exitP = Math.min(1, Math.max(0, (startTop - rRect.top) / Math.max(140, startTop - endTop)));
    }
    const glow = smoothstep(0.04, 0.70, exitP);
    const white = smoothstep(0.42, 0.84, exitP);
    if (jBloomCore) {
      if (glow > 0.002) {
        mouthProj.copy(tubeCenter(S_END)).project(camera);
        const cx = ((mouthProj.x * 0.5 + 0.5) * 100).toFixed(2);
        const cy = (((-mouthProj.y) * 0.5 + 0.5) * 100).toFixed(2);
        const rPct = (8 + Math.pow(glow, 1.3) * 115).toFixed(1);
        jBloomCore.style.opacity = String(Math.min(1, glow * 1.15));
        jBloomCore.style.background = `radial-gradient(circle ${rPct}vmax at ${cx}% ${cy}%, rgba(255,255,255,1) 0%, rgba(242,247,255,0.85) 24%, rgba(210,224,240,0.28) 52%, transparent 78%)`;
      } else {
        jBloomCore.style.opacity = "0";
      }
    }
    if (jBloomWhite) jBloomWhite.style.opacity = String(white);

    if (white < 0.998) {
      renderer.render(scene, camera);
    }
  }
  requestAnimationFrame(animate);
}
window.addEventListener("load", initJourneyVortex);

// 2C. PURE SCROLL-DRIVEN OPEN/CLOSE 3D MACBOOK LAPTOP (SCROLL DOWN -> OPEN, SCROLL UP -> CLOSE)
(function initMacBookReveal() {
  const stage = document.getElementById("macbookStage");
  const rig = document.getElementById("macbookRig");
  const lid = document.getElementById("macbookLid");
  const glare = document.getElementById("macbookGlare");
  const sleepVeil = document.getElementById("macbookSleepVeil");
  const deckGlow = document.getElementById("macbookDeckGlow");
  const shadow = document.getElementById("macbookShadow");
  if (!stage || !lid) return;

  let currentP = 0;

  function getScrollProgress() {
    const rect = stage.getBoundingClientRect();
    const viewH = window.innerHeight;
    // Starts fully CLOSED when laptop enters lower viewport (top = 84% of viewH),
    // smoothly OPENS to 100% as you scroll down toward footer bottom (top = 24% of viewH),
    // and smoothly CLOSES back shut as you scroll back up!
    const startY = viewH * 0.84;
    const endY = viewH * 0.24;
    const raw = (startY - rect.top) / Math.max(120, startY - endY);
    const clamped = Math.min(1, Math.max(0, raw));
    // Smoothstep S-curve for luxurious weighted hinge feel
    return clamped * clamped * (3 - 2 * clamped);
  }

  // Subtle 3D tilt following pointer on desktop mice only (avoid sticky hover on touch screens)
  if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
    stage.addEventListener("mousemove", (e) => {
      if (!rig) return;
      const r = stage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      rig.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 6).toFixed(2)}deg)`;
    });
    stage.addEventListener("mouseleave", () => {
      if (rig) rig.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  function tick() {
    requestAnimationFrame(tick);
    const rect = stage.getBoundingClientRect();
    if (rect.top > window.innerHeight + 240 || rect.bottom < -240) return;

    const target = getScrollProgress();
    // Responsive silky damping tied directly to scroll up/down (snappier on mobile touch)
    const lerpRate = window.innerWidth < 768 ? 0.22 : 0.14;
    currentP += (target - currentP) * lerpRate;
    if (Math.abs(target - currentP) < 0.0008) currentP = target;

    // Closed: -89.5deg (flat shut onto base) <-> Open: -3deg (fully open display)
    const angle = -89.5 + currentP * 86.5;
    lid.style.transform = `rotateX(${angle.toFixed(2)}deg)`;

    // Display smoothly wakes up while opening & sleeps while closing
    const wake = Math.min(1, Math.max(0, (currentP - 0.18) / 0.52));
    if (sleepVeil) sleepVeil.style.opacity = String((1 - wake) * 0.94);
    if (deckGlow) deckGlow.style.opacity = String(wake * 0.85);
    if (glare) {
      const gx = -42 + currentP * 76;
      glare.style.transform = `translateX(${gx.toFixed(1)}%)`;
      glare.style.opacity = String(0.35 + wake * 0.65);
    }
    if (shadow) {
      const sx = 0.88 + currentP * 0.14;
      shadow.style.transform = `scaleX(${sx.toFixed(3)})`;
      shadow.style.opacity = String(0.75 + currentP * 0.25);
    }
  }
  tick();
})();

// 3. FLOATING NAVBAR DARK <-> LIGHT POLARITY ADAPTATION
const floatingNav = document.getElementById("floatingNav");
const themedSections = document.querySelectorAll("[data-nav-theme]");

function updateNavPolarity() {
  if (!floatingNav) return;
  const checkY = 54;
  let theme = "dark";
  themedSections.forEach((sec) => {
    const r = sec.getBoundingClientRect();
    if (r.top <= checkY && r.bottom >= checkY) {
      theme = sec.dataset.navTheme || "dark";
    }
  });
  floatingNav.classList.toggle("dark-theme", theme === "dark");
  floatingNav.classList.toggle("light-theme", theme === "light");
}
window.addEventListener("scroll", updateNavPolarity, { passive: true });
window.addEventListener("load", updateNavPolarity);

// 4. FLOATING MENU DRAWER
const menuToggleBtn = document.getElementById("menuToggleBtn");
const navDrawer = document.getElementById("navDrawer");

function closeDrawer() {
  navDrawer?.classList.remove("open");
  navDrawer?.setAttribute("aria-hidden", "true");
  menuToggleBtn?.setAttribute("aria-expanded", "false");
}

menuToggleBtn?.addEventListener("click", () => {
  const open = navDrawer.classList.toggle("open");
  navDrawer.setAttribute("aria-hidden", String(!open));
  menuToggleBtn.setAttribute("aria-expanded", String(open));
});

navDrawer?.addEventListener("click", (e) => {
  if (e.target === navDrawer) closeDrawer();
});

document.querySelectorAll(".drawer-link").forEach((a) => a.addEventListener("click", closeDrawer));

// 5. STICKY DEPTH-STACKED CARDS SCROLL SCALING (DESKTOP)
const stackCards = document.querySelectorAll(".stack-card");
function updateStackDepth() {
  if (window.innerWidth <= 960) {
    stackCards.forEach((c) => {
      c.style.transform = "";
      c.style.filter = "";
    });
    return;
  }
  stackCards.forEach((card, idx) => {
    const next = stackCards[idx + 1];
    if (!next) return;
    const nextRect = next.getBoundingClientRect();
    const cardTop = 96;
    const distance = nextRect.top - cardTop;
    const range = 420;
    if (distance < range && distance > 0) {
      const progress = 1 - distance / range;
      const scale = 1 - progress * 0.06;
      const dim = 1 - progress * 0.22;
      card.style.transform = `scale(${scale.toFixed(3)})`;
      card.style.filter = `brightness(${dim.toFixed(3)})`;
    } else if (distance <= 0) {
      card.style.transform = "scale(0.94)";
      card.style.filter = "brightness(0.78)";
    } else {
      card.style.transform = "scale(1)";
      card.style.filter = "brightness(1)";
    }
  });
}
window.addEventListener("scroll", updateStackDepth, { passive: true });
window.addEventListener("resize", updateStackDepth);

// 6. PROFILE & STRENGTHS SWITCHER + PIXEL-MOSAIC SHUTTER
const pixelShutter = document.getElementById("pixelShutter");
if (pixelShutter) {
  for (let i = 0; i < 36; i++) {
    const cell = document.createElement("span");
    cell.className = "pixel-cell";
    pixelShutter.appendChild(cell);
  }
}

function triggerPixelShutter() {
  if (!pixelShutter) return;
  const cells = Array.from(pixelShutter.children);
  cells.forEach((cell) => {
    const delay = Math.random() * 140;
    setTimeout(() => cell.classList.add("flash"), delay);
    setTimeout(() => cell.classList.remove("flash"), delay + 200);
  });
}

const swPortraitImg = document.getElementById("swPortraitImg");
const swCaptionBox = document.getElementById("swCaptionBox");
const swCapTitle = document.getElementById("swCapTitle");
const swCapSub = document.getElementById("swCapSub");
const swLangCard = document.getElementById("swLangCard");
const swCopyBox = document.getElementById("swCopyBox");
const swBgNum = document.getElementById("swBgNum");
const profileSection = document.getElementById("profile");
let swAutoTimer = null;
let swPaused = false;

function restartSwAuto() {
  if (swAutoTimer) clearInterval(swAutoTimer);
  swAutoTimer = setInterval(() => {
    if (!swPaused && !document.querySelector(".modal-backdrop.open")) {
      renderSwitcherSlide(activeSlide + 1, true);
    }
  }, 6500);
}

profileSection?.addEventListener("mouseenter", () => {
  swPaused = true;
  profileSection.classList.add("is-paused");
});
profileSection?.addEventListener("mouseleave", () => {
  swPaused = false;
  profileSection.classList.remove("is-paused");
});

function renderSwitcherSlide(idx, animate = true) {
  if (!document.getElementById("switcherCounter")) return;
  activeSlide = (idx + switcherSlides.length) % switcherSlides.length;
  const slide = switcherSlides[activeSlide];
  const data = slide[currentLang] || slide.id;
  const media = slide.media;

  if (animate) {
    triggerPixelShutter();
    swCopyBox?.classList.add("is-switching");
  }

  const swapDelay = animate ? 150 : 0;
  setTimeout(() => {
    if (swPortraitImg && media) {
      swPortraitImg.src = media.src;
      swPortraitImg.style.objectPosition = media.pos || "center center";
    }
    if (swCapTitle && media) swCapTitle.textContent = media.title;
    if (swCapSub && media) swCapSub.textContent = media.sub;
    if (swLangCard) swLangCard.hidden = !media?.showLangCard;
    if (swCaptionBox) swCaptionBox.style.display = media?.showLangCard ? "none" : "flex";

    document.getElementById("switcherCounter").textContent = `${activeSlide + 1}/${switcherSlides.length}`;
    if (swBgNum) swBgNum.textContent = `0${activeSlide + 1}`;
    document.getElementById("swKicker").textContent = data.kicker;
    document.getElementById("swQuote").textContent = data.quote;
    document.getElementById("swDetail").textContent = data.detail;
    document.getElementById("swPills").innerHTML = data.pills.map((p) => `<span>${p}</span>`).join("");

    swCopyBox?.classList.remove("is-switching");
  }, swapDelay);

  document.querySelectorAll(".sw-tab").forEach((tab, i) => {
    tab.classList.remove("active");
    if (i === activeSlide) {
      void tab.offsetWidth; // restart progress line animation cleanly
      tab.classList.add("active");
    }
  });
}

document.querySelectorAll(".sw-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    renderSwitcherSlide(parseInt(tab.dataset.idx, 10), true);
    restartSwAuto();
  });
});
document.getElementById("swPrev")?.addEventListener("click", () => {
  renderSwitcherSlide(activeSlide - 1, true);
  restartSwAuto();
});
document.getElementById("swNext")?.addEventListener("click", () => {
  renderSwitcherSlide(activeSlide + 1, true);
  restartSwAuto();
});
renderSwitcherSlide(0, false);
restartSwAuto();

// 7. INTERACTIVE FAQ ACCORDION
document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const wasOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((el) => el.classList.remove("open"));
    if (!wasOpen) item.classList.add("open");
  });
});

// 8. SCROLL REVEAL
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

// 8B. EXACT WELLSPIN EDITORIAL CHOREOGRAPHY FOR PROFILE & STRENGTHS
// (Hairline rule draw-in, masked line-by-line rise, staggered rows, & 2-phase diagonal pixel-mosaic portrait dissolve)
(function initWellspinProfileMotion() {
  const profileSec = document.getElementById("profile");
  if (!profileSec) return;

  // 1) Split headline into measured masked lines (re-runs on resize & language switch)
  const lineTargets = profileSec.querySelectorAll('[data-wf-reveal="lines"]');
  function splitIntoLines(el) {
    const rawText = (el.dataset.rawText || el.textContent).trim().replace(/\s+/g, " ");
    el.dataset.rawText = rawText;
    const words = rawText.split(" ");
    el.innerHTML = words.map((w) => `<span class="wf-w" style="display:inline-block">${w}</span>`).join(" ");

    const wordEls = Array.from(el.querySelectorAll(".wf-w"));
    const lines = [];
    let curTop = null;
    let curLine = [];
    wordEls.forEach((wEl) => {
      const top = Math.round(wEl.getBoundingClientRect().top);
      if (curTop === null || Math.abs(top - curTop) <= 4) {
        curTop = curTop === null ? top : curTop;
        curLine.push(wEl.textContent);
      } else {
        lines.push(curLine.join(" "));
        curLine = [wEl.textContent];
        curTop = top;
      }
    });
    if (curLine.length) lines.push(curLine.join(" "));

    el.innerHTML = lines
      .map((line, idx) => `<span class="wf-ln" style="--i:${idx}"><span>${line}</span></span>`)
      .join("");
  }

  function refreshAllLines() {
    lineTargets.forEach((el) => {
      el.dataset.rawText = el.textContent.trim().replace(/\s+/g, " ");
      splitIntoLines(el);
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshAllLines);
  } else {
    window.addEventListener("load", refreshAllLines);
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => lineTargets.forEach(splitIntoLines), 160);
  });

  // Re-split lines cleanly whenever user toggles ID/EN language
  document.getElementById("langSwitchBtn")?.addEventListener("click", () => {
    setTimeout(() => {
      lineTargets.forEach((el) => {
        el.dataset.rawText = el.textContent.trim().replace(/\s+/g, " ");
        splitIntoLines(el);
      });
    }, 20);
  });

  // 2) Wellspin 2-Phase Diagonal Canvas Pixel-Mosaic Dissolve on Portrait
  const faceBox = document.getElementById("profileFaceBox");
  const faceImg = document.getElementById("profileFaceImg");
  const mosaicCanvas = document.getElementById("profileMosaicCanvas");
  let mosaicPlayed = false;

  function runPortraitMosaic() {
    if (mosaicPlayed || !faceBox || !faceImg || !mosaicCanvas) return;
    mosaicPlayed = true;

    const startDraw = () => {
      const rect = faceBox.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.max(1, Math.round(rect.width * dpr));
      const ch = Math.max(1, Math.round(rect.height * dpr));
      mosaicCanvas.width = cw;
      mosaicCanvas.height = ch;

      // Render sharp cover-cropped portrait onto offscreen canvas u (object-position: center 38%)
      const u = document.createElement("canvas");
      u.width = cw;
      u.height = ch;
      const uctx = u.getContext("2d");
      const imgRatio = faceImg.naturalWidth / Math.max(1, faceImg.naturalHeight);
      const boxRatio = cw / ch;
      let sx = 0, sy = 0, sw = faceImg.naturalWidth, sh = faceImg.naturalHeight;
      if (imgRatio > boxRatio) {
        sw = faceImg.naturalHeight * boxRatio;
        sx = (faceImg.naturalWidth - sw) * 0.5;
      } else {
        sh = faceImg.naturalWidth / boxRatio;
        sy = (faceImg.naturalHeight - sh) * 0.38;
      }
      uctx.drawImage(faceImg, sx, sy, sw, sh, 0, 0, cw, ch);

      // Coarse 26x32 mosaic source canvas
      const cols = 26;
      const rows = 32;
      const p = document.createElement("canvas");
      p.width = cols;
      p.height = rows;
      const pctx = p.getContext("2d");
      pctx.drawImage(u, 0, 0, cols, rows);

      const ctx = mosaicCanvas.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      const cellW = cw / cols;
      const cellH = ch / rows;

      // Exact Wellspin diagonal + jittered threshold per cell (0..900ms)
      const cells = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const diag = (c / cols + r / rows) * 0.5;
          const thresh = (diag * 0.65 + Math.random() * 0.35) * 850;
          cells.push({ c, r, thresh, stage: 0 });
        }
      }

      const t0 = performance.now();
      function frame(now) {
        const elapsed = now - t0;
        let allDone = true;
        for (let i = 0; i < cells.length; i++) {
          const cell = cells[i];
          if (cell.stage === 0 && elapsed >= cell.thresh) {
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(
              p,
              cell.c, cell.r, 1, 1,
              Math.floor(cell.c * cellW), Math.floor(cell.r * cellH),
              Math.ceil(cellW) + 1, Math.ceil(cellH) + 1
            );
            cell.stage = 1;
          }
          if (cell.stage === 1 && elapsed >= cell.thresh + 170) {
            ctx.imageSmoothingEnabled = true;
            const dx = Math.floor(cell.c * cellW);
            const dy = Math.floor(cell.r * cellH);
            const dw = Math.ceil(cellW) + 1;
            const dh = Math.ceil(cellH) + 1;
            ctx.drawImage(u, dx, dy, dw, dh, dx, dy, dw, dh);
            cell.stage = 2;
          }
          if (cell.stage < 2) allDone = false;
        }
        if (!allDone) {
          requestAnimationFrame(frame);
        } else {
          setTimeout(() => faceBox.setAttribute("data-state", "done"), 60);
        }
      }
      requestAnimationFrame(frame);
    };

    if (faceImg.complete && faceImg.naturalWidth > 0) startDraw();
    else faceImg.addEventListener("load", startDraw, { once: true });
  }

  // 3) IntersectionObserver triggering all [data-wf-reveal] elements & portrait mosaic
  const wfObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-shown", "1");
          if (entry.target === faceBox) runPortraitMosaic();
          wfObs.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
  );

  profileSec.querySelectorAll("[data-wf-reveal]").forEach((el) => wfObs.observe(el));
  if (faceBox) wfObs.observe(faceBox);
})();

// 9. CV MODAL
const cvModal = document.getElementById("cvModal");
function openCvModal() {
  closeDrawer();
  cvModal.classList.add("open");
  cvModal.setAttribute("aria-hidden", "false");
}
function closeCvModal() {
  cvModal.classList.remove("open");
  cvModal.setAttribute("aria-hidden", "true");
}
["openCvBtnDrawer", "openCvBtnHero", "openCvBtnProfile", "openCvBtnFooter"].forEach((id) => {
  document.getElementById(id)?.addEventListener("click", openCvModal);
});
["closeCvBtn", "closeCvBtnFooter"].forEach((id) => {
  document.getElementById(id)?.addEventListener("click", closeCvModal);
});
cvModal?.addEventListener("click", (e) => {
  if (e.target === cvModal) closeCvModal();
});

// 10. VENTURE DETAIL & INFINITE LOOPING REAL HD VIDEOS
const ventureVideos = {
  auto: { src: "videos/auto.mp4", poster: "images/bg-auto.jpg", tag: "// AUTOMOTIVE • MAHENDRA AUTO HOUSE" },
  kost: { src: "videos/kost.mp4", poster: "images/bg-kost.jpg", tag: "// RESIDENTIAL • KOST ENDANG SUPRAPTI" },
  meat: { src: "videos/meat.mp4", poster: "images/bg-meat.jpg", tag: "// FRESH SUPPLY • RUMINI MEAT SUPPLY" },
  umrah: { src: "videos/umrah.mp4", poster: "images/saudi/saudi-handling.jpg", tag: "// TAWAF • MASJIDIL HARAM, MAKKAH" },
  trimme: { src: "videos/trimme.mp4", poster: "images/trimme/trimme-showcase.png", tag: "// UI/UX & SYSTEM ANALYSIS • TRIMME APP" },
};

const ventureDetails = {
  auto: {
    id: {
      badge: "Otomotif",
      role: "Bisnis Keluarga • Marketing & Operasional",
      title: "MahendraAutoHouse",
      summary:
        "Unit bisnis otomotif keluarga tempat saya membantu pemasaran unit, komunikasi langsung dengan calon pembeli, serta menjaga kepercayaan pelanggan dari awal hingga transaksi.",
      highlights: [
        { val: "Direct Sales", lbl: "Komunikasi Pembeli" },
        { val: "Negotiation", lbl: "Penawaran Unit" },
        { val: "Trust", lbl: "Kepuasan Pelanggan" },
      ],
      listTitle: "Peran & Kontribusi Utama",
      bullets: [
        "Membantu promosi dan penyampaian spesifikasi kendaraan kepada calon pembeli secara jelas dan persuasif.",
        "Menangani pertanyaan pelanggan, menjadwalkan pengecekan unit, dan membangun komunikasi yang ramah serta responsif.",
        "Mendukung kelancaran operasional harian bisnis otomotif keluarga.",
      ],
      waText: "Halo Dimmas, saya tertarik mengetahui lebih lanjut tentang pengalaman Anda di MahendraAutoHouse.",
    },
    en: {
      badge: "Automotive",
      role: "Family Business • Marketing & Operations",
      title: "MahendraAutoHouse",
      summary:
        "Our family automotive venture where I support vehicle marketing, direct buyer communication, and customer trust from initial inquiry through closing.",
      highlights: [
        { val: "Direct Sales", lbl: "Buyer Relations" },
        { val: "Negotiation", lbl: "Deal Support" },
        { val: "Trust", lbl: "Client Satisfaction" },
      ],
      listTitle: "Key Roles & Contributions",
      bullets: [
        "Assisted in promoting available units and explaining vehicle details clearly to prospective buyers.",
        "Handled customer inquiries, coordinated viewings, and maintained responsive, persuasive communication.",
        "Supported day-to-day showroom operations.",
      ],
      waText: "Hello Dimmas, I would like to learn more about your experience at MahendraAutoHouse.",
    },
  },
  kost: {
    id: {
      badge: "Properti",
      role: "Bisnis Keluarga • Pengelolaan Properti & Penghuni",
      title: "Kost Endang Suprapti",
      summary:
        "Usaha properti hunian kos keluarga di mana saya membantu pemasaran kamar, menyambut calon penghuni, serta menjaga kenyamanan dan komunikasi harian.",
      highlights: [
        { val: "Property Ops", lbl: "Pengelolaan Harian" },
        { val: "Occupancy", lbl: "Promosi Kamar" },
        { val: "Hospitality", lbl: "Relasi Penghuni" },
      ],
      listTitle: "Peran & Kontribusi Utama",
      bullets: [
        "Membantu mempromosikan ketersediaan kamar kos dan merespons calon penghuni dengan cepat.",
        "Mengelola komunikasi dengan penghuni terkait kebutuhan harian dan kenyamanan fasilitas.",
        "Ikut menjaga standar pelayanan hunian agar tingkat retensi tetap tinggi.",
      ],
      waText: "Halo Dimmas, saya ingin berdiskusi lebih lanjut mengenai pengelolaan di Kost Endang Suprapti.",
    },
    en: {
      badge: "Property",
      role: "Family Business • Property & Tenant Management",
      title: "Kost Endang Suprapti",
      summary:
        "Our family boarding house property where I assist with room marketing, prospective tenant onboarding, and daily tenant satisfaction.",
      highlights: [
        { val: "Property Ops", lbl: "Daily Management" },
        { val: "Occupancy", lbl: "Room Promotion" },
        { val: "Hospitality", lbl: "Tenant Care" },
      ],
      listTitle: "Key Roles & Contributions",
      bullets: [
        "Promoted room availability and handled inquiries from prospective tenants promptly.",
        "Managed tenant communications regarding daily needs and facility upkeep.",
        "Maintained high service standards to support strong retention.",
      ],
      waText: "Hello Dimmas, I would like to discuss your experience managing Kost Endang Suprapti.",
    },
  },
  meat: {
    id: {
      badge: "Suplai Daging",
      role: "Bisnis Keluarga • Penjualan & Distribusi",
      title: "RUMINI Meat Supply",
      summary:
        "Usaha suplai dan distribusi daging segar keluarga. Saya terbiasa menangani penjualan, koordinasi pesanan, serta menjaga ketepatan pengiriman.",
      highlights: [
        { val: "B2B & B2C", lbl: "Penjualan Aktif" },
        { val: "Fresh QC", lbl: "Kualitas Produk" },
        { val: "On-Time", lbl: "Ketepatan Pesanan" },
      ],
      listTitle: "Peran & Kontribusi Utama",
      bullets: [
        "Membantu penjualan daging segar ke pelanggan rumah tangga maupun pembeli rutin/mitra usaha.",
        "Mengkoordinasikan pesanan agar volume, potongan, dan jadwal pengiriman sesuai permintaan.",
        "Menjaga hubungan jangka panjang dengan pelanggan melalui pelayanan yang jujur dan konsisten.",
      ],
      waText: "Halo Dimmas, saya tertarik berdiskusi mengenai pengalaman Anda di RUMINI Meat Supply.",
    },
    en: {
      badge: "F&B Supply",
      role: "Family Business • Sales & Distribution",
      title: "RUMINI Meat Supply",
      summary:
        "Our family fresh meat supply business where I support active sales, order coordination, and consistent product quality.",
      highlights: [
        { val: "B2B & B2C", lbl: "Active Sales" },
        { val: "Fresh QC", lbl: "Product Quality" },
        { val: "On-Time", lbl: "Order Accuracy" },
      ],
      listTitle: "Key Roles & Contributions",
      bullets: [
        "Supported fresh meat sales to household buyers and recurring business customers.",
        "Coordinated orders to ensure accurate weights, cuts, and timely fulfillment.",
        "Built repeat customer trust through reliable communication.",
      ],
      waText: "Hello Dimmas, I would like to learn more about your work at RUMINI Meat Supply.",
    },
  },
  umrah: {
    id: {
      badge: "Arab Saudi • 1 Tahun",
      role: "Hospitality & Kolaborasi Muthawwif",
      title: "Handling Jamaah Umroh",
      summary:
        "Pengalaman lapangan selama 1 tahun penuh di Arab Saudi melayani jamaah umroh secara langsung, berkolaborasi erat dengan Muthawwif, dan berkomunikasi aktif dalam Bahasa Arab.",
      highlights: [
        { val: "1 Tahun", lbl: "Di Arab Saudi" },
        { val: "Bahasa Arab", lbl: "Komunikasi Aktif" },
        { val: "Muthawwif", lbl: "Kolaborasi Tim" },
      ],
      listTitle: "Peran & Kontribusi Utama",
      bullets: [
        "Menangani dan melayani kebutuhan jamaah umroh secara langsung di lapangan dengan sabar dan sigap.",
        "Berkolaborasi dengan Muthawwif lokal dalam mengatur koordinasi rombongan dan kelancaran agenda ibadah.",
        "Memanfaatkan kemampuan Bahasa Arab (didukung latar belakang menghafal Al-Qur'an) untuk komunikasi lintas budaya.",
      ],
      waText: "Halo Dimmas, saya tertarik dengan pengalaman 1 tahun Anda handling jamaah umroh di Arab Saudi.",
    },
    en: {
      badge: "Saudi Arabia • 1 Year",
      role: "Hospitality & Muthawwif Collaboration",
      title: "Umrah Pilgrim Handling",
      summary:
        "One full year of on-site international experience in Saudi Arabia serving Umrah pilgrims directly, collaborating with Muthawwifs, and communicating fluently in Arabic.",
      highlights: [
        { val: "1 Year", lbl: "In Saudi Arabia" },
        { val: "Arabic", lbl: "Active Fluency" },
        { val: "Muthawwif", lbl: "Field Teamwork" },
      ],
      listTitle: "Key Roles & Contributions",
      bullets: [
        "Directly assisted and served Umrah pilgrims on-site with patience and quick problem-solving.",
        "Collaborated closely with local Muthawwifs to coordinate group logistics and schedules.",
        "Leveraged Arabic fluency (backed by a Qur'an memorization background) for seamless cross-cultural service.",
      ],
      waText: "Hello Dimmas, I would love to hear more about your 1-year Umrah handling experience in Saudi Arabia.",
    },
  },
  trimme: {
    id: {
      badge: "UI/UX & ISAD",
      role: "Final Project • S1 Sistem Informasi",
      title: "TRIMME — Digital Barbershop Ecosystem",
      summary:
        "Perancangan ekosistem barbershop digital multi-outlet end-to-end: menghilangkan antrean fisik dan bentrok jadwal lewat reservasi online berbasis QR E-Ticket, Grooming Notes lintas cabang, serta CRM otomatis.",
      highlights: [
        { val: "9 Entitas 3NF", lbl: "ERD & Normalisasi" },
        { val: "5 Layar Figma", lbl: "Customer Mobile UI" },
        { val: "4 Aktor • 3 Layer", lbl: "Arsitektur Sistem" },
      ],
      listTitle: "Ruang Lingkup & Hasil Kerja",
      bullets: [
        "Analisis bisnis lengkap: Business Model Operation (BPO), Flowchart Operasional, Fishbone (Ishikawa), Event Table (5 peristiwa), & Use Case Diagram (4 aktor).",
        "Pemodelan sistem 3 lapis (View – Domain – Data Access): Domain Model, Updated Design Class Diagram, Three-Layer Sequence, Communication, & Package Diagram.",
        "Perancangan basis data relasional (Normalisasi UNF → 3NF, ERD Crow's Foot 9 entitas, & aturan Referential Integrity).",
        "Desain 5 layar prototipe Figma Customer App (Home, Booking, QR E-Ticket, Visit History, Profile VIP) serta 3 laporan output (E-Receipt, Komisi Barber 40%, Tiket Keluhan CRM otomatis saat rating ≤ 3★).",
      ],
      waText: "Halo Dimmas, saya tertarik dengan studi kasus UI/UX & System Analysis TRIMME App Anda.",
    },
    en: {
      badge: "UI/UX & ISAD",
      role: "Final Project • B.Sc. Information Systems",
      title: "TRIMME — Digital Barbershop Ecosystem",
      summary:
        "End-to-end multi-outlet digital barbershop ecosystem eliminating physical queues and scheduling conflicts through real-time QR E-Ticket booking, cross-branch Grooming Notes, and automated CRM escalation.",
      highlights: [
        { val: "9 Entities (3NF)", lbl: "ERD & Normalization" },
        { val: "5 Figma Screens", lbl: "Customer Mobile UI" },
        { val: "4 Actors • 3-Layer", lbl: "System Architecture" },
      ],
      listTitle: "Scope & Deliverables",
      bullets: [
        "Full business analysis: Business Model Operation (BPO), Operational Flowcharts, Fishbone (Ishikawa), Event Table (5 events), & 4-Actor Use Case Diagram.",
        "3-Layer Object-Oriented Design (View – Domain – Data Access): Domain Model, Updated Design Class Diagram, Three-Layer Sequence, Communication, & Package Diagrams.",
        "Relational database engineering: UNF → 3NF Normalization, 9-entity Crow's Foot ERD, and Referential Integrity rules.",
        "5-screen Figma Customer Mobile App (Home, Booking, QR E-Ticket, Visit History, Gold VIP Profile) plus 3 system reports (E-Receipt, 40% Barber Commission, auto-triggered CRM Complaint Tickets for ratings ≤ 3★).",
      ],
      waText: "Hello Dimmas, I would like to discuss your TRIMME App UI/UX & System Analysis case study.",
    },
  },
};

const ventureGalleries = {
  umrah: {
    title: { id: "Dokumentasi Lapangan Asli — Arab Saudi", en: "Real Field Documentation — Saudi Arabia" },
    hint: { id: "Klik foto/video untuk perbesar HD", en: "Click any photo/video for HD view" },
    videos: [
      { src: "videos/saudi/saudi-kabah.mp4", cap: { id: "Masjidil Haram • Tawaf", en: "Masjidil Haram • Tawaf" } },
      { src: "videos/saudi/saudi-bus.mp4", cap: { id: "Handling Bagasi Bus Jamaah", en: "Pilgrim Bus Luggage Handling" } },
      { src: "videos/saudi/saudi-sai.mp4", cap: { id: "Pendampingan Sa'i Safa–Marwa", en: "Sa'i Corridor Assistance" } },
    ],
    photos: [
      { src: "images/saudi/saudi-nabawi.jpg", cap: { id: "Masjid Nabawi, Madinah", en: "Masjid Nabawi, Madinah" } },
      { src: "images/saudi/saudi-handling.jpg", cap: { id: "Handling & Tagging Koper", en: "Luggage Handling & Tagging" } },
      { src: "images/saudi/saudi-luggage.jpg", cap: { id: "Koordinasi Logistik Hotel", en: "Hotel Logistics Coordination" } },
      { src: "images/saudi/saudi-team.jpg", cap: { id: "Tim Handling & Muthawwif", en: "Handling Team & Muthawwif" } },
    ],
  },
  trimme: {
    title: { id: "Figma UI & Arsitektur Sistem — TRIMME App", en: "Figma UI & System Architecture — TRIMME App" },
    hint: { id: "Klik gambar untuk perbesar HD", en: "Click any slide for HD view" },
    layout: "wide",
    figmaUrl: "https://www.figma.com/design/G2fZ3qG6oHH3yCVhL8MFIE?node-id=17-2",
    figmaLabel: { id: "Buka Desain Figma ↗", en: "Open Figma Prototype ↗" },
    deckUrl: "docs/TRIMME-Presentation-Deck.pdf",
    deckLabel: { id: "Slide Deck (22 Hal. PDF) ↗", en: "Slide Deck (22-Page PDF) ↗" },
    photos: [
      { src: "images/trimme/trimme-figma-5screens.png", cap: { id: "5 Layar Customer Mobile App (Figma)", en: "5-Screen Customer Mobile App (Figma)" } },
      { src: "images/trimme/trimme-reports.png", cap: { id: "Output Reports: E-Receipt, Komisi 40% & CRM", en: "Output Reports: E-Receipt, 40% Payroll & CRM" } },
      { src: "images/trimme/trimme-erd.png", cap: { id: "Entity Relationship Diagram (9 Entitas 3NF)", en: "Entity Relationship Diagram (9 Entities 3NF)" } },
      { src: "images/trimme/trimme-arch.png", cap: { id: "Component Diagram (3-Layer Architecture)", en: "Component Diagram (3-Layer Architecture)" } },
    ],
  },
};

const ventureModal = document.getElementById("ventureModal");
const ventureStage = document.getElementById("ventureStage");
const ventureGallerySection = document.getElementById("ventureGallerySection");
const mediaLightbox = document.getElementById("mediaLightbox");
const lightboxInner = document.getElementById("lightboxInner");
const lightboxCaption = document.getElementById("lightboxCaption");

function openLightbox(type, src, caption) {
  if (!mediaLightbox || !lightboxInner) return;
  if (type === "video") {
    lightboxInner.innerHTML = `<video src="${src}" controls autoplay loop playsinline></video>`;
  } else {
    lightboxInner.innerHTML = `<img src="${src}" alt="${caption}" />`;
  }
  if (lightboxCaption) lightboxCaption.textContent = caption || "";
  mediaLightbox.classList.add("open");
  mediaLightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  if (!mediaLightbox) return;
  const v = lightboxInner?.querySelector("video");
  if (v) v.pause();
  if (lightboxInner) lightboxInner.innerHTML = "";
  mediaLightbox.classList.remove("open");
  mediaLightbox.setAttribute("aria-hidden", "true");
}

document.getElementById("closeLightboxBtn")?.addEventListener("click", closeLightbox);
mediaLightbox?.addEventListener("click", (e) => {
  if (e.target === mediaLightbox) closeLightbox();
});

function openVentureModal(key) {
  const data = ventureDetails[key]?.[currentLang] || ventureDetails[key]?.id;
  const vid = ventureVideos[key];
  if (!data || !vid) return;

  if (key === "trimme") {
    const isEn = currentLang === "en";
    ventureStage.innerHTML = `
      <div class="trimme-reel">
        <span class="tr-hud-label"><i class="tr-hud-dot"></i>TRIMME &bull; PRODUCT INTRO REEL</span>
        <div class="tr-slide tr-slide-1">
          <span class="tr-brand-eyebrow">DIGITAL BARBERSHOP ECOSYSTEM</span>
          <div class="tr-brand-title">TRIMME App</div>
          <p class="tr-brand-sub">${
            isEn
              ? "Sharp. Clean. Effortless. Real-time multi-outlet reservation, QR E-Ticket check-in, & automated CRM."
              : "Reservasi multi-outlet real-time bebas bentrok, QR E-Ticket, Grooming Notes, & CRM otomatis."
          }</p>
          <div class="tr-brand-pills">
            <span>5 Figma Screens</span>
            <span>9 Entities 3NF</span>
            <span>3-Layer Architecture</span>
          </div>
        </div>
        <div class="tr-slide tr-slide-2">
          <img class="tr-media-img" src="images/trimme/trimme-figma-5screens.png" alt="TRIMME 5 Figma Screens" />
          <span class="tr-slide-cap">01 &bull; CUSTOMER MOBILE APP (FIGMA 5 SCREENS)</span>
        </div>
        <div class="tr-slide tr-slide-3">
          <img class="tr-media-img" src="images/trimme/trimme-reports.png" alt="TRIMME Output Reports" />
          <span class="tr-slide-cap">02 &bull; E-RECEIPT, 40% BARBER PAYROLL &amp; CRM TICKETS</span>
        </div>
        <div class="tr-slide tr-slide-4">
          <img class="tr-media-img" src="images/trimme/trimme-erd.png" alt="TRIMME ERD 9 Entities 3NF" />
          <span class="tr-slide-cap">03 &bull; RELATIONAL ERD &amp; 3NF NORMALIZATION (9 ENTITIES)</span>
        </div>
        <div class="tr-progress-bar"><div class="tr-progress-fill"></div></div>
      </div>
    `;
  } else {
    ventureStage.innerHTML = `
      <div class="v-scene">
        <video class="v-scene-video" autoplay loop muted playsinline preload="auto" poster="${vid.poster}">
          <source src="${vid.src}" type="video/mp4" />
        </video>
      </div>
    `;
  }

  document.getElementById("ventureModalBadge").textContent = data.badge;
  document.getElementById("ventureModalRole").textContent = data.role;
  document.getElementById("ventureModalTitle").textContent = data.title;
  document.getElementById("ventureModalSummary").textContent = data.summary;
  document.getElementById("ventureModalListTitle").textContent = data.listTitle;
  document.getElementById("ventureModalHighlights").innerHTML = data.highlights
    .map((h) => `<div class="v-highlight-card"><div class="v-highlight-val">${h.val}</div><div class="v-highlight-lbl">${h.lbl}</div></div>`)
    .join("");
  document.getElementById("ventureModalList").innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join("");
  document.getElementById("ventureModalWa").href = `https://wa.me/6281327682644?text=${encodeURIComponent(data.waText)}`;

  // Render clean white-editorial documentation showcase (captions below frames, zero blur, zero noisy badges)
  const gal = ventureGalleries[key];
  if (ventureGallerySection) {
    if (gal) {
      const lang = currentLang === "en" ? "en" : "id";
      const videosHtml = (gal.videos || [])
        .map(
          (v) => `
          <button type="button" class="vg-card" data-lb-type="video" data-lb-src="${v.src}" data-lb-cap="${v.cap[lang]}">
            <div class="vg-frame">
              <video src="${v.src}" autoplay loop muted playsinline preload="metadata"></video>
            </div>
            <span class="vg-caption-row"><span class="vg-video-dot"></span><span>${v.cap[lang]}</span></span>
          </button>`
        )
        .join("");
      const photosHtml = (gal.photos || [])
        .map(
          (p) => `
          <button type="button" class="vg-card" data-lb-type="image" data-lb-src="${p.src}" data-lb-cap="${p.cap[lang]}">
            <div class="vg-frame">
              <img src="${p.src}" alt="${p.cap[lang]}" loading="lazy" />
            </div>
            <span class="vg-caption-row"><span>${p.cap[lang]}</span></span>
          </button>`
        )
        .join("");
      const actionLinks = [];
      if (gal.figmaUrl) {
        actionLinks.push(`<a href="${gal.figmaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-dark-solid" style="padding:8px 14px;font-size:0.76rem">${gal.figmaLabel[lang]}</a>`);
      }
      if (gal.deckUrl) {
        actionLinks.push(`<a href="${gal.deckUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-light-pill" style="padding:8px 14px;font-size:0.76rem">${gal.deckLabel[lang]}</a>`);
      }
      const rightHeaderHtml = actionLinks.length
        ? `<div style="display:flex;flex-wrap:wrap;gap:8px">${actionLinks.join("")}</div>`
        : `<span class="vg-hint">${gal.hint[lang]}</span>`;
      const photoRowClass = gal.layout === "wide" ? "vg-row-2-wide" : "vg-row-4";
      ventureGallerySection.innerHTML = `
        <div class="vg-header" style="flex-wrap:wrap;align-items:center">
          <h4 class="venture-subhead" style="padding-top:0">${gal.title[lang]}</h4>
          ${rightHeaderHtml}
        </div>
        ${videosHtml ? `<div class="vg-editorial-row vg-row-3">${videosHtml}</div>` : ""}
        ${photosHtml ? `<div class="vg-editorial-row ${photoRowClass}">${photosHtml}</div>` : ""}
      `;
      ventureGallerySection.hidden = false;
      ventureGallerySection.querySelectorAll(".vg-card").forEach((btn) => {
        btn.addEventListener("click", () => openLightbox(btn.dataset.lbType, btn.dataset.lbSrc, btn.dataset.lbCap));
      });
    } else {
      ventureGallerySection.innerHTML = "";
      ventureGallerySection.hidden = true;
    }
  }

  ventureModal.classList.add("open");
  ventureModal.setAttribute("aria-hidden", "false");

  const videoEl = ventureStage.querySelector("video");
  if (videoEl) {
    videoEl.muted = true;
    videoEl.loop = true;
    videoEl.playsInline = true;
    videoEl.addEventListener("ended", () => {
      videoEl.currentTime = 0;
      const r = videoEl.play();
      if (r && typeof r.catch === "function") r.catch(() => {});
    });
    videoEl.load();
    const p = videoEl.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }
}

function closeVentureModal() {
  const videoEl = ventureStage.querySelector("video");
  if (videoEl) videoEl.pause();
  ventureGallerySection?.querySelectorAll("video").forEach((v) => v.pause());
  closeLightbox();
  ventureModal.classList.remove("open");
  ventureModal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".stack-card, .btn-case").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.stopPropagation();
    openVentureModal(el.dataset.venture);
  });
});
document.getElementById("closeVentureBtn")?.addEventListener("click", closeVentureModal);
document.getElementById("closeVentureBtnFooter")?.addEventListener("click", closeVentureModal);
ventureModal?.addEventListener("click", (e) => {
  if (e.target === ventureModal) closeVentureModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (mediaLightbox?.classList.contains("open")) {
      closeLightbox();
      return;
    }
    closeVentureModal();
    closeCvModal();
    closeDrawer();
  }
});

// 11. DIRECT CONTACT FORM -> WHATSAPP / GMAIL
const contactForm = document.getElementById("contactForm");
const sendGmailBtn = document.getElementById("sendGmailBtn");

function getFormValues() {
  return {
    name: document.getElementById("visitorName").value.trim(),
    email: document.getElementById("visitorEmail").value.trim(),
    message: document.getElementById("visitorMessage").value.trim(),
  };
}

contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const { name, email, message } = getFormValues();
  const text = `Halo Dimmas,%0A%0ANama: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0A%0APesan:%0A${encodeURIComponent(message)}`;
  window.open(`https://wa.me/6281327682644?text=${text}`, "_blank", "noopener,noreferrer");
});

sendGmailBtn?.addEventListener("click", () => {
  const { name, email, message } = getFormValues();
  if (!name || !message) {
    contactForm.reportValidity();
    return;
  }
  const subject = encodeURIComponent(`Pesan Portofolio dari ${name}`);
  const body = encodeURIComponent(`Halo Dimmas,\n\nNama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
  window.open(
    `https://mail.google.com/mail/?view=cm&fs=1&to=mhndrstory21@gmail.com&su=${subject}&body=${body}`,
    "_blank",
    "noopener,noreferrer"
  );
});
