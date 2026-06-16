/* =========================
   Language Module
   موديول إدارة اللغة والترجمة
   ========================= */

// =========================
// State
// الحالة الداخلية
// =========================
let currentLang = 'en';      


// =========================
// Getters & Setters
// دوال لجلب وتعيين اللغة
// =========================
export function getCurrentLang() {
  return currentLang;
}

export function setCurrentLang(lang) {
  if (lang !== 'en' && lang !== 'ar') return;
  currentLang = lang;
  document.body.dataset.lang = currentLang;
  document.documentElement.lang = currentLang;
}

// =========================
// Update Functions
// دوال التحديث حسب اللغة
// =========================
export function updateAllTexts() {
  document.querySelectorAll('[data-en][data-ar]').forEach(el => {
    el.textContent = currentLang === 'en' ? el.dataset.en : el.dataset.ar;
  });
}

export function updatePlaceholders() {
  document.querySelectorAll('[data-en-placeholder][data-ar-placeholder]').forEach(input => {
    input.placeholder = currentLang === 'en' ? input.dataset.enPlaceholder : input.dataset.arPlaceholder;
  });
}

// =========================
// Setup Language Toggle Button
// إعداد زر تبديل اللغة
// =========================
export function setupLanguageToggle(toggleButton, onLanguageChangeCallback) {
  if (!toggleButton) return;
  
  toggleButton.addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    setCurrentLang(newLang);
    updateAllTexts();
    updatePlaceholders();
    
    if (onLanguageChangeCallback && typeof onLanguageChangeCallback === 'function') {
      onLanguageChangeCallback();
    }
  });
}