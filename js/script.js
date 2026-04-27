/* ============================================
   SAKRAI✰ x 2FLY - Main JavaScript
   ============================================ */

/**
 * Initialize the application
 */
function init() {
  setupEventListeners();
  logWelcome();
}

/**
 * Set up all event listeners
 */
function setupEventListeners() {
  // Mobile menu toggle
  const hamburger = document.getElementById('hamburger');
  const nav = document.querySelector('.nav');

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      nav.classList.toggle('active');
      this.setAttribute('aria-expanded', nav.classList.contains('active'));
    });
  }

  // Close mobile menu when link is clicked
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function () {
      nav.classList.remove('active');
      if (hamburger) {
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Smooth scroll on CTA button
  const ctaButton = document.querySelector('.cta-button');
  if (ctaButton) {
    ctaButton.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
}

/**
 * Log welcome message
 */
function logWelcome() {
  console.log('%c✨ Welcome to Sakrai✰ x 2Fly ✨', 'color: #fff; font-size: 16px; font-weight: bold;');
  console.log('%cExclusive drops. Limited stock. Preorder now.', 'color: #aaa; font-size: 12px;');
}

/**
 * Debounce function for performance optimization
 */
function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

/**
 * Handle window resize with debounce
 */
const handleResize = debounce(function () {
  // Add any responsive behavior here
}, 250);

window.addEventListener('resize', handleResize);

/**
 * Scroll to top functionality
 */
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

/**
 * Check if element is in viewport
 */
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

/**
 * Lazy load images for better performance
 */
function setupLazyLoading() {
  const images = document.querySelectorAll('img[loading="lazy"]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }
}

/**
 * DOM Ready - Initialize app when DOM is loaded
 */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

/**
 * Expose functions globally for HTML attributes
 */
window.scrollToTop = scrollToTop;
window.isInViewport = isInViewport;
