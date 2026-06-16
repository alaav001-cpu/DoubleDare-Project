/* =========================
   Navbar Module
   موديول شريط التنقل والهامبرغر
   ========================= */

// =========================
// Hamburger Menu for Mobile
// قائمة الهامبرغر للموبايل
// =========================
export function initHamburgerMenu() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = document.querySelector('.nav-links');
  const body = document.body;
  
  // لو الزر مش موجود في الصفحة، نخرج من الدالة
  if (!hamburgerBtn || !navLinks) return;

  // الضغط على زر الهامبرغر
  hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('active');
    navLinks.classList.toggle('active');
    body.classList.toggle('menu-open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburgerBtn.classList.remove('active');
      navLinks.classList.remove('active');
      body.classList.remove('menu-open');
    });
  });
}

// =========================
// Navbar Scroll Effect
// تأثير النافبار عند التمرير
// =========================
export function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}