/* ============================================
   SMP Negeri 3 Abiansemal - Global Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  
  // Initialize Lucide Icons
  lucide.createIcons();
  
  // Initialize AOS (Animate On Scroll)
  AOS.init({
    duration: 800,
    once: true,
    offset: 100,
    easing: 'ease-out-cubic',
    disable: function() {
      return window.innerWidth < 320; // Disable on very small screens
    }
  });
  
  // ==========================================
  // Navbar Toggle (Mobile)
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function() {
      mobileMenu.classList.toggle('hidden');
      const icon = menuToggle.querySelector('i, svg');
      if (icon) {
        const isOpen = !mobileMenu.classList.contains('hidden');
        icon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
        lucide.createIcons();
      }
    });
    
    // Close mobile menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const icon = menuToggle.querySelector('i, svg');
        if (icon) {
          icon.setAttribute('data-lucide', 'menu');
          lucide.createIcons();
        }
      });
    });
  }
  
  // ==========================================
  // Navbar Scroll Effect
  // ==========================================
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;
  
  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  });
  
  // ==========================================
  // Counter Animation
  // ==========================================
  const counters = document.querySelectorAll('.counter');
  
  if (counters.length > 0) {
    const animateCounter = (counter) => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2000; // 2 seconds
      const startTime = performance.now();
      const startValue = 0;
      
      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out quad)
        const easeOut = 1 - (1 - progress) * (1 - progress);
        const current = Math.floor(startValue + (target - startValue) * easeOut);
        
        counter.textContent = current.toLocaleString('id-ID');
        
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target.toLocaleString('id-ID');
          
          // Add "+" suffix for certain counters
          if (target === 950 || target === 80) {
            counter.textContent += '+';
          }
        }
      };
      
      requestAnimationFrame(updateCounter);
    };
    
    // Use Intersection Observer to trigger counter when visible
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
          entry.target.classList.add('counted');
          animateCounter(entry.target);
        }
      });
    }, {
      threshold: 0.5
    });
    
    counters.forEach(counter => counterObserver.observe(counter));
  }
  
  // ==========================================
  // Contact Form Handling
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const nama = document.getElementById('nama').value.trim();
      const email = document.getElementById('email').value.trim();
      const pesan = document.getElementById('pesan').value.trim();
      
      if (!nama || !email || !pesan) {
        showNotification('Harap lengkapi semua field!', 'error');
        return;
      }
      
      // Simulate form submission
      contactForm.classList.add('submitting');
      
      setTimeout(() => {
        contactForm.classList.remove('submitting');
        showNotification('Pesan berhasil dikirim! Terima kasih.', 'success');
        contactForm.reset();
      }, 1500);
    });
  }
  
  // ==========================================
  // Notification System
  // ==========================================
  function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existing = document.querySelector('.notification-toast');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification-toast fixed top-24 right-4 z-50 px-6 py-4 rounded-xl shadow-2xl transform translate-x-full transition-transform duration-300 flex items-center gap-3 ${
      type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
    }`;
    
    const icon = type === 'success' ? 'check-circle' : 'alert-circle';
    notification.innerHTML = `
      <i data-lucide="${icon}" class="w-5 h-5"></i>
      <span class="font-medium text-sm">${message}</span>
    `;
    
    document.body.appendChild(notification);
    lucide.createIcons();
    
    // Animate in
    requestAnimationFrame(() => {
      notification.style.transform = 'translateX(0)';
    });
    
    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(120%)';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
  
  // ==========================================
  // Smooth Scroll for Anchor Links
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offset = 80; // Navbar height
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });
  
  // ==========================================
  // Active Nav Link Highlighting
  // ==========================================
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
      link.classList.add('active', 'text-blue-700', 'font-semibold');
      link.classList.remove('text-gray-600', 'font-medium');
    }
  });
  
  // ==========================================
  // Parallax Effect for Hero (subtle)
  // ==========================================
  const heroSection = document.querySelector('section.relative.min-h-screen');
  if (heroSection) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * 0.3;
      const content = heroSection.querySelector('.relative.z-10');
      if (content && scrolled < window.innerHeight) {
        content.style.transform = `translateY(${rate * 0.1}px)`;
      }
    });
  }
  
  // ==========================================
  // Re-initialize Lucide after dynamic content
  // ==========================================
  // Observer for dynamically added content
  const observer = new MutationObserver(() => {
    lucide.createIcons();
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
  
});
