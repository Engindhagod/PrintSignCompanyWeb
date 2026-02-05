// Elements
const serviceSelect = document.getElementById("service");
const quantityInput = document.getElementById("quantity");
const calculateBtn = document.getElementById("calculateBtn");
const resultDiv = document.getElementById("result");
const errorDiv = document.getElementById("error");
const placeholderResult = document.getElementById("placeholder-result");

// Data (prices)
const services = {
  banner: 5,
  sticker: 2,
  business: 3,
  flyer: 1,
  billboard: 7,
  idCardStandard: 2.50,
  idCardSmart: 4.00,
  idCardProx: 3.50,
  idCardDouble: 3.00,
  idCardHolo: 5.00
};

let totalPrice = 0;

// Save to localStorage
function saveToLocal() {
  if (serviceSelect && quantityInput) {
    localStorage.setItem("lastService", serviceSelect.value);
    localStorage.setItem("lastQuantity", quantityInput.value);
  }
}

// Check if calculator elements exist
if (calculateBtn && serviceSelect && quantityInput && resultDiv && errorDiv) {
  // Calculate Price
  calculateBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const service = serviceSelect.value;
    const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
    const serviceName = selectedOption.text.split('(')[0].trim();
    const quantity = Number(quantityInput.value);

    // Validation
    if (service === "" || quantity <= 0 || isNaN(quantity)) {
      errorDiv.textContent = "Please select a service and enter a valid quantity.";
      errorDiv.classList.remove("hidden");
      return;
    }

    errorDiv.textContent = "";

    totalPrice = services[service] * quantity;

    // Dynamic DOM update
    resultDiv.innerHTML = `
        <div class="animate-fade-up">
            <p class="text-neutral-500 dark:text-neutral-400 text-sm uppercase tracking-wider mb-1">Estimated Total</p>
            <p class="text-4xl font-bold text-neutral-900 dark:text-white mb-4">$${totalPrice.toFixed(2)}</p>
            
            <div class="text-left bg-white dark:bg-neutral-800/50 p-4 rounded-lg space-y-2 text-sm border border-neutral-200 dark:border-neutral-700 transition-colors">
                <div class="flex justify-between">
                    <span class="text-neutral-500 dark:text-neutral-400">Service:</span>
                    <span class="text-neutral-800 dark:text-neutral-200 capitalize">${serviceName}</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-neutral-500 dark:text-neutral-400">Quantity:</span>
                    <span class="text-neutral-800 dark:text-neutral-200">${quantity}</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-neutral-500 dark:text-neutral-400">Unit Price:</span>
                    <span class="text-neutral-800 dark:text-neutral-200">$${services[service].toFixed(2)}</span>
                </div>
            </div>
            
            <button id="checkoutBtn" class="mt-6 w-full bg-primary hover:bg-neutral-800 text-white py-3 rounded-lg transition-all shadow-lg shadow-red-900/20 text-sm font-bold flex items-center justify-center gap-2">
                <i class="fab fa-whatsapp text-lg"></i> Proceed to Checkout
            </button>
        </div>
      `;

    // UI States
    if (placeholderResult) placeholderResult.classList.add("hidden");
    resultDiv.classList.remove("hidden");

    saveToLocal();
  });

  // Handle Checkout Click (Event Delegation)
  resultDiv.addEventListener("click", (e) => {
    const btn = e.target.closest("#checkoutBtn");
    if (btn) {
      const service = serviceSelect.value;
      const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
      const serviceName = selectedOption.text.split('(')[0].trim();
      const quantity = quantityInput.value;

      const message = `Hello PrintSign, I would like to place an order:%0A%0A📦 *Service:* ${serviceName}%0A🔢 *Quantity:* ${quantity}%0A💰 *Est. Total:* $${totalPrice.toFixed(2)}%0A%0APlease provide payment details.`;

      const whatsappUrl = `https://wa.me/252619744847?text=${message}`;
      window.open(whatsappUrl, '_blank');
    }
  });
}

// Mobile Menu Logic
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    // Change icon
    const icon = mobileMenuBtn.querySelector('i');
    if (mobileMenu.classList.contains('hidden')) {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    } else {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    }
  });
}

// Load saved data
window.addEventListener("DOMContentLoaded", () => {
  if (serviceSelect && quantityInput) {
    const savedService = localStorage.getItem("lastService");
    const savedQuantity = localStorage.getItem("lastQuantity");

    if (savedService) serviceSelect.value = savedService;
    if (savedQuantity) quantityInput.value = savedQuantity;
  }

  // Theme Toggle Logic
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const html = document.documentElement;
  const themeIcon = themeToggleBtn?.querySelector('i');

  // Check Local Storage or System Preference
  if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    html.classList.add('dark');
    if (themeIcon) {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    }
  } else {
    html.classList.remove('dark');
    if (themeIcon) {
      themeIcon.classList.remove('fa-sun');
      themeIcon.classList.add('fa-moon');
    }
  }

  // Toggle Event Listener
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      html.classList.toggle('dark');

      if (html.classList.contains('dark')) {
        localStorage.theme = 'dark';
        if (themeIcon) {
          themeIcon.classList.remove('fa-moon');
          themeIcon.classList.add('fa-sun');
        }
      } else {
        localStorage.theme = 'light';
        if (themeIcon) {
          themeIcon.classList.remove('fa-sun');
          themeIcon.classList.add('fa-moon');
        }
      }
    });
  }
  // Scroll Animation Observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  // Observe manually added reveal elements
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
    observer.observe(el);
  });

  // Optional: Auto-add reveal to major sections if not present (progressive enhancement)
  // This ensures even without manual HTML edits, the site feels alive
  document.querySelectorAll('section h2, section h3, section p, .card').forEach(el => {
    if (!el.classList.contains('reveal') && !el.classList.contains('reveal-left') && !el.classList.contains('reveal-right')) {
      el.classList.add('reveal');
      observer.observe(el);
    }
  });
});
