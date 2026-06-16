// =========================
// Toast Notification
// رسالة منبثقة أنيقة
// =========================

function showToast(message, type = 'success', title = '') {
  const titles = {
    success: '✅ نجاح',
    error: '❌ خطأ',
    warning: '⚠️ تنبيه'
  };
  
  const finalTitle = title || titles[type] || 'ملاحظة';
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '✗' : '!'}</div>
    <div class="toast-content">
      <div class="toast-title">${finalTitle}</div>
      <div class="toast-message">${message}</div>
    </div>
    <button class="toast-close">✕</button>
  `;
  
  document.body.appendChild(toast);
  
  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 300);
  });
  
  setTimeout(() => {
    if (toast) {
      toast.classList.add('hide');
      setTimeout(() => toast.remove(), 300);
    }
  }, 4000);
}

export { showToast };
