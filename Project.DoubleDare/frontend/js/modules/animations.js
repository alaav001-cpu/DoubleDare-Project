// =========================
// Animations Module
// أنيميشن التمرير والسكرول 
// =========================

export function initScrollAnimations(gsap, ScrollTrigger) {
  // سجل الـ plugin
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('section').forEach(section => {
    gsap.from(section, {  
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',         
        end: 'bottom 70%',         
        toggleActions: 'play none none none'  
      },
      y: 40,                       
      opacity: 0,                  
      duration: 0.6,              
      ease: 'power2.out'          
    });
  });
}

export function initSmoothScroll(offset = 100) {
  const links = document.querySelectorAll('.nav-links a, .cta-btn, .footer-links a');
  
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const hash = link.getAttribute('href');
      
      if (hash && hash.startsWith('#')) {
        e.preventDefault();
        
        const target = document.querySelector(hash);
        if (target) {
          window.scrollTo({
            top: target.offsetTop - offset,
            behavior: 'smooth'
          });
          
          const hamburgerBtn = document.getElementById('hamburgerBtn');
          const navLinks = document.querySelector('.nav-links');
          const body = document.body;
          
          if (hamburgerBtn && hamburgerBtn.classList.contains('active')) {
            hamburgerBtn.classList.remove('active');
            navLinks?.classList.remove('active');
            body.classList.remove('menu-open');
          }
        }
      }
    });
  });
}