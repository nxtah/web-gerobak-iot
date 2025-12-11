// ===== NAVBAR FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
  const navbarToggle = document.getElementById('navbarToggle');
  const navbarMenu = document.getElementById('navbarMenu');

  if (navbarToggle && navbarMenu) {
    // Toggle menu on mobile
    navbarToggle.addEventListener('click', function() {
      navbarToggle.classList.toggle('active');
      navbarMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = navbarMenu.querySelectorAll('.navbar-link');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        navbarToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      const isClickInsideNav = navbarToggle.contains(event.target) || navbarMenu.contains(event.target);
      if (!isClickInsideNav && navbarMenu.classList.contains('active')) {
        navbarToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
      }
    });
  }

  // Set active link based on current page
  setActiveNavLink();
});

function setActiveNavLink() {
  const navLinks = document.querySelectorAll('.navbar-link');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// ===== FORM FUNCTIONALITY =====
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value
    };

    // Validate form
    if (!validateForm(formData)) {
      alert('Mohon isi semua field yang diperlukan');
      return;
    }

    // Show success message
    alert('Terima kasih! Pesan Anda telah dikirim. Kami akan menghubungi Anda segera.');
    
    // Reset form
    contactForm.reset();
  });
}

function validateForm(data) {
  return data.name.trim() !== '' &&
         data.email.trim() !== '' &&
         data.subject !== '' &&
         data.message.trim() !== '';
}

// ===== FILTER FUNCTIONALITY (Toko Page) =====
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
  button.addEventListener('click', function() {
    const filter = this.getAttribute('data-filter');

    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    this.classList.add('active');

    // Filter products
    productCards.forEach(card => {
      const category = card.getAttribute('data-category');
      
      if (filter === 'all' || category === filter) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
        }, 10);
      } else {
        card.style.display = 'none';
        card.style.opacity = '0';
      }
    });
  });
});

// ===== FAQ ACCORDION =====
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const faqHeader = item.querySelector('.faq-header');
  
  if (faqHeader) {
    faqHeader.addEventListener('click', function() {
      // Close other open items
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
        }
      });

      // Toggle current item
      item.classList.toggle('active');
    });
  }
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// ===== ADD TO CART FUNCTIONALITY (Placeholder) =====
const orderButtons = document.querySelectorAll('.btn-primary');
orderButtons.forEach(button => {
  if (button.textContent.includes('Pesan') || button.textContent.includes('Beli')) {
    button.addEventListener('click', function(e) {
      // Prevent default form submission
      if (this.closest('form')) {
        e.preventDefault();
      }
      
      // Get product info from nearest card
      const card = this.closest('.product-card, .bundle-card, .feature-card');
      const productName = card ? card.querySelector('h3').textContent : 'Produk';
      
      // Show notification
      showNotification(`${productName} ditambahkan ke keranjang!`);
    });
  }
});

function showNotification(message) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #2ecc71 0%, #27ae60 100%);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 50px;
    box-shadow: 0 4px 15px rgba(46, 204, 113, 0.4);
    z-index: 10000;
    animation: slideIn 0.3s ease;
    font-weight: 600;
  `;
  
  notification.textContent = message;
  document.body.appendChild(notification);

  // Add animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// ===== SCROLL ANIMATION =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.feature-card, .step-card, .product-card, .why-item, .team-member').forEach(element => {
  element.style.opacity = '0';
  element.style.transform = 'translateY(20px)';
  element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(element);
});

// ===== ANALYTICS & TRACKING (Basic) =====
function trackPageView() {
  const pageName = document.title;
  console.log('Page View:', pageName);
  // Di sini Anda bisa menambahkan tracking ke analytics service
}

trackPageView();

// ===== CONSOLE MESSAGE =====
console.log('%c🌍 Gerobak Pemilah Sampah', 'font-size: 20px; color: #2ecc71; font-weight: bold;');
console.log('%cTerima kasih telah mengunjungi website kami!', 'font-size: 14px; color: #27ae60;');
console.log('%cMari bersama-sama menjaga lingkungan kita! ♻️', 'font-size: 14px; color: #1e8449; font-weight: bold;');
