// =========================
// Core Application Entry Point
// نقطة الدخول الرئيسية للتطبيق
// =========================

import { flavorsData } from '../data/flavors.js';
import { setupLanguageToggle, setCurrentLang, updateAllTexts, updatePlaceholders } from '../modules/language.js';
import { setupOrderForm } from '../modules/order.js';
import { 
  generateFlavorCards, 
  showDetailView, 
  hideDetailView, 
  changeSize, 
  switchFlavor, 
  updateHeroText, 
  getCurrentFlavor,
  applyFlavorTheme
} from '../modules/flavors.js';
import { initScrollAnimations, initSmoothScroll } from '../modules/animations.js';
import { initHamburgerMenu, initNavbarScroll } from '../modules/navbar.js';

// =========================
// DOM Elements
// عناصر الصفحة
// =========================
const flavorGrid = document.getElementById('flavorsGrid');
const detailView = document.getElementById('detailView');
const heroCan = document.getElementById('heroCan');
const heroTitle = document.querySelector('.hero-title');
const heroSubtitle = document.querySelector('.hero-subtitle');
const orderForm = document.getElementById('orderForm');
const langToggle = document.getElementById('langToggle');
const body = document.body;

// =========================
// Helper Functions
// دوال مساعدة
// =========================

// Update hero texts based on current language and flavor
// تحديث نصوص الهيرو حسب اللغة والنكهة الحالية
function refreshHeroText() {
  const current = getCurrentFlavor();
  if (current) {
    updateHeroText(heroTitle, heroSubtitle, current);
  }
}

// GSAP animation for flavor switching
// أنيميشن تغيير النكهة باستخدام GSAP
function animateFlavorChange(flavor, canEl, titleEl, subtitleEl) {
  const tl = gsap.timeline();
  
  tl.to([canEl, titleEl, subtitleEl], {
    opacity: 0,
    y: 20,
    scale: 0.95,
    duration: 0.3,
    stagger: 0.05
  })
  .call(() => {
    canEl.src = flavor.image;
    canEl.alt = flavor.name;
    updateHeroText(titleEl, subtitleEl, flavor);
  })
  .fromTo([canEl, titleEl, subtitleEl], {
    opacity: 0,
    y: -20,
    scale: 0.95
  }, {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 0.4,
    stagger: 0.05,
    ease: 'power2.out'
  });
}

// When flavor card is clicked
// عند الضغط على كارت نكهة
function onFlavorClick(flavor) {
  // Show detail view with the selected flavor
  showDetailView(flavor, detailView, flavorGrid, onOrderFromDetail);
}

// When order button is clicked from detail view
// عند الضغط على زر الطلب من صفحة التفاصيل
function onOrderFromDetail(flavor, size) {
  // Get current language
  const lang = getCurrentLang();
  
  // Prepare size text
  let sizeText = '';
  if (size === '200') sizeText = lang === 'en' ? '200 ml Bottle' : 'زجاجة 200 مل';
  else if (size === '330') sizeText = lang === 'en' ? '330 ml Can' : 'كانز 330 مل';
  else if (size === '500') sizeText = lang === 'en' ? '500 ml Bottle' : 'زجاجة 500 مل';
  else if (size === '1000') sizeText = lang === 'en' ? '1 Liter Bottle' : 'زجاجة 1 لتر';
  else if (size === '1500') sizeText = lang === 'en' ? '1.5 Liter Bottle' : 'زجاجة 1.5 لتر';
  else if (size === '2000') sizeText = lang === 'en' ? '2 Liter Bottle' : 'زجاجة 2 لتر';
  else sizeText = lang === 'en' ? `${size} ml` : `${size} مل`;
  
  // Prepare message
  const message = lang === 'en'
    ? `🛒 ORDER #${Date.now()}\n━━━━━━━━━━━━━━━━━━\n🥤 Flavor: ${flavor.name}\n📏 Size: ${sizeText}\n━━━━━━━━━━━━━━━━━━\n🥤 DoubleDare`
    : `🛒 طلب رقم #${Date.now()}\n━━━━━━━━━━━━━━━━━━\n🥤 النكهة: ${flavor.nameAr}\n📏 الحجم: ${sizeText}\n━━━━━━━━━━━━━━━━━━\n🥤 DoubleDare`;
  
  // Open WhatsApp
  const whatsappNumber = '+201100081574';
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
}

// Global handler for size change (called from HTML buttons)
window.changeSizeHandler = (size) => {
  const current = getCurrentFlavor();
  if (current) {
    changeSize(detailView, current, size);
  }
};

// Setup back button
function setupBackButton() {
  const backBtn = document.getElementById('backToGridBtn');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      hideDetailView(detailView, flavorGrid);
    });
  }
}

// =========================
// Initialize App
// تهيئة التطبيق
// =========================
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Generate flavor cards
  generateFlavorCards(flavorsData, flavorGrid, onFlavorClick);
  
  // 2. Setup back button for detail view
  setupBackButton();
  
  // 3. Setup language toggle
  setupLanguageToggle(langToggle, refreshHeroText);
  
  // 4. Setup order form
  setupOrderForm(orderForm);
  
  // 5. Setup animations
  initScrollAnimations(gsap, ScrollTrigger);
  initSmoothScroll(100);
  
  // 6. Setup hamburger menu and navbar scroll
  initHamburgerMenu();
  initNavbarScroll();
  
  // 7. Set default language
  setCurrentLang('en');
  updateAllTexts();
  updatePlaceholders();
  refreshHeroText();
  
  // 8. Select first flavor as default
  if (flavorsData && flavorsData[0]) {
    // Apply theme for first flavor
    applyFlavorTheme(flavorsData[0]);
    
    // Update hero with first flavor
    if (heroCan && heroTitle && heroSubtitle) {
      const firstFlavor = flavorsData[0];
      heroCan.src = firstFlavor.image;
      heroCan.alt = firstFlavor.name;
      updateHeroText(heroTitle, heroSubtitle, firstFlavor);
    }
  }
});