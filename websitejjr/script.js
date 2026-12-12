// Element DOM
const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnPopups = document.querySelectorAll('.btnLog-popup, .btnLog-trigger');
const iconClose = document.querySelector('.icon-close');
const heroPortal = document.getElementById('heroPortal');

// Buka Register Box
if (registerLink) {
  registerLink.addEventListener('click', (e) => {
    e.preventDefault();
    wrapper.classList.add('active');
  });
}

// Buka Login Box
if (loginLink) {
  loginLink.addEventListener('click', (e) => {
    e.preventDefault();
    wrapper.classList.remove('active');
  });
}

// Buka Modal Popup
btnPopups.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    wrapper.classList.add('active-popup');
    if (heroPortal) heroPortal.classList.add('hide-hero');
  });
});

// Tutup Modal Popup
if (iconClose) {
  iconClose.addEventListener('click', () => {
    wrapper.classList.remove('active-popup');
    if (heroPortal) heroPortal.classList.remove('hide-hero');
  });
}

// Tutup modal jika menekan tombol ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && wrapper.classList.contains('active-popup')) {
    wrapper.classList.remove('active-popup');
    if (heroPortal) heroPortal.classList.remove('hide-hero');
  }
});