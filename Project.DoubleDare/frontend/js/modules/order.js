// =========================
// Order Module
// موديول الطلبات عبر واتساب
// =========================

import { getCurrentLang } from './language.js';
import { showToast } from '../utils/helpers.js';

export function setupOrderForm(orderFormElement) {
  
  if (!orderFormElement) {
    console.error('Order form not found!');
    return;
  }

  orderFormElement.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(orderFormElement);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const address = formData.get('address');
    const lang = getCurrentLang();

    // SECTION 1: Name Validation
    if (!name || !name.trim()) {
      showToast(
        lang === 'en' ? 'Please enter your name' : 'من فضلك أدخل اسمك',
        'error'
      );
      return;
    }

    // SECTION 2: Phone Validation - Empty Check
    if (!phone || !phone.trim()) {
      showToast(
        lang === 'en' ? 'Please enter your phone number' : 'من فضلك أدخل رقم الهاتف',
        'error'
      );
      return;
    }

    // SECTION 3: Phone Validation - Numbers Only
    const phoneRegex = /^\+?[0-9]+$/;
    if (!phoneRegex.test(phone)) {
      showToast(
        lang === 'en' ? 'Invalid phone number - use numbers only' : 'رقم الهاتف غير صالح - استخدم أرقام فقط',
        'error'
      );
      return;
    }

    // SECTION 4: Phone Validation - Length Check
    const cleanPhone = phone.replace(/^\+/, '');
    if (cleanPhone.length < 11) {
      showToast(
        lang === 'en' ? 'Phone number must be at least 11 digits' : 'رقم الهاتف يجب أن يكون 11 رقم على الأقل',
        'error'
      );
      return;
    }

    if (cleanPhone.length > 15) {
      showToast(
        lang === 'en' ? 'Phone number is too long' : 'رقم الهاتف طويل جداً',
        'error'
      );
      return;
    }

    // SECTION 5: Address Validation
    if (!address || !address.trim()) {
      showToast(
        lang === 'en' ? 'Please enter your address' : 'من فضلك أدخل عنوانك',
        'error'
      );
      return;
    }

    // SECTION 6: Success Message
    showToast(
      lang === 'en' ? 'Order ready! Redirecting to WhatsApp...' : 'الطلب جاهز! جاري التحويل إلى واتساب...',
      'success',
      lang === 'en' ? '🎉 Success' : '🎉 نجاح'
    );

    // SECTION 7: Build WhatsApp Message
    const message = lang === 'en'
      ? `🛒 ORDER #${Date.now()}\n━━━━━━━━━━━━━━━━━━\n👤 Name: ${name}\n📞 Phone: ${phone}\n📍 Address: ${address}\n━━━━━━━━━━━━━━━━━━\n🥤 DoubleDare`
      : `🛒 طلب رقم #${Date.now()}\n━━━━━━━━━━━━━━━━━━\n👤 الاسم: ${name}\n📞 الهاتف: ${phone}\n📍 العنوان: ${address}\n━━━━━━━━━━━━━━━━━━\n🥤 DoubleDare`;

    // SECTION 8: Redirect to WhatsApp
    setTimeout(() => {
      window.open(`https://wa.me/+201100081574?text=${encodeURIComponent(message)}`, '_blank');
    }, 800);
  });
}