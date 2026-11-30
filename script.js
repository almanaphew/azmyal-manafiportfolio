// ==========================================
// 1. NAVIGASI (SMOOTH SCROLL & ACTIVE STATE)
// ==========================================
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  let currentSection = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - sectionHeight / 3) {
      currentSection = section.getAttribute('id');
    }
  });

  navItems.forEach((item) => {
    item.classList.remove('active');
    if (item.getAttribute('href') === `#${currentSection}`) {
      item.classList.add('active');
    } else if (!currentSection && item.getAttribute('href') === '#') {
      item.classList.add('active');
    }
  });
});

function handleContactSubmit(event) {
  event.preventDefault(); // Mencegah reload halaman

  const name = document.getElementById('sender-name').value;
  const email = document.getElementById('sender-email').value;

  const alertTitle = document.getElementById('alert-title');
  const alertMessage = document.getElementById('alert-message');

  alertTitle.innerText = `message sended!`;
  alertMessage.innerText = `thank you. your message will be responded as soon as possible.`;

  const messageModal = document.getElementById('message-modal');
  messageModal.classList.remove('hidden');

  document.getElementById('contact-form').reset();
}

function closeAlert() {
  const messageModal = document.getElementById('message-modal');
  messageModal.classList.add('hidden');
}

// Tutup Modal jika klik di luar kotak modal
window.addEventListener('click', (e) => {
  const messageModal = document.getElementById('message-modal');
  if (e.target === messageModal) {
    closeAlert();
  }
});