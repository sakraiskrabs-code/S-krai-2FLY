/* ============================================
   SAKRAI✰ x 2FLY - Preorder Functionality
   ============================================ */

/**
 * Preorder Manager Object
 */
const PreorderManager = {
  /**
   * Store preorder data
   */
  preorders: [],

  /**
   * Initialize preorder buttons
   */
  init() {
    this.setupPreorderButtons();
    this.loadPreordersFromStorage();
  },

  /**
   * Setup all preorder buttons
   */
  setupPreorderButtons() {
    const preorderButtons = document.querySelectorAll('.preorder-btn');
    preorderButtons.forEach(button => {
      button.addEventListener('click', (e) => this.handlePreorderClick(e));
    });
  },

  /**
   * Handle preorder button click
   */
  handlePreorderClick(event) {
    const button = event.target;
    const productName = button.getAttribute('data-product');
    
    if (productName) {
      this.showPreorderModal(productName);
    }
  },

  /**
   * Show preorder modal/confirmation
   */
  showPreorderModal(productName) {
    const confirmed = confirm(
      `You're about to preorder the ${productName}.\n\nPlease complete your purchase on our payment page.\n\nWe will contact you soon with order details.`
    );

    if (confirmed) {
      this.addPreorder(productName);
      this.showSuccessMessage(productName);
    }
  },

  /**
   * Add preorder to storage
   */
  addPreorder(productName) {
    const preorder = {
      id: Date.now(),
      product: productName,
      date: new Date().toISOString(),
      status: 'pending'
    };

    this.preorders.push(preorder);
    this.savePreordersToStorage();
    console.log('Preorder added:', preorder);
  },

  /**
   * Show success message
   */
  showSuccessMessage(productName) {
    const message = document.createElement('div');
    message.className = 'preorder-success-message';
    message.innerHTML = `
      <div class="success-content">
        <h3>✓ Preorder Successful!</h3>
        <p>You've successfully preordered the <strong>${productName}</strong>.</p>
        <p>Check your email for order confirmation.</p>
        <button onclick="this.parentElement.parentElement.remove()">Close</button>
      </div>
    `;
    
    document.body.appendChild(message);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      if (message.parentElement) {
        message.remove();
      }
    }, 5000);
  },

  /**
   * Save preorders to localStorage
   */
  savePreordersToStorage() {
    try {
      localStorage.setItem('sakrai_preorders', JSON.stringify(this.preorders));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },

  /**
   * Load preorders from localStorage
   */
  loadPreordersFromStorage() {
    try {
      const stored = localStorage.getItem('sakrai_preorders');
      if (stored) {
        this.preorders = JSON.parse(stored);
        console.log('Loaded preorders:', this.preorders);
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
  },

  /**
   * Get all preorders
   */
  getAllPreorders() {
    return this.preorders;
  },

  /**
   * Get preorders count
   */
  getPreordersCount() {
    return this.preorders.length;
  },

  /**
   * Clear all preorders
   */
  clearAllPreorders() {
    if (confirm('Are you sure you want to clear all preorders?')) {
      this.preorders = [];
      this.savePreordersToStorage();
      console.log('All preorders cleared');
    }
  }
};

/**
 * Styles for success message (injected)
 */
function injectSuccessStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .preorder-success-message {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 9999;
      animation: slideInRight 0.3s ease;
    }

    .success-content {
      background-color: #4caf50;
      color: white;
      padding: 20px 25px;
      border-radius: 4px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      min-width: 300px;
      font-family: Arial, sans-serif;
    }

    .success-content h3 {
      margin: 0 0 10px 0;
      font-size: 18px;
    }

    .success-content p {
      margin: 8px 0;
      font-size: 14px;
      line-height: 1.5;
    }

    .success-content button {
      background-color: white;
      color: #4caf50;
      border: none;
      padding: 8px 16px;
      border-radius: 4px;
      cursor: pointer;
      font-weight: bold;
      margin-top: 10px;
      transition: all 0.3s ease;
    }

    .success-content button:hover {
      background-color: #f0f0f0;
    }

    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }

    @media (max-width: 640px) {
      .preorder-success-message {
        top: 10px;
        right: 10px;
        left: 10px;
      }

      .success-content {
        min-width: auto;
      }
    }
  `;
  document.head.appendChild(style);
}

/**
 * Initialize preorder system when DOM is ready
 */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    injectSuccessStyles();
    PreorderManager.init();
  });
} else {
  injectSuccessStyles();
  PreorderManager.init();
}

/**
 * Expose PreorderManager globally
 */
window.PreorderManager = PreorderManager;
