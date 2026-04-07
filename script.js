// Data Skills (JavaScript array)
const skillsData = [
  { name: "HTML5", icon: "fab fa-html5" },
  { name: "CSS3", icon: "fab fa-css3-alt" },
  { name: "JavaScript", icon: "fab fa-js" },
  { name: "Tailwind CSS", icon: "fab fa-css3" },
  { name: "React", icon: "fab fa-react" },
  { name: "Git & Github", icon: "fab fa-github" },
  { name: "Figma", icon: "fab fa-figma" },
  { name: "Responsive Design", icon: "fas fa-mobile-alt" }
];

// Data Projects (Portofolio)
const projectsData = [
  {
    title: "TaskFlow App",
    desc: "Aplikasi manajemen tugas interaktif dengan localStorage. CRUD murni vanilla JS untuk testing fitur.",
    tech: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    icon: "fas fa-tasks",
    demo: "#"
  },
  {
    title: "Weather Dashboard",
    desc: "Dashboard cuaca realtime menggunakan fetch API (simulasi). Menampilkan data dinamis & responsif.",
    tech: ["JavaScript", "API Fetch", "CSS Grid"],
    icon: "fas fa-cloud-sun",
    demo: "#"
  },
  {
    title: "Portfolio Explorer",
    desc: "UI portofolio modern dengan dark/light mode (demo toggle). Animasi halus dan aksesibilitas baik.",
    tech: ["HTML", "CSS", "JavaScript DOM"],
    icon: "fas fa-palette",
    demo: "#"
  }
];

// Render Skills
function renderSkills() {
  const skillsContainer = document.getElementById('skillsContainer');
  if (!skillsContainer) return;
  skillsContainer.innerHTML = '';
  skillsData.forEach(skill => {
    const skillDiv = document.createElement('div');
    skillDiv.className = 'skill-card';
    skillDiv.innerHTML = `<i class="${skill.icon}"></i> ${skill.name}`;
    skillsContainer.appendChild(skillDiv);
  });
}

// Render Projects
function renderProjects() {
  const projectsGrid = document.getElementById('projectsGrid');
  if (!projectsGrid) return;
  projectsGrid.innerHTML = '';
  projectsData.forEach(project => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
      <div class="project-img">
        <i class="${project.icon}" style="font-size: 3rem; opacity: 0.9;"></i>
      </div>
      <div class="project-info">
        <h3>${project.title}</h3>
        <p>${project.desc}</p>
        <div class="project-tech">
          ${project.tech.map(t => `<span class="tech-badge">${t}</span>`).join('')}
        </div>
        <a href="${project.demo}" class="project-link" target="_blank">Demo proyek <i class="fas fa-external-link-alt"></i></a>
      </div>
    `;
    projectsGrid.appendChild(card);
  });
}

// Fungsi untuk menampilkan notifikasi popup sederhana (testing)
function showTemporaryMessage(elementId, message, isError = false) {
  const feedbackDiv = document.getElementById(elementId);
  if (feedbackDiv) {
    feedbackDiv.innerHTML = message;
    feedbackDiv.style.color = isError ? '#dc2626' : '#10b981';
    feedbackDiv.style.fontWeight = '500';
    setTimeout(() => {
      if (feedbackDiv) feedbackDiv.innerHTML = '';
    }, 3000);
  }
}

// Inisialisasi event contact form + validasi testing
function initContactForm() {
  const form = document.getElementById('testForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (!name || !email || !message) {
      showTemporaryMessage('formFeedback', '⚠️ Semua field harus diisi!', true);
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      showTemporaryMessage('formFeedback', '✉️ Masukkan email yang valid (contoh: nama@domain.com)', true);
      return;
    }
    // Simulasi pengiriman sukses (testing)
    showTemporaryMessage('formFeedback', '✅ Pesan terkirim! (Mode testing, tidak disimpan server)', false);
    form.reset();
    console.log(`[TEST MODE] Pesan dari ${name} (${email}): ${message}`);
  });
}

// Navigasi Mobile Toggle + smooth scroll
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  }
  // Menutup menu saat link diklik (smooth scroll + tutup)
  const allLinks = document.querySelectorAll('.nav-links a');
  allLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const icon = menuToggle?.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
}

// Dynamic Interactive: Tambah efek hover atau testing tooltip alert (opsional)
function extraTestingFeatures() {
  console.log('✨ Portofolio Testing Mode Aktif | Total Skills:', skillsData.length, '| Total Proyek:', projectsData.length);
  
  // Menambahkan interaksi pada card project untuk testing
  const projectCards = document.querySelectorAll('.project-card');
  if (projectCards.length) {
    projectCards.forEach((card, idx) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.project-link')) return;
        console.log(`[TEST EVENT] Card proyek "${projectsData[idx]?.title}" diklik (simulasi detail)`);
        const toastMsg = document.createElement('div');
        toastMsg.innerText = `🔍 Testing: ${projectsData[idx]?.title} (demo interaksi)`;
        toastMsg.style.position = 'fixed';
        toastMsg.style.bottom = '20px';
        toastMsg.style.left = '20px';
        toastMsg.style.backgroundColor = '#0f172a';
        toastMsg.style.color = '#f1f5f9';
        toastMsg.style.padding = '8px 18px';
        toastMsg.style.borderRadius = '40px';
        toastMsg.style.fontSize = '0.8rem';
        toastMsg.style.zIndex = '999';
        toastMsg.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
        toastMsg.style.fontWeight = '500';
        document.body.appendChild(toastMsg);
        setTimeout(() => toastMsg.remove(), 1800);
      });
    });
  }

  // Tombol logo menampilkan info testing
  const logo = document.querySelector('.logo');
  if (logo) {
    logo.addEventListener('click', () => {
      alert('🧪 Mode Testing Aktif! Website portofolio ini hanya untuk demonstrasi HTML/CSS/JS murni.\nFitur formulir bersifat simulasi.');
    });
  }
}

// Fungsi untuk load semua konten
function init() {
  renderSkills();
  renderProjects();
  initContactForm();
  initMobileMenu();
  extraTestingFeatures();
  // Handling untuk anchor link saat load langsung hash
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 100);
  }
}

// Jalankan saat DOM siap
document.addEventListener('DOMContentLoaded', init);