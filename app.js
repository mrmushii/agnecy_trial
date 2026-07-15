document.addEventListener('DOMContentLoaded', () => {
  // Initialize App
  initCustomCursor();
  initPreloader();
  initScrollReveal();
  initHeader();
  initMobileMenu();
  initMenuTabs();
  initSignatureSlider();
  initTestimonialsSlider();
  initReservationForm();
});

/* ==========================================================================
   Custom Cursor Logic
   ========================================================================== */
function initCustomCursor() {
  const follower = document.querySelector('.cursor-follower');
  const dot = document.querySelector('.cursor-dot');
  
  if (!follower || !dot) return;

  let mouseX = 0;
  let mouseY = 0;
  let followerX = 0;
  let followerY = 0;
  
  // Track cursor activity to enable styles
  document.body.classList.add('custom-cursor-active');

  // Mouse move event
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Instant dot movement
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  // Smooth follower ring movement (requestAnimationFrame interpolation)
  function animateFollower() {
    // Lerp formula: current = current + (target - current) * speed
    const lerpSpeed = 0.15;
    followerX += (mouseX - followerX) * lerpSpeed;
    followerY += (mouseY - followerY) * lerpSpeed;
    
    follower.style.left = `${followerX}px`;
    follower.style.top = `${followerY}px`;
    
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover states
  const updateHoverables = () => {
    const hoverables = document.querySelectorAll('a, button, input, select, textarea, .clickable, .slider-btn, .menu-tab-btn');
    hoverables.forEach(item => {
      // Remove to prevent duplicate listeners
      item.removeEventListener('mouseenter', addHoverClass);
      item.removeEventListener('mouseleave', removeHoverClass);
      
      item.addEventListener('mouseenter', addHoverClass);
      item.addEventListener('mouseleave', removeHoverClass);
    });
  };

  function addHoverClass() {
    follower.classList.add('hovered');
    dot.classList.add('hovered');
  }

  function removeHoverClass() {
    follower.classList.remove('hovered');
    dot.classList.remove('hovered');
  }

  updateHoverables();

  // Watch DOM mutations to bind new interactive items
  const observer = new MutationObserver(updateHoverables);
  observer.observe(document.body, { childList: true, subtree: true });
}

/* ==========================================================================
   Preloader Logic
   ========================================================================== */
function initPreloader() {
  const preloader = document.querySelector('.preloader');
  if (!preloader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      // Set opacity transition duration in CSS (800ms)
      setTimeout(() => {
        preloader.style.display = 'none';
        // Trigger animations in the viewport immediately
        document.body.classList.add('loaded');
      }, 800);
    }, 1000); // Hold for 1 second of luxury load representation
  });
}

/* ==========================================================================
   Scroll Reveal Logic
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  
  if (reveals.length === 0) return;

  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Stop observing once animated to avoid layout computations on scroll
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -80px 0px' // Trigger slightly before element reaches viewport
  });

  reveals.forEach(el => revealOnScroll.observe(el));
}

/* ==========================================================================
   Header Scroll Styling
   ========================================================================== */
function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   Mobile Nav Menu
   ========================================================================== */
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-menu');
  
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
  });

  // Close menu when clicking nav link
  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      menu.classList.remove('active');
    });
  });
}

/* ==========================================================================
   Interactive Menu Tabs Data & Render
   ========================================================================== */
const menuData = {
  signature: [
    {
      title: "Le Homard Rôti au Beurre Demi-Sel",
      price: "€95",
      desc: "Slow-roasted Brittany lobster with salted butter, coral reduction, and fresh coastal sea herbs.",
      tag: "Chef's Signature"
    },
    {
      title: "Le Filet de Boeuf Wagyu d'Exception",
      price: "€120",
      desc: "Pan-seared A5 Wagyu beef fillet, black truffle purée, glazed wild chanterelles, rich port reduction.",
      tag: "Rare Reserve"
    },
    {
      title: "Le Soufflé Flambé au Grand Marnier",
      price: "€35",
      desc: "Classic hot Grand Marnier soufflé, candied blood orange peel, organic Madagascar vanilla bean gelato.",
      tag: "Michelin Classic"
    }
  ],
  starters: [
    {
      title: "Le Foie Gras de Canard Poêlé",
      price: "€42",
      desc: "Pan-seared duck foie gras, caramelized autumn figs, toasted homemade brioche, and 25-year aged balsamic glaze.",
      tag: "Gourmet"
    },
    {
      title: "Les Saint-Jacques d'Erquy poêlées",
      price: "€38",
      desc: "Hand-dived scallops from Erquy, velvety parsnip cream, salted hazelnut crumble, watercress oil.",
      tag: "Fresh Harvest"
    },
    {
      title: "L'Asperge Blanche Sauvage",
      price: "€34",
      desc: "Glazed Loire valley wild white asparagus, slow-cooked quail egg, black garlic emulsion, chive blossoms.",
      tag: "Vegetarian Opt"
    }
  ],
  mains: [
    {
      title: "Le Turbot Sauvage Rôti sur l'Os",
      price: "€78",
      desc: "Roasted wild Atlantic turbot, baby leeks, Oscietra caviar, and champagne velouté emulsion.",
      tag: "From the Sea"
    },
    {
      title: "Le Canard de Challans Rôti aux Epices",
      price: "€65",
      desc: "Spiced roasted Challans duck breast, baby organic beetroot, wild elderberry reduction, duck confit croquette.",
      tag: "Pasture Raised"
    },
    {
      title: "Le Ris de Veau Croustillant",
      price: "€68",
      desc: "Crispy caramelized veal sweetbreads, glazed spring carrots, fresh thyme-infused meat jus.",
      tag: "Heritage"
    }
  ],
  desserts: [
    {
      title: "La Sphère de Chocolat Noir L'Étoile",
      price: "€28",
      desc: "72% dark Valrhona chocolate sphere melted table-side with hot espresso caramel, Piedmont hazelnut praline core.",
      tag: "House Special"
    },
    {
      title: "Le Mille-Feuille Classique",
      price: "€24",
      desc: "Caramelized inverted puff pastry sheets, light Tahitian vanilla diplomat cream, fleur de sel caramel sauce.",
      tag: "Classic"
    },
    {
      title: "La Tarte Fine aux Pommes et Calvados",
      price: "€22",
      desc: "Warm crispy apple tart, Calvados cider reduction, house-churned almond frangipane ice cream.",
      tag: "Warm Delight"
    }
  ],
  wine: [
    {
      title: "Château Margaux 2015",
      price: "€65 / Glass",
      desc: "Premier Grand Cru Classé. Complex aromas of black currants, sweet violets, tobacco leaf, and cedar wood.",
      tag: "Grand Cru"
    },
    {
      title: "Puligny-Montrachet 1er Cru 2019",
      price: "€45 / Glass",
      desc: "Elegant white Burgundy from Domaine Leflaive. Mineral-driven, balanced acidity, toasted almond and citrus zest.",
      tag: "Rare White"
    },
    {
      title: "Dom Pérignon Vintage 2012",
      price: "€55 / Glass",
      desc: "Prestige Cuvée. Vibrant acidity with notes of brioche, white peach, toasted hazelnut, and mineral smoke.",
      tag: "Champagne"
    }
  ]
};

function initMenuTabs() {
  const tabs = document.querySelectorAll('.menu-tab-btn');
  const grid = document.querySelector('.menu-grid');
  
  if (!grid || tabs.length === 0) return;

  function renderCategory(category) {
    // Fade out first
    grid.style.opacity = '0';
    grid.style.transform = 'translateY(15px)';
    
    setTimeout(() => {
      grid.innerHTML = '';
      const items = menuData[category];
      
      items.forEach((item, index) => {
        const itemHTML = `
          <div class="menu-item reveal" style="animation: menu-fade-in 0.6s ease-out forwards; animation-delay: ${index * 0.1}s;">
            <div class="menu-item-info">
              <div class="menu-item-header">
                <h3 class="menu-item-title">${item.title}</h3>
                <span class="menu-item-price">${item.price}</span>
              </div>
              <p class="menu-item-desc">${item.desc}</p>
              ${item.tag ? `<span class="menu-item-tag">${item.tag}</span>` : ''}
            </div>
          </div>
        `;
        grid.insertAdjacentHTML('beforeend', itemHTML);
      });
      
      // Fade back in
      grid.style.opacity = '1';
      grid.style.transform = 'translateY(0)';
    }, 300);
  }

  // Bind click handlers
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const category = tab.getAttribute('data-category');
      renderCategory(category);
    });
  });

  // Initial render
  renderCategory('signature');
}

// Add CSS keyframe animation dynamically for the menu load
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes menu-fade-in {
    from { opacity: 0; transform: translateY(15px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(styleSheet);

/* ==========================================================================
   Chef's Signature Spotlight Slider
   ========================================================================== */
function initSignatureSlider() {
  const slides = document.querySelectorAll('.signature-slide');
  const prevBtn = document.querySelector('.slider-btn-prev');
  const nextBtn = document.querySelector('.slider-btn-next');
  
  if (slides.length === 0 || !prevBtn || !nextBtn) return;

  let currentSlide = 0;
  let autoplayTimer = null;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    
    // Boundary handling
    if (index >= slides.length) {
      currentSlide = 0;
    } else if (index < 0) {
      currentSlide = slides.length - 1;
    } else {
      currentSlide = index;
    }
    
    slides[currentSlide].classList.add('active');
    resetAutoplay();
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  prevBtn.addEventListener('click', prevSlide);
  nextBtn.addEventListener('click', nextSlide);

  // Autoplay functionality
  function startAutoplay() {
    autoplayTimer = setInterval(nextSlide, 7000); // Slide every 7 seconds
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  startAutoplay();
}

/* ==========================================================================
   Testimonials Slider Logic
   ========================================================================== */
function initTestimonialsSlider() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.querySelector('.testimonial-dots');
  
  if (slides.length === 0 || !dotsContainer) return;

  let currentIndex = 0;
  let autoplayTimer = null;

  // Generate Dots
  dotsContainer.innerHTML = '';
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.setAttribute('data-index', index);
    dotsContainer.appendChild(dot);
    
    dot.addEventListener('click', () => {
      showSlide(index);
    });
  });

  const dots = document.querySelectorAll('.testimonial-dots .dot');

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentIndex = index;
    slides[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
    
    resetAutoplay();
  }

  function nextSlide() {
    let nextIdx = currentIndex + 1;
    if (nextIdx >= slides.length) nextIdx = 0;
    showSlide(nextIdx);
  }

  function startAutoplay() {
    autoplayTimer = setInterval(nextSlide, 6000);
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  startAutoplay();
}

/* ==========================================================================
   Reservation Form & Confirmation State
   ========================================================================== */
function initReservationForm() {
  const form = document.getElementById('reservationForm');
  const overlay = document.querySelector('.form-success-overlay');
  const overlayName = document.getElementById('confirmName');
  const overlayDetails = document.getElementById('confirmDetails');
  const submitBtn = form?.querySelector('button[type="submit"]');

  if (!form || !overlay) return;

  // Set minimum date to today
  const dateInput = document.getElementById('resDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Collect Details
    const name = document.getElementById('resName').value;
    const email = document.getElementById('resEmail').value;
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;
    const guests = document.getElementById('resGuests').value;
    const area = document.getElementById('resArea').value;

    // Simulate Premium Loading State
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="spinner" viewBox="0 0 50 50" style="width: 18px; height: 18px; animation: spin 1s linear infinite; margin-right: 10px; display: inline-block;">
        <circle class="path" cx="25" cy="25" r="20" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" style="stroke-dasharray: 1, 150; stroke-dashoffset: 0; animation: dash 1.5s ease-in-out infinite;"></circle>
      </svg>
      SECURED BOOKING...
    `;

    // Inject SVG spinner styling once
    if (!document.getElementById('spinner-style')) {
      const spinStyle = document.createElement('style');
      spinStyle.id = 'spinner-style';
      spinStyle.innerText = `
        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes dash {
          0% { stroke-dasharray: 1, 150; stroke-dashoffset: 0; }
          50% { stroke-dasharray: 90, 150; stroke-dashoffset: -35; }
          100% { stroke-dasharray: 90, 150; stroke-dashoffset: -124; }
        }
      `;
      document.head.appendChild(spinStyle);
    }

    setTimeout(() => {
      // Format Date nicely
      const formattedDate = new Date(date).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      });

      // Update success overlay contents
      overlayName.textContent = name;
      overlayDetails.textContent = `${guests} guests on ${formattedDate} at ${time} in the ${area}.`;
      
      // Reveal overlay
      overlay.classList.add('active');
      
      // Reset form states
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      form.reset();
    }, 1800); // 1.8s delay representing a simulated high-security reservation handshake
  });
}
