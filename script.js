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

// Subtle Interactive Cursor Spotlight (Desktop Only)
const cursorGlow = document.getElementById("cursorGlow");
if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
  let targetX = -500;
  let targetY = -500;
  let currentX = -500;
  let currentY = -500;

  window.addEventListener("mousemove", (e) => {
    targetX = e.clientX - 230;
    targetY = e.clientY - 230;
  });

  function animateGlow() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    cursorGlow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    requestAnimationFrame(animateGlow);
  }
  animateGlow();
}

// Venture Detail Modal & Editorial Cinematic Canvas Scenes
const ventureStages = {
  auto: `
    <div class="v-scene">
      <div class="v-scene-bg" style="background-image: url('images/bg-auto.jpg');"></div>
      <div class="v-scene-vignette"></div>
      <canvas class="v-scene-canvas" id="ventureCanvas"></canvas>
      <div class="v-scene-hud">
        <div class="v-hud-top">
          <span class="v-hud-tag">// AUTOMOTIVE &bull; AERODYNAMIC MOTION</span>
        </div>
        <div class="v-hud-bottom">
          <span class="v-hud-caption">UNIT CURATION &bull; DIRECT SALES &bull; CLIENT TRUST</span>
          <div class="v-auto-bar" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>
      </div>
    </div>
  `,
  kost: `
    <div class="v-scene">
      <div class="v-scene-bg" style="background-image: url('images/bg-kost.jpg');"></div>
      <div class="v-scene-vignette"></div>
      <canvas class="v-scene-canvas" id="ventureCanvas"></canvas>
      <div class="v-kost-frame" aria-hidden="true"></div>
      <div class="v-scene-hud">
        <div class="v-hud-top">
          <span class="v-hud-tag">// RESIDENTIAL &bull; LIVING SPACE</span>
        </div>
        <div class="v-hud-bottom">
          <span class="v-hud-caption">COMFORTABLE LIVING &bull; TENANT CARE &bull; OCCUPANCY</span>
        </div>
      </div>
    </div>
  `,
  meat: `
    <div class="v-scene">
      <div class="v-scene-bg" style="background-image: url('images/bg-meat.jpg');"></div>
      <div class="v-scene-vignette"></div>
      <canvas class="v-scene-canvas" id="ventureCanvas"></canvas>
      <div class="v-scene-hud">
        <div class="v-hud-top">
          <span class="v-hud-tag">// FRESH MEAT DISTRIBUTION</span>
          <span class="v-meat-badge"><span class="v-meat-dot"></span>QUALITY ASSURED</span>
        </div>
        <div class="v-hud-bottom">
          <span class="v-hud-caption">FRESH CUTS &bull; B2B &amp; B2C SUPPLY &bull; ON-TIME DELIVERY</span>
        </div>
      </div>
    </div>
  `,
  umrah: `
    <div class="v-scene">
      <div class="v-scene-bg" style="background-image: url('images/bg-umrah.jpg');"></div>
      <div class="v-scene-vignette"></div>
      <canvas class="v-scene-canvas" id="ventureCanvas"></canvas>
      <div class="v-scene-hud">
        <div class="v-hud-top">
          <span class="v-hud-tag">// TAWAF &bull; 21.4225° N, 39.8262° E</span>
        </div>
        <div class="v-hud-bottom">
          <span class="v-hud-caption">1 YEAR ON-SITE &bull; MUTHAWWIF COLLABORATION</span>
          <span class="v-umrah-arabic">مكة المكرمة</span>
        </div>
      </div>
    </div>
  `,
};

let ventureAnimFrame = null;

function stopVentureAnimation() {
  if (ventureAnimFrame) {
    cancelAnimationFrame(ventureAnimFrame);
    ventureAnimFrame = null;
  }
}

function startVentureAnimation(key) {
  stopVentureAnimation();
  const canvas = document.getElementById("ventureCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  const W = rect.width || 640;
  const H = rect.height || 235;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);

  let t = 0;

  if (key === "umrah") {
    // Elegant aerial Tawaf: luminous pilgrim dots orbiting Ka'bah counter-clockwise
    const cx = W * 0.5;
    const cy = H * 0.52;
    const pilgrims = [];
    const ringCount = 6;
    for (let r = 0; r < ringCount; r++) {
      const radius = 34 + r * 14;
      const count = 20 + r * 10;
      for (let i = 0; i < count; i++) {
        pilgrims.push({
          angle: (Math.PI * 2 * i) / count + Math.random() * 0.15,
          radius: radius + (Math.random() - 0.5) * 5,
          speed: (0.0045 + Math.random() * 0.0022) * (1 - r * 0.08),
          size: 1.1 + Math.random() * 1.1,
          gold: Math.random() > 0.72,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    function drawUmrah() {
      ctx.clearRect(0, 0, W, H);
      t += 0.016;

      // Subtle Mataf circular floor rings
      for (let r = 0; r < 4; r++) {
        ctx.beginPath();
        ctx.arc(cx, cy, 38 + r * 24, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Hijr Ismail (Hatim) subtle golden arc
      ctx.beginPath();
      ctx.arc(cx, cy - 16, 15, Math.PI * 1.12, Math.PI * 1.88);
      ctx.strokeStyle = "rgba(251, 191, 36, 0.45)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Pilgrims orbiting counter-clockwise (Tawaf direction)
      pilgrims.forEach((p) => {
        p.angle -= p.speed;
        const x = cx + Math.cos(p.angle) * p.radius * 1.15;
        const y = cy + Math.sin(p.angle) * p.radius * 0.78;
        const alpha = 0.45 + 0.45 * Math.sin(t * 2 + p.phase);
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(251, 191, 36, ${alpha})`
          : `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      });

      // Sacred Ka'bah center monument (minimal top-down architectural)
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 34);
      glow.addColorStop(0, "rgba(251, 191, 36, 0.35)");
      glow.addColorStop(1, "rgba(251, 191, 36, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = "#090b0c";
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 1.8;
      ctx.fillRect(-13, -13, 26, 26);
      ctx.strokeRect(-13, -13, 26, 26);
      // Inner Kiswah golden band accent
      ctx.strokeStyle = "rgba(251, 191, 36, 0.45)";
      ctx.lineWidth = 0.8;
      ctx.strokeRect(-9, -9, 18, 18);
      ctx.restore();

      ventureAnimFrame = requestAnimationFrame(drawUmrah);
    }
    drawUmrah();
  } else if (key === "auto") {
    // Sleek Automotive Wind-Tunnel & Night Headlight Ribbons
    const streams = Array.from({ length: 14 }, (_, i) => ({
      y: H * (0.2 + (i / 14) * 0.65),
      amp: 10 + (i % 4) * 7,
      speed: 1.8 + (i % 5) * 0.55,
      offset: Math.random() * W,
      len: 90 + Math.random() * 140,
      amber: i % 4 === 0,
    }));

    function drawAuto() {
      ctx.clearRect(0, 0, W, H);
      t += 0.025;

      // Subtle aerodynamic airflow curves
      streams.forEach((s) => {
        s.offset -= s.speed * 2.2;
        if (s.offset < -s.len) s.offset = W + 40;

        const grad = ctx.createLinearGradient(s.offset, s.y, s.offset + s.len, s.y);
        const col = s.amber ? "245, 158, 11" : "45, 212, 191";
        grad.addColorStop(0, `rgba(${col}, 0)`);
        grad.addColorStop(0.5, `rgba(${col}, 0.55)`);
        grad.addColorStop(1, `rgba(${col}, 0)`);

        ctx.beginPath();
        for (let x = 0; x <= s.len; x += 8) {
          const px = s.offset + x;
          const norm = (px - W * 0.5) / (W * 0.35);
          const lift = Math.exp(-norm * norm * 2.2) * -s.amp;
          const py = s.y + lift + Math.sin(t + px * 0.015) * 1.5;
          if (x === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = s.amber ? 1.8 : 1.3;
        ctx.stroke();
      });

      // Subtle precision RPM arc at right
      const rx = W - 66;
      const ry = H * 0.44;
      const sweep = Math.PI * (0.75 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.1)));
      ctx.beginPath();
      ctx.arc(rx, ry, 26, Math.PI * 0.75, Math.PI * 2.25);
      ctx.strokeStyle = "rgba(255,255,255,0.1)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(rx, ry, 26, Math.PI * 0.75, sweep);
      ctx.strokeStyle = "#2dd4bf";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ventureAnimFrame = requestAnimationFrame(drawAuto);
    }
    drawAuto();
  } else if (key === "kost") {
    // Architectural Living Grid: blueprint lines + warm glowing room nodes
    const rooms = [
      { x: W * 0.24, y: H * 0.38, w: 68, h: 42, phase: 0 },
      { x: W * 0.39, y: H * 0.38, w: 68, h: 42, phase: 1.4 },
      { x: W * 0.54, y: H * 0.38, w: 68, h: 42, phase: 2.8 },
      { x: W * 0.69, y: H * 0.38, w: 68, h: 42, phase: 4.1 },
      { x: W * 0.24, y: H * 0.62, w: 68, h: 42, phase: 2.1 },
      { x: W * 0.39, y: H * 0.62, w: 68, h: 42, phase: 0.7 },
      { x: W * 0.54, y: H * 0.62, w: 68, h: 42, phase: 3.5 },
      { x: W * 0.69, y: H * 0.62, w: 68, h: 42, phase: 5.0 },
    ];

    function drawKost() {
      ctx.clearRect(0, 0, W, H);
      t += 0.02;

      // Architectural corridor center line
      ctx.beginPath();
      ctx.moveTo(W * 0.16, H * 0.5);
      ctx.lineTo(W * 0.84, H * 0.5);
      ctx.strokeStyle = "rgba(45, 212, 191, 0.22)";
      ctx.setLineDash([4, 6]);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      rooms.forEach((rm) => {
        const warmth = 0.18 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.2 + rm.phase));
        const rx = rm.x - rm.w / 2;
        const ry = rm.y - rm.h / 2;

        // Soft warm ambient glow per occupied room
        const g = ctx.createRadialGradient(rm.x, rm.y, 4, rm.x, rm.y, 44);
        g.addColorStop(0, `rgba(245, 158, 11, ${warmth * 0.38})`);
        g.addColorStop(1, "rgba(245, 158, 11, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(rx - 14, ry - 14, rm.w + 28, rm.h + 28);

        // Minimal blueprint room outline
        ctx.strokeStyle = `rgba(245, 158, 11, ${0.22 + warmth * 0.5})`;
        ctx.lineWidth = 1.2;
        ctx.strokeRect(rx, ry, rm.w, rm.h);

        // Warm indicator dot inside room
        ctx.beginPath();
        ctx.arc(rm.x, rm.y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(251, 191, 36, ${0.4 + warmth * 0.6})`;
        ctx.fill();
      });

      ventureAnimFrame = requestAnimationFrame(drawKost);
    }
    drawKost();
  } else if (key === "meat") {
    // Fresh Supply Distribution Network: central hub sending glowing order pulses to buyers
    const hub = { x: W * 0.5, y: H * 0.52 };
    const buyers = [
      { x: W * 0.18, y: H * 0.34 },
      { x: W * 0.22, y: H * 0.72 },
      { x: W * 0.82, y: H * 0.34 },
      { x: W * 0.78, y: H * 0.72 },
      { x: W * 0.36, y: H * 0.28 },
      { x: W * 0.66, y: H * 0.28 },
    ];
    const pulses = buyers.map((b, i) => ({
      target: b,
      progress: i / buyers.length,
      speed: 0.0065 + (i % 3) * 0.0015,
    }));

    function drawMeat() {
      ctx.clearRect(0, 0, W, H);
      t += 0.025;

      // Curved supply routes & moving order pulses
      pulses.forEach((p) => {
        p.progress = (p.progress + p.speed) % 1;
        const midX = (hub.x + p.target.x) / 2;
        const midY = (hub.y + p.target.y) / 2 - 22;

        ctx.beginPath();
        ctx.moveTo(hub.x, hub.y);
        ctx.quadraticCurveTo(midX, midY, p.target.x, p.target.y);
        ctx.strokeStyle = "rgba(245, 158, 11, 0.2)";
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Point along quadratic bezier
        const u = p.progress;
        const px = (1 - u) * (1 - u) * hub.x + 2 * (1 - u) * u * midX + u * u * p.target.x;
        const py = (1 - u) * (1 - u) * hub.y + 2 * (1 - u) * u * midY + u * u * p.target.y;

        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#2dd4bf";
        ctx.fill();

        // Buyer node
        ctx.beginPath();
        ctx.arc(p.target.x, p.target.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(251, 191, 36, 0.75)";
        ctx.fill();
      });

      // Central RUMINI Supply Hub with pulsing ring
      const ringR = 14 + (t * 14) % 24;
      const ringAlpha = Math.max(0, 0.55 - (ringR - 14) / 42);
      ctx.beginPath();
      ctx.arc(hub.x, hub.y, ringR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(245, 158, 11, ${ringAlpha})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(hub.x, hub.y, 8, 0, Math.PI * 2);
      ctx.fillStyle = "#f59e0b";
      ctx.fill();

      ventureAnimFrame = requestAnimationFrame(drawMeat);
    }
    drawMeat();
  }
}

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
  requestAnimationFrame(() => startVentureAnimation(key));
}

function closeVentureModal() {
  stopVentureAnimation();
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
