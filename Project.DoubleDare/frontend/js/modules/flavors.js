// =========================
// Flavors Module
// إدارة النكهات (شبكة + تفاصيل + أحجام) 
// =========================

// Import current language function from language module
import { getCurrentLang } from './language.js';

// Internal variables / المتغيرات الداخلية
let currentFlavor = null;      // Current flavor / النكهة الحالية
let currentSize = '330';        // Current size in ml / الحجم الحالي بالملليلتر

// =========================
// Get current flavor function / دالة جلب النكهة الحالية
// =========================
export function getCurrentFlavor() {
  return currentFlavor;
}

// =========================
// Generate flavor cards function (Grid View) / دالة توليد كروت النكهات
// =========================
export function generateFlavorCards(flavorsData, container, onFlavorClick) {
  container.innerHTML = '';
  flavorsData.forEach(flavor => {
    const card = document.createElement('div');
    card.className = 'flavor-card';
    card.dataset.flavorId = flavor.id;
    card.innerHTML = `
      <img src="${flavor.image}" alt="${flavor.name}">
      <h3 data-en="${flavor.name}" data-ar="${flavor.nameAr}">${flavor.name}</h3>
      <span class="flavor-calories">${flavor.nutrition?.cal || 0} kcal</span>
    `;
    card.addEventListener('click', () => onFlavorClick(flavor));
    container.appendChild(card);
  });
}

// =========================
// Show product detail view function / دالة إظهار صفحة تفاصيل المنتج
// =========================
export function showDetailView(flavor, container, gridContainer, onOrderClick) {
  currentFlavor = flavor;
  currentSize = '330';
  gridContainer.classList.add('view-hidden');
  container.classList.remove('view-hidden');
  container.classList.add('view-visible');
  updateDetailUI(container, flavor, onOrderClick);
  // ربط أحداث أزرار الحجم بعد تحديث الواجهة
  bindSizeButtons(container);
}

// =========================
// Hide detail view and back to grid function / دالة إخفاء التفاصيل والعودة للشبكة
// =========================
export function hideDetailView(detailContainer, gridContainer) {
  detailContainer.classList.add('view-hidden');
  detailContainer.classList.remove('view-visible');
  gridContainer.classList.remove('view-hidden');
}

// =========================
// Update active size button styling / تحديث شكل زر الحجم النشط
// =========================
function updateActiveSizeButton(container) {
  const sizeItems = container.querySelectorAll('.detail-sz');
  sizeItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('data-size') === currentSize) {
      item.classList.add('active');
    }
  });
}

// =========================
// Handle size button click
// =========================
function sizeClickHandler(e) {
  const btn = e.currentTarget;
  const size = btn.getAttribute('data-size');
  if (size && currentFlavor) {
    changeSize(document.getElementById('detailView'), currentFlavor, size);
  }
}

// =========================
// Bind click events to size buttons
// =========================
export function bindSizeButtons(container) {
  const buttons = container.querySelectorAll('.detail-sz');
  buttons.forEach(btn => {
    btn.removeEventListener('click', sizeClickHandler);
    btn.addEventListener('click', sizeClickHandler);
  });
}

// =========================
// Update detail UI function / دالة تحديث واجهة التفاصيل
// =========================
function updateDetailUI(container, flavor, onOrderClick) {
  const lang = getCurrentLang();
  const titleEl = container.querySelector('#detailTitle');
  const ingredientsEl = container.querySelector('#detailIngredients');
  if (titleEl) titleEl.textContent = lang === 'en' ? flavor.name : flavor.nameAr;
  if (ingredientsEl) ingredientsEl.textContent = lang === 'en' ? flavor.desc : flavor.descAr;
  updateNutrition(container, flavor);
  updateProductImage(container, flavor);
  updateSizeBadge(container);
  updateActiveSizeButton(container);
  const orderBtn = container.querySelector('#detailOrderBtn');
  if (orderBtn && onOrderClick) {
    orderBtn.onclick = () => onOrderClick(flavor, currentSize);
  }
}

