// Bilingual Dictionary (ID / EN)
const translations = {
  id: {
    "nav.home": "HOME",
    "nav.about": "ABOUT",
    "nav.ventures": "VENTURES",
    "nav.expertise": "EXPERTISE",
    "nav.contact": "CONTACT",
    "nav.resume": "VIEW CV",
    "hero.badge1": "3 Family Business Units",
    "hero.badge2": "1 Tahun di Arab Saudi",
    "hero.badge3": "Siap Magang Sem. 6",
    "hero.greeting": "Halo, saya",
    "hero.role": "Entrepreneurship • Marketing & Sales • Umrah Hospitality",
    "hero.bio":
      "Mahasiswa semester 6 dengan pengalaman nyata membantu operasional & pemasaran di tiga lini bisnis keluarga (Otomotif, Properti, dan Distribusi Daging), serta 1 tahun pengalaman langsung menangani jamaah umroh di Arab Saudi bersama Muthawwif. Fasih berbahasa Arab dan memiliki passion kuat di bidang marketing & penjualan.",
    "hero.ctaWa": "Hubungi WhatsApp",
    "hero.ctaProjects": "Lihat Portofolio",
    "hero.photoHint": "Siap diganti foto profil kamu",
    "hero.portraitSub": "BUSINESS & MARKETING",
    "about.quote":
      '"Belajar bisnis paling cepat bukan hanya dari teori di kelas, tetapi dari terjun langsung melayani pelanggan, membangun kepercayaan, dan menjaga kualitas setiap hari."',
    "about.langLabel": "BAHASA",
    "about.langId": "Native",
    "about.langAr": "Fasih / Percakapan",
    "about.langEn": "Menengah",
    "about.desc1":
      "Saya adalah mahasiswa semester 6 yang aktif membantu pengelolaan dan pemasaran tiga unit usaha keluarga: <strong>MahendraAutoHouse</strong> (otomotif), <strong>Kost Endang Suprapti</strong> (properti), dan <strong>RUMINI Meat Supply</strong> (suplai daging).",
    "about.desc2":
      "Selain itu, saya memiliki pengalaman internasional selama <strong>1 tahun di Arab Saudi</strong> dalam menangani jamaah umroh dan berkolaborasi langsung dengan para Muthawwif. Berbekal latar belakang menghafal Al-Qur'an dan kemampuan Bahasa Arab yang baik, saya terbiasa berkomunikasi lintas budaya, melayani dengan empati, dan mengeksekusi strategi penjualan.",
    "about.p1": "BUSINESS OPS",
    "about.p2": "MARKETING & SALES",
    "about.p3": "UMRAH SERVICE",
    "about.p4": "ARABIC COMM",
    "about.m1": "Unit Bisnis",
    "about.m2": "Pengalaman Saudi",
    "about.m3": "Bahasa Dikuasai",
    "about.m4": "Siap Magang",
    "ventures.title": 'Featured Ventures<span class="text-teal">.</span>',
    "ventures.subtitle":
      "Arahkan kursor atau klik kartu untuk melihat detail kontribusi saya di setiap unit bisnis & pengalaman lapangan.",
    "ventures.ctaDetail": "Lihat Detail & Animasi &rarr;",
    "v1.cat": "Otomotif",
    "v1.role": "Bisnis Keluarga • Marketing & Operasional",
    "v1.desc":
      "Membantu operasional dan pemasaran usaha otomotif keluarga—mulai dari komunikasi dengan calon pembeli, penawaran unit, hingga menjaga kepuasan dan kepercayaan pelanggan.",
    "v2.cat": "Properti",
    "v2.role": "Bisnis Keluarga • Pengelolaan Properti & Penghuni",
    "v2.desc":
      "Ikut membantu pengelolaan properti hunian kos keluarga, promosi ketersediaan kamar, pelayanan penghuni, serta memastikan kenyamanan dan tingkat hunian tetap optimal.",
    "v3.cat": "Suplai Daging",
    "v3.role": "Bisnis Keluarga • Penjualan & Distribusi",
    "v3.desc":
      "Mendukung penjualan dan distribusi suplai daging segar ke pelanggan maupun mitra usaha, menjaga ketepatan pesanan, kualitas produk, serta hubungan jangka panjang dengan pembeli.",
    "v4.cat": "Arab Saudi • 1 Tahun",
    "v4.title": "Handling Jamaah Umroh",
    "v4.role": "Hospitality & Kolaborasi Muthawwif",
    "v4.desc":
      "Berpengalaman 1 tahun di Arab Saudi menangani kebutuhan jamaah umroh secara langsung, berkoordinasi dengan Muthawwif setempat, dan berkomunikasi aktif menggunakan Bahasa Arab.",
    "skills.title": 'Skills & Strengths<span class="text-teal">.</span>',
    "skills.s1Title": "Marketing & Sales",
    "skills.s2Title": "Operasional Bisnis",
    "skills.s3Title": "Hospitality & Koordinasi Lapangan",
    "skills.s4Title": "Bahasa & Nilai Pribadi",
    "exp.tag1": "PENGALAMAN",
    "exp.p1": "1 Tahun • Arab Saudi",
    "exp.t1": "Handling Jamaah Umroh & Kolaborasi Muthawwif",
    "exp.b1": "Menangani dan melayani kebutuhan jamaah umroh secara langsung selama 1 tahun di Arab Saudi.",
    "exp.b2": "Berkolaborasi erat dengan Muthawwif lokal untuk memastikan kelancaran ibadah dan kenyamanan jamaah.",
    "exp.b3": "Menggunakan Bahasa Arab secara aktif untuk koordinasi lapangan dan komunikasi lintas budaya.",
    "exp.tag2": "BISNIS KELUARGA",
    "exp.p2": "Berjalan • Indonesia",
    "exp.t2": "Operasional Bisnis & Dukungan Pemasaran",
    "exp.b4": "<strong>MahendraAutoHouse</strong> — Mendukung pemasaran, komunikasi calon pembeli, dan layanan otomotif.",
    "exp.b5": "<strong>Kost Endang Suprapti</strong> — Membantu pengelolaan properti kos, promosi kamar, dan relasi penghuni.",
    "exp.b6": "<strong>RUMINI Meat Supply</strong> — Membantu penjualan, koordinasi pesanan, dan menjaga kepercayaan pelanggan.",
    "exp.tag3": "PENDIDIKAN & LATAR BELAKANG",
    "exp.p3": "Semester 6 • Siap Magang",
    "exp.t3": "Mahasiswa Aktif & Latar Belakang Tahfidz Al-Qur'an",
    "exp.eduDesc":
      "Saat ini menempuh semester 6 dan siap berkontribusi dalam program magang di bidang Marketing, Business Development, Operations, maupun Hospitality. Latar belakang menghafal Al-Qur'an membentuk kedisiplinan, integritas, dan kemampuan Bahasa Arab yang kuat.",
    "contact.title": 'Contact<span class="text-teal">.</span>',
    "contact.heading": "Mari berdiskusi soal peluang magang atau kolaborasi bisnis.",
    "contact.sub": "Klik langsung tombol WhatsApp atau Email di bawah ini untuk terhubung dengan saya tanpa ribet.",
    "contact.nameLabel": "Nama Anda",
    "contact.emailLabel": "Email Anda",
    "contact.msgLabel": "Pesan",
    "contact.sendWa": "Kirim via WhatsApp",
    "contact.sendGmail": "Kirim via Gmail",
  },
  en: {
    "nav.home": "HOME",
    "nav.about": "ABOUT",
    "nav.ventures": "VENTURES",
    "nav.expertise": "EXPERTISE",
    "nav.contact": "CONTACT",
    "nav.resume": "VIEW CV",
    "hero.badge1": "3 Family Business Units",
    "hero.badge2": "1 Year in Saudi Arabia",
    "hero.badge3": "Open for Internship",
    "hero.greeting": "Hello, I'm",
    "hero.role": "Entrepreneurship • Marketing & Sales • Umrah Hospitality",
    "hero.bio":
      "6th-semester university student with hands-on experience supporting operations & marketing across three family business units (Automotive, Property, and Meat Supply), plus 1 year of on-site Umrah pilgrim handling in Saudi Arabia collaborating with Muthawwifs. Fluent in Arabic with a strong passion for marketing & sales.",
    "hero.ctaWa": "Chat on WhatsApp",
    "hero.ctaProjects": "View Ventures",
    "hero.photoHint": "Ready for your profile photo",
    "hero.portraitSub": "BUSINESS & MARKETING",
    "about.quote":
      '"The fastest way to learn business is not only in the classroom, but by serving customers directly, building trust, and delivering quality every day."',
    "about.langLabel": "LANGUAGES",
    "about.langId": "Native",
    "about.langAr": "Fluent / Conversational",
    "about.langEn": "Working Proficiency",
    "about.desc1":
      "I am a 6th-semester student actively supporting management and marketing across three family businesses: <strong>MahendraAutoHouse</strong> (automotive), <strong>Kost Endang Suprapti</strong> (property), and <strong>RUMINI Meat Supply</strong> (meat distribution).",
    "about.desc2":
      "Additionally, I spent <strong>1 year in Saudi Arabia</strong> handling Umrah pilgrims and collaborating directly with local Muthawwifs. Supported by my Qur'an memorization background and Arabic fluency, I thrive in cross-cultural communication, hospitality, and persuasive sales.",
    "about.p1": "BUSINESS OPS",
    "about.p2": "MARKETING & SALES",
    "about.p3": "UMRAH SERVICE",
    "about.p4": "ARABIC COMM",
    "about.m1": "Business Units",
    "about.m2": "Saudi Arabia Exp.",
    "about.m3": "Languages Spoken",
    "about.m4": "Ready for Intern",
    "ventures.title": 'Featured Ventures<span class="text-teal">.</span>',
    "ventures.subtitle":
      "Hover or click any card to explore my hands-on role across each family business and field experience.",
    "ventures.ctaDetail": "View Details & Animation &rarr;",
    "v1.cat": "Automotive",
    "v1.role": "Family Business • Marketing & Operations Support",
    "v1.desc":
      "Supporting marketing and daily operations for the family automotive business—from buyer communication and unit inquiries to maintaining customer satisfaction and trust.",
    "v2.cat": "Property",
    "v2.role": "Family Business • Property & Tenant Management",
    "v2.desc":
      "Assisting in managing the family boarding house property, promoting room availability, handling tenant needs, and maintaining high occupancy and comfort.",
    "v3.cat": "F&B Supply",
    "v3.role": "Family Business • Sales & Distribution Support",
    "v3.desc":
      "Supporting fresh meat sales and distribution to retail and business buyers, ensuring order accuracy, product quality, and long-term client relationships.",
    "v4.cat": "Saudi Arabia • 1 Year",
    "v4.title": "Umrah Pilgrim Handling",
    "v4.role": "Hospitality & Muthawwif Collaboration",
    "v4.desc":
      "1 year of direct experience in Saudi Arabia assisting Umrah pilgrims, coordinating closely with local Muthawwifs, and communicating actively in Arabic.",
    "skills.title": 'Skills & Strengths<span class="text-teal">.</span>',
    "skills.s1Title": "Marketing & Sales",
    "skills.s2Title": "Business Operations",
    "skills.s3Title": "Hospitality & Field Coordination",
    "skills.s4Title": "Languages & Personal Values",
    "exp.tag1": "EXPERIENCE",
    "exp.p1": "1 Year • Saudi Arabia",
    "exp.t1": "Umrah Pilgrim Handling & Muthawwif Collaboration",
    "exp.b1": "Directly assisted and served Umrah pilgrims on-site for 1 year in Saudi Arabia.",
    "exp.b2": "Collaborated closely with local Muthawwifs to ensure smooth pilgrimage schedules and comfort.",
    "exp.b3": "Used Arabic actively for field coordination and cross-cultural communication.",
    "exp.tag2": "FAMILY BUSINESS",
    "exp.p2": "Ongoing • Indonesia",
    "exp.t2": "Business Operations & Marketing Support",
    "exp.b4": "<strong>MahendraAutoHouse</strong> — Supported marketing, buyer communication, and automotive services.",
    "exp.b5": "<strong>Kost Endang Suprapti</strong> — Assisted with property operations, room promotion, and tenant relations.",
    "exp.b6": "<strong>RUMINI Meat Supply</strong> — Supported sales, order fulfillment, and customer retention.",
    "exp.tag3": "EDUCATION & BACKGROUND",
    "exp.p3": "Semester 6 • Open for Internship",
    "exp.t3": "Undergraduate Student & Qur'an Memorization Background",
    "exp.eduDesc":
      "Currently in my 6th semester and ready to contribute to internship roles in Marketing, Business Development, Operations, or Hospitality. My Tahfidz Al-Qur'an background built strong discipline, integrity, and Arabic language fluency.",
    "contact.title": 'Contact<span class="text-teal">.</span>',
    "contact.heading": "Let's discuss internship opportunities or business collaborations.",
    "contact.sub": "Click WhatsApp or Gmail below to reach me directly in one click.",
    "contact.nameLabel": "Your Name",
    "contact.emailLabel": "Your Email",
    "contact.msgLabel": "Message",
    "contact.sendWa": "Send via WhatsApp",
    "contact.sendGmail": "Send via Gmail",
  },
};

// Language Switcher
let currentLang = "id";
const langButtons = document.querySelectorAll(".lang-btn");
function setLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang] || translations.id;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
  langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

// Horizontal Accordion Gallery Interaction
const accCards = document.querySelectorAll(".acc-card");
function activateCard(targetCard) {
  accCards.forEach((card) => card.classList.remove("active"));
  targetCard.classList.add("active");
}

accCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    if (window.innerWidth > 960) activateCard(card);
  });
  card.addEventListener("click", () => activateCard(card));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activateCard(card);
    }
  });
});

// Sticky Navbar Active Pill Tracking
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link, .mobile-link");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.dataset.section === id);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);

sections.forEach((sec) => sectionObserver.observe(sec));

// Scroll Reveal Animation
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Mobile Menu Toggle
const hamburgerBtn = document.getElementById("hamburgerBtn");
const mobileMenu = document.getElementById("mobileMenu");

hamburgerBtn.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("open");
  hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
  });
});

// CV Modal
const cvModal = document.getElementById("cvModal");
const openCvBtns = [document.getElementById("openCvBtn"), document.getElementById("openCvBtnMobile")];
const closeCvBtns = [document.getElementById("closeCvBtn"), document.getElementById("closeCvBtnFooter")];

openCvBtns.forEach((btn) => {
  if (btn) {
    btn.addEventListener("click", () => {
      cvModal.classList.add("open");
      cvModal.setAttribute("aria-hidden", "false");
    });
  }
});

function closeModal() {
  cvModal.classList.remove("open");
  cvModal.setAttribute("aria-hidden", "true");
}

closeCvBtns.forEach((btn) => {
  if (btn) btn.addEventListener("click", closeModal);
});

cvModal.addEventListener("click", (e) => {
  if (e.target === cvModal) closeModal();
});

// Direct Contact Form -> WhatsApp or Gmail
const contactForm = document.getElementById("contactForm");
const sendGmailBtn = document.getElementById("sendGmailBtn");

function getFormValues() {
  const name = document.getElementById("visitorName").value.trim();
  const email = document.getElementById("visitorEmail").value.trim();
  const message = document.getElementById("visitorMessage").value.trim();
  return { name, email, message };
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const { name, email, message } = getFormValues();
  const text = `Halo Dimmas,%0A%0ANama: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0A%0APesan:%0A${encodeURIComponent(message)}`;
  window.open(`https://wa.me/6281327682644?text=${text}`, "_blank", "noopener,noreferrer");
});

sendGmailBtn.addEventListener("click", () => {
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

// Venture Detail Modal & Industry-Specific SVG Animations
const ventureStages = {
  auto: `
    <svg viewBox="0 0 640 210" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="autoGlow" cx="50%" cy="65%" r="55%">
          <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#080b0c" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="beamGrad" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.65"/>
          <stop offset="100%" stop-color="#2dd4bf" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="640" height="210" fill="url(#autoGlow)"/>
      <!-- Animated Speed Lines -->
      <line class="anim-speed-1" x1="480" y1="52" x2="610" y2="52" stroke="#2dd4bf" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
      <line class="anim-speed-2" x1="430" y1="84" x2="580" y2="84" stroke="#f59e0b" stroke-width="1.5" stroke-linecap="round" opacity="0.45"/>
      <line class="anim-speed-3" x1="500" y1="158" x2="620" y2="158" stroke="#2dd4bf" stroke-width="1.5" stroke-linecap="round" opacity="0.4"/>
      <!-- Road line -->
      <line x1="40" y1="162" x2="600" y2="162" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
      <!-- Headlight beam -->
      <polygon class="anim-headlight" points="452,124 620,104 620,154 452,136" fill="url(#beamGrad)"/>
      <!-- Sleek Car Silhouette -->
      <g class="anim-car">
        <path d="M165 138 L185 110 C200 94 235 84 285 84 L355 84 C390 84 415 98 442 114 L462 122 C472 126 476 134 474 144 L165 144 Z" fill="#12191d" stroke="#2dd4bf" stroke-width="2.2"/>
        <path d="M225 110 L250 92 L345 92 L382 110 Z" fill="rgba(45,212,191,0.14)" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
        <circle cx="230" cy="146" r="18" fill="#0a0d0e" stroke="#f59e0b" stroke-width="3"/>
        <circle cx="230" cy="146" r="7" fill="#2dd4bf"/>
        <circle cx="412" cy="146" r="18" fill="#0a0d0e" stroke="#f59e0b" stroke-width="3"/>
        <circle cx="412" cy="146" r="7" fill="#2dd4bf"/>
        <rect class="anim-headlight" x="454" y="124" width="14" height="6" rx="3" fill="#2dd4bf"/>
        <rect x="166" y="122" width="10" height="6" rx="2" fill="#f59e0b"/>
      </g>
      <text x="28" y="34" fill="#2dd4bf" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="2">// AUTOMOTIVE SHOWCASE</text>
    </svg>
  `,
  kost: `
    <svg viewBox="0 0 640 210" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="kostGlow" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#080b0c" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="210" fill="url(#kostGlow)"/>
      <line x1="60" y1="172" x2="580" y2="172" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
      <!-- Modern Minimalist Boarding House -->
      <rect x="190" y="54" width="260" height="118" rx="6" fill="#12171a" stroke="#f59e0b" stroke-width="2"/>
      <polygon points="175,58 320,24 465,58" fill="#182024" stroke="#2dd4bf" stroke-width="2"/>
      <!-- Glowing Animated Windows -->
      <rect class="anim-win-1" x="218" y="74" width="44" height="32" rx="4" fill="#f59e0b"/>
      <rect class="anim-win-2" x="298" y="74" width="44" height="32" rx="4" fill="#fbbf24"/>
      <rect class="anim-win-3" x="378" y="74" width="44" height="32" rx="4" fill="#f59e0b"/>
      <rect class="anim-win-4" x="218" y="120" width="44" height="32" rx="4" fill="#2dd4bf"/>
      <rect class="anim-win-2" x="378" y="120" width="44" height="32" rx="4" fill="#fbbf24"/>
      <!-- Entrance Door -->
      <rect x="302" y="122" width="36" height="50" rx="3" fill="#0a0d0e" stroke="#2dd4bf" stroke-width="1.8"/>
      <circle cx="330" cy="148" r="2.5" fill="#f59e0b"/>
      <text x="28" y="34" fill="#f59e0b" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="2">// PROPERTY &amp; LIVING</text>
    </svg>
  `,
  meat: `
    <svg viewBox="0 0 640 210" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="meatGlow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stop-color="#ef4444" stop-opacity="0.26"/>
          <stop offset="100%" stop-color="#080b0c" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="210" fill="url(#meatGlow)"/>
      <!-- Rising Freshness / Culinary Wisps -->
      <path class="anim-steam-1" d="M275 90 Q268 72 278 54" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
      <path class="anim-steam-2" d="M320 84 Q312 64 322 46" fill="none" stroke="#2dd4bf" stroke-width="2" stroke-linecap="round"/>
      <path class="anim-steam-3" d="M365 90 Q358 72 368 54" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
      <!-- Quality Seal Ring -->
      <circle class="anim-seal" cx="320" cy="118" r="56" fill="rgba(239,68,68,0.08)" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 5"/>
      <circle cx="320" cy="118" r="42" fill="#12171a" stroke="#ef4444" stroke-width="2"/>
      <text x="320" y="114" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="14">FRESH</text>
      <text x="320" y="132" text-anchor="middle" fill="#2dd4bf" font-family="JetBrains Mono, monospace" font-size="10">QUALITY CUT</text>
      <text x="28" y="34" fill="#f59e0b" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="2">// FRESH MEAT SUPPLY</text>
    </svg>
  `,
  umrah: `
    <svg viewBox="0 0 640 210" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="umrahGlow" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#080b0c" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="210" fill="url(#umrahGlow)"/>
      <!-- Twinkling Stars -->
      <circle class="anim-star-1" cx="150" cy="54" r="2.5" fill="#fbbf24"/>
      <circle class="anim-star-2" cx="220" cy="36" r="2" fill="#2dd4bf"/>
      <circle class="anim-star-3" cx="445" cy="46" r="2.5" fill="#fbbf24"/>
      <circle class="anim-star-4" cx="505" cy="72" r="2" fill="#2dd4bf"/>
      <!-- Crescent Moon -->
      <path d="M476 42 A14 14 0 1 0 492 60 A11 11 0 1 1 476 42 Z" fill="#fbbf24"/>
      <!-- Mosque Arches & Minarets -->
      <line x1="60" y1="174" x2="580" y2="174" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
      <rect x="198" y="72" width="16" height="102" fill="#121a1c" stroke="#2dd4bf" stroke-width="1.6"/>
      <polygon points="196,72 206,52 216,72" fill="#fbbf24"/>
      <rect x="426" y="72" width="16" height="102" fill="#121a1c" stroke="#2dd4bf" stroke-width="1.6"/>
      <polygon points="424,72 434,52 444,72" fill="#fbbf24"/>
      <!-- Central Dome -->
      <path d="M250 116 C250 66 390 66 390 116 Z" fill="#121d1f" stroke="#fbbf24" stroke-width="2"/>
      <rect x="235" y="116" width="170" height="58" fill="#10171a" stroke="#2dd4bf" stroke-width="1.8"/>
      <path d="M298 174 L298 140 C298 128 342 128 342 140 L342 174 Z" fill="#080b0c" stroke="#fbbf24" stroke-width="1.6"/>
      <text x="28" y="34" fill="#2dd4bf" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="2">// SAUDI ARABIA &bull; UMRAH HOSPITALITY</text>
    </svg>
  `,
};

const ventureDetails = {
  auto: {
    id: {
      badge: "Otomotif",
      role: "Bisnis Keluarga • Marketing & Operasional",
      title: "MahendraAutoHouse",
      summary:
        "Unit bisnis otomotif keluarga tempat saya ikut membantu proses pemasaran unit, komunikasi langsung dengan calon pembeli, serta menjaga kepercayaan pelanggan dari tahap tanya-jawab hingga transaksi.",
      highlights: [
        { val: "Direct Sales", lbl: "Komunikasi Pembeli" },
        { val: "Negotiation", lbl: "Penawaran Unit" },
        { val: "Trust", lbl: "Kepuasan Pelanggan" },
      ],
      listTitle: "Peran & Kontribusi Utama",
      bullets: [
        "Membantu promosi dan penyampaian spesifikasi unit kendaraan kepada calon pembeli secara jelas dan persuasif.",
        "Menangani pertanyaan pelanggan, menjadwalkan pengecekan unit, dan membangun komunikasi yang ramah serta responsif.",
        "Mendukung kelancaran operasional harian bisnis otomotif keluarga agar pelayanan tetap rapi dan profesional.",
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
        "Supported day-to-day showroom operations to keep customer service smooth and reliable.",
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
        "Usaha properti hunian kos keluarga di mana saya berperan membantu pemasaran kamar, menyambut calon penghuni, serta menjaga kenyamanan dan komunikasi yang baik dengan seluruh penghuni.",
      highlights: [
        { val: "Property Ops", lbl: "Pengelolaan Harian" },
        { val: "Occupancy", lbl: "Promosi Kamar" },
        { val: "Hospitality", lbl: "Relasi Penghuni" },
      ],
      listTitle: "Peran & Kontribusi Utama",
      bullets: [
        "Membantu mempromosikan ketersediaan kamar kos dan merespons calon penghuni dengan cepat.",
        "Mengelola komunikasi dengan penghuni terkait kebutuhan harian, kenyamanan, dan pemeliharaan fasilitas.",
        "Ikut menjaga standar pelayanan hunian agar tingkat retensi dan kepuasan penghuni tetap tinggi.",
      ],
      waText: "Halo Dimmas, saya ingin berdiskusi lebih lanjut mengenai pengelolaan di Kost Endang Suprapti.",
    },
    en: {
      badge: "Property",
      role: "Family Business • Property & Tenant Management",
      title: "Kost Endang Suprapti",
      summary:
        "Our family boarding house property where I assist with room marketing, prospective tenant onboarding, and maintaining daily comfort and tenant satisfaction.",
      highlights: [
        { val: "Property Ops", lbl: "Daily Management" },
        { val: "Occupancy", lbl: "Room Promotion" },
        { val: "Hospitality", lbl: "Tenant Care" },
      ],
      listTitle: "Key Roles & Contributions",
      bullets: [
        "Promoted room availability and handled inquiries from prospective tenants promptly.",
        "Managed tenant communications regarding daily needs, comfort, and facility upkeep.",
        "Helped maintain high service standards to support strong tenant retention.",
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
        "Usaha suplai dan distribusi daging segar keluarga. Di sini saya terbiasa menangani penjualan, pencatatan pesanan, serta memastikan kualitas dan ketepatan pengiriman ke pelanggan.",
      highlights: [
        { val: "B2B & B2C", lbl: "Penjualan Aktif" },
        { val: "Fresh QC", lbl: "Kualitas Produk" },
        { val: "On-Time", lbl: "Ketepatan Pesanan" },
      ],
      listTitle: "Peran & Kontribusi Utama",
      bullets: [
        "Membantu penjualan daging segar ke pelanggan rumah tangga maupun pembeli rutin/mitra usaha.",
        "Mengkoordinasikan pesanan agar volume, potongan, dan jadwal pengiriman sesuai permintaan pembeli.",
        "Menjaga hubungan jangka panjang dengan pelanggan melalui pelayanan yang jujur dan konsisten.",
      ],
      waText: "Halo Dimmas, saya tertarik berdiskusi mengenai pengalaman Anda di RUMINI Meat Supply.",
    },
    en: {
      badge: "F&B Supply",
      role: "Family Business • Sales & Distribution",
      title: "RUMINI Meat Supply",
      summary:
        "Our family fresh meat supply business where I support active sales, order coordination, and consistent product quality for both retail and business buyers.",
      highlights: [
        { val: "B2B & B2C", lbl: "Active Sales" },
        { val: "Fresh QC", lbl: "Product Quality" },
        { val: "On-Time", lbl: "Order Accuracy" },
      ],
      listTitle: "Key Roles & Contributions",
      bullets: [
        "Supported fresh meat sales to household buyers and recurring business customers.",
        "Coordinated orders to ensure accurate weights, cuts, and timely fulfillment.",
        "Built repeat customer trust through honest, reliable communication and service.",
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
        "Pengalaman lapangan selama 1 tahun penuh di Arab Saudi dalam melayani jamaah umroh secara langsung, berkolaborasi erat dengan Muthawwif, dan berkomunikasi aktif menggunakan Bahasa Arab.",
      highlights: [
        { val: "1 Tahun", lbl: "Di Arab Saudi" },
        { val: "Bahasa Arab", lbl: "Komunikasi Aktif" },
        { val: "Muthawwif", lbl: "Kolaborasi Tim" },
      ],
      listTitle: "Peran & Kontribusi Utama",
      bullets: [
        "Menangani dan melayani kebutuhan jamaah umroh secara langsung di lapangan dengan sabar dan sigap.",
        "Berkolaborasi dengan Muthawwif lokal dalam mengatur koordinasi rombongan dan kelancaran agenda ibadah.",
        "Memanfaatkan kemampuan Bahasa Arab (didukung latar belakang menghafal Al-Qur'an) untuk menjembatani komunikasi lintas budaya.",
      ],
      waText: "Halo Dimmas, saya tertarik dengan pengalaman 1 tahun Anda handling jamaah umroh di Arab Saudi.",
    },
    en: {
      badge: "Saudi Arabia • 1 Year",
      role: "Hospitality & Muthawwif Collaboration",
      title: "Umrah Pilgrim Handling",
      summary:
        "One full year of on-site international experience in Saudi Arabia directly serving Umrah pilgrims, collaborating closely with Muthawwifs, and communicating fluently in Arabic.",
      highlights: [
        { val: "1 Year", lbl: "In Saudi Arabia" },
        { val: "Arabic", lbl: "Active Fluency" },
        { val: "Muthawwif", lbl: "Field Teamwork" },
      ],
      listTitle: "Key Roles & Contributions",
      bullets: [
        "Directly assisted and served Umrah pilgrims on-site with patience, empathy, and quick problem-solving.",
        "Collaborated closely with local Muthawwifs to coordinate group logistics and smooth pilgrimage schedules.",
        "Leveraged Arabic fluency (backed by a Qur'an memorization background) for seamless cross-cultural communication.",
      ],
      waText: "Hello Dimmas, I would love to hear more about your 1-year Umrah handling experience in Saudi Arabia.",
    },
  },
};

const ventureModal = document.getElementById("ventureModal");
const ventureStage = document.getElementById("ventureStage");
const ventureModalBadge = document.getElementById("ventureModalBadge");
const ventureModalRole = document.getElementById("ventureModalRole");
const ventureModalTitle = document.getElementById("ventureModalTitle");
const ventureModalSummary = document.getElementById("ventureModalSummary");
const ventureModalHighlights = document.getElementById("ventureModalHighlights");
const ventureModalListTitle = document.getElementById("ventureModalListTitle");
const ventureModalList = document.getElementById("ventureModalList");
const ventureModalWa = document.getElementById("ventureModalWa");

function openVentureModal(key) {
  const data = ventureDetails[key]?.[currentLang] || ventureDetails[key]?.id;
  if (!data) return;

  ventureStage.innerHTML = ventureStages[key] || "";
  ventureModalBadge.textContent = data.badge;
  ventureModalRole.textContent = data.role;
  ventureModalTitle.textContent = data.title;
  ventureModalSummary.textContent = data.summary;
  ventureModalListTitle.textContent = data.listTitle;
  ventureModalHighlights.innerHTML = data.highlights
    .map(
      (h) =>
        `<div class="v-highlight-card"><div class="v-highlight-val">${h.val}</div><div class="v-highlight-lbl">${h.lbl}</div></div>`
    )
    .join("");
  ventureModalList.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join("");
  ventureModalWa.href = `https://wa.me/6281327682644?text=${encodeURIComponent(data.waText)}`;

  ventureModal.classList.add("open");
  ventureModal.setAttribute("aria-hidden", "false");
}

function closeVentureModal() {
  ventureModal.classList.remove("open");
  ventureModal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".btn-venture-detail").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    openVentureModal(btn.dataset.venture);
  });
});

document.getElementById("closeVentureBtn")?.addEventListener("click", closeVentureModal);
document.getElementById("closeVentureBtnFooter")?.addEventListener("click", closeVentureModal);
ventureModal?.addEventListener("click", (e) => {
  if (e.target === ventureModal) closeVentureModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeVentureModal();
    closeModal();
  }
});