// =========================
// Update nutrition based on size function (ONLY 200, 330, 500 ml)
// دالة تحديث القيم الغذائية حسب الحجم (فقط للأحجام 200 و 330 و 500 مل)
// =========================
function updateNutrition(container, flavor) {
  // تحديد المضاعف بناءً على الحجم بالنسبة للـ 330ml كأساس
  let multiplier = 1;
  if (currentSize === '200') multiplier = 0.6;     // 200ml = 60% من 330ml
  else if (currentSize === '500') multiplier = 1.5; // 500ml = 150% من 330ml
  else multiplier = 1; // 330ml هو الأساس
  
  const nutrition = flavor.nutrition || { cal: 150, sugar: 38, sodium: 35, carb: 11 };
  
  const calVal = container.querySelector('#nutrCal');
  const fatVal = container.querySelector('#nutrFat');
  const sodiumVal = container.querySelector('#nutrSodium');
  const carbVal = container.querySelector('#nutrCarb');
  const sugarVal = container.querySelector('#nutrSugar');
  
  const calPercent = container.querySelector('#nutrCalPercent');
  const fatPercent = container.querySelector('#nutrFatPercent');
  const sodiumPercent = container.querySelector('#nutrSodiumPercent');
  const carbPercent = container.querySelector('#nutrCarbPercent');
  const sugarPercent = container.querySelector('#nutrSugarPercent');
  
  if (calVal) calVal.textContent = Math.round(nutrition.cal * multiplier);
  if (fatVal) fatVal.textContent = '0g';
  if (sodiumVal) sodiumVal.textContent = Math.round(nutrition.sodium * multiplier);
  if (carbVal) carbVal.textContent = Math.round(nutrition.carb * multiplier);
  if (sugarVal) sugarVal.textContent = Math.round(nutrition.sugar * multiplier);
  
  if (calPercent) calPercent.textContent = Math.round((nutrition.cal * multiplier) / 20);
  if (fatPercent) fatPercent.textContent = '0';
  if (sodiumPercent) sodiumPercent.textContent = Math.round((nutrition.sodium * multiplier) / 20);
  if (carbPercent) carbPercent.textContent = Math.round((nutrition.carb * multiplier) / 5);
  if (sugarPercent) sugarPercent.textContent = '0';
}

// =========================
// Update product image based on size function (ONLY 200, 330, 500 ml)
// دالة تحديث صورة المنتج حسب الحجم (فقط للأحجام 200 و 330 و 500 مل)
// =========================
function updateProductImage(container, flavor) {
  const imgEl = container.querySelector('#detailProductImage');
  if (!imgEl) return;
  
  let imagePath = flavor.image;
  
  if (currentSize === '200') {
    imagePath = `./assets/images/bottle-${flavor.id}-200ml.png`;
  } else if (currentSize === '330') {
    imagePath = `./assets/images/can-${flavor.id}.png`;
  } else if (currentSize === '500') {
    imagePath = `./assets/images/bottle-${flavor.id}-500ml.png`;
  }
  
  // Create a temporary image to check if the file exists
  const tempImg = new Image();
  tempImg.onload = () => {
    // Image exists, use it
    imgEl.src = imagePath;
  };
  tempImg.onerror = () => {
    // Image doesn't exist, use placeholder
    const lang = getCurrentLang();
    const flavorName = lang === 'en' ? flavor.name : flavor.nameAr;
    imgEl.src = `https://placehold.co/400x600/1a1a1a/white?text=${encodeURIComponent(flavorName)}`;
  };
  tempImg.src = imagePath;
  
  imgEl.alt = flavor.name;
}

// =========================
// Update size badge function
// =========================
function updateSizeBadge(container) {
  const sbValue = container.querySelector('#sbValue');
  if (sbValue) sbValue.textContent = `${currentSize} ml`;
}

// =========================
// Change product size function
// =========================
export function changeSize(container, flavor, size) {
  currentSize = size;
  updateNutrition(container, flavor);
  updateProductImage(container, flavor);
  updateSizeBadge(container);
  updateActiveSizeButton(container);
}

// =========================
// Apply flavor theme colors function
// =========================
export function applyFlavorTheme(flavor) {
  document.documentElement.style.setProperty('--accent-color', flavor.color);
  document.documentElement.style.setProperty('--flavor-default', flavor.color);
  if (flavor.glow) document.documentElement.style.setProperty('--flavor-glow', flavor.glow);
  if (flavor.rgb) document.documentElement.style.setProperty('--flavor-glow-rgb', flavor.rgb);
}

// =========================
// Switch flavor function (legacy support for hero)
// =========================
export function switchFlavor(flavor, heroCan, heroTitle, heroSubtitle, animateCallback) {
  currentFlavor = flavor;
  applyFlavorTheme(flavor);
  if (animateCallback) {
    animateCallback(flavor, heroCan, heroTitle, heroSubtitle);
  } else {
    if (heroCan) heroCan.src = flavor.image;
    if (heroTitle && heroSubtitle) {
      const lang = getCurrentLang();
      heroTitle.textContent = lang === 'en' ? flavor.name : flavor.nameAr;
      heroSubtitle.textContent = lang === 'en' ? flavor.desc : flavor.descAr;
    }
  }
}

// =========================
// Update hero text function (legacy)
// =========================
export function updateHeroText(heroTitle, heroSubtitle, flavor) {
  const lang = getCurrentLang();
  if (heroTitle) heroTitle.textContent = lang === 'en' ? flavor.name : flavor.nameAr;
  if (heroSubtitle) heroSubtitle.textContent = lang === 'en' ? flavor.desc : flavor.descAr;
}

// =========================
// Highlight active card function (legacy)
// =========================
export function highlightActiveCard(flavorId) {
  document.querySelectorAll('.flavor-card').forEach(c => c.classList.remove('active'));
  const active = document.querySelector(`.flavor-card[data-flavor-id="${flavorId}"]`);
  if (active) active.classList.add('active');
}