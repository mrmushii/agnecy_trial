document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initScrollReveal();
  initSidebarScrollSpy();
  initMobileMenu();
  initFragranceQuiz();
  initHeritageTimeline();
  initNewsletterForm();
});

/* ==========================================================================
   Custom Editorial Cursor
   ========================================================================== */
function initCustomCursor() {
  const follower = document.getElementById('cursorFollower');
  const dot = document.getElementById('cursorDot');
  const cursorText = follower ? follower.querySelector('.cursor-text') : null;
  
  if (!follower || !dot) return;

  let mouseX = 0;
  let mouseY = 0;
  let followerX = 0;
  let followerY = 0;
  
  document.body.classList.add('custom-cursor-active');

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  function animateFollower() {
    const lerpSpeed = 0.15;
    followerX += (mouseX - followerX) * lerpSpeed;
    followerY += (mouseY - followerY) * lerpSpeed;
    
    follower.style.left = `${followerX}px`;
    follower.style.top = `${followerY}px`;
    
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover bindings with dynamic text updates
  const updateHoverables = () => {
    const hoverables = document.querySelectorAll('a, button, input, select, textarea, .quiz-option-btn, .timeline-step, .clickable');
    hoverables.forEach(item => {
      item.removeEventListener('mouseenter', onHoverEnter);
      item.removeEventListener('mouseleave', onHoverLeave);
      
      item.addEventListener('mouseenter', onHoverEnter);
      item.addEventListener('mouseleave', onHoverLeave);
    });
  };

  function onHoverEnter(e) {
    const target = e.currentTarget;
    follower.classList.add('hovered');
    dot.classList.add('hovered');

    if (cursorText) {
      if (target.classList.contains('timeline-step')) {
        cursorText.textContent = 'EXPAND';
      } else if (target.classList.contains('quiz-option-btn')) {
        cursorText.textContent = 'SELECT';
      } else if (target.classList.contains('btn-editorial') && target.textContent.toLowerCase().includes('order')) {
        cursorText.textContent = 'INQUIRE';
      } else {
        cursorText.textContent = 'VIEW';
      }
    }
  }

  function onHoverLeave() {
    follower.classList.remove('hovered');
    dot.classList.remove('hovered');
    if (cursorText) {
      cursorText.textContent = '';
    }
  }

  updateHoverables();

  // Watch dynamic updates
  const observer = new MutationObserver(updateHoverables);
  observer.observe(document.body, { childList: true, subtree: true });
}

/* ==========================================================================
   Scroll Reveal Engine
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-clip');
  
  if (reveals.length === 0) return;

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -60px 0px'
  });

  reveals.forEach(el => revealObserver.observe(el));
}

/* ==========================================================================
   Vertical Sidebar Navigation Scroll-Spy
   ========================================================================== */
function initSidebarScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.sidebar-link');
  
  if (sections.length === 0 || navLinks.length === 0) return;

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPos = window.scrollY + 120; // offset for triggers

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

/* ==========================================================================
   Mobile Nav Menu
   ========================================================================== */
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.sidebar');
  
  if (!toggle || !sidebar) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    sidebar.classList.toggle('active');
  });

  const links = document.querySelectorAll('.sidebar-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      sidebar.classList.remove('active');
    });
  });
}

/* ==========================================================================
   Fragrance Finder Split-Pane Quiz Logic
   ========================================================================== */
const quizAnswers = {
  gender: '',
  accord: '',
  occasion: ''
};

// Database of perfumes
const perfumesDB = [
  {
    name: "Oudh Noir",
    accords: "Sylheti Oudh • Damascus Rose • Dark Amberwood",
    desc: "A deep, mysterious creation formulated around natural Agarwood resin sourced from premium bio-farms in Sylhet, Bangladesh. Blended with spicy saffron, black pepper, and Damascus rose. Highly projection-centered.",
    image: "assets/images/perfume_hero.png"
  },
  {
    name: "Dhaka Breeze",
    accords: "Calabrian Bergamot • Sea Accord • Crisp Tea",
    desc: "A fresh marine impression carrying notes of Italian bergamot peel, fresh green tea, ginger, and vetiver. Specifically designed to provide a crisp, clean scent bubble that project excellently in Dhaka's warm, humid weather.",
    image: "assets/images/perfume_collection.png"
  },
  {
    name: "Banani Bloom",
    accords: "Turkish Rose • Royal Jasmine • Powdery Musk",
    desc: "A sophisticated floral couture blend that pairs soft Turkish rose petals with sweet night-blooming jasmine blossoms, dried amber, and Madagascar vanilla pod. Opulent, romantic, and memorable.",
    image: "assets/images/perfume_collection.png"
  },
  {
    name: "Sillage Gold",
    accords: "Cardamom • Indian Sandalwood • Cashmere Wood",
    desc: "A daily luxury signature scent combining warm saffron threads, pink pepper, and cedarwood with a rich base of authentic Indian sandalwood. Warm, creamy, and highly long-lasting.",
    image: "assets/images/perfume_hero.png"
  }
];

function initFragranceQuiz() {
  const steps = document.querySelectorAll('.quiz-step');
  const progress = document.querySelector('.quiz-progress-bar');
  const options = document.querySelectorAll('.quiz-option-btn');
  const restartBtn = document.getElementById('restartQuizBtn');
  
  if (steps.length === 0 || !progress) return;

  let currentStepIndex = 0;

  function showStep(index) {
    steps.forEach(step => step.classList.remove('active'));
    steps[index].classList.add('active');
    
    const percentage = ((index + 1) / steps.length) * 100;
    progress.style.width = `${percentage}%`;
    currentStepIndex = index;
  }

  options.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-type');
      const val = btn.getAttribute('data-value');
      
      quizAnswers[type] = val;

      const nextIndex = currentStepIndex + 1;
      if (nextIndex < steps.length) {
        showStep(nextIndex);
      } else {
        calculateAndShowResult();
      }
    });
  });

  function calculateAndShowResult() {
    let match = null;

    if (quizAnswers.accord === 'rich' || (quizAnswers.gender === 'unisex' && quizAnswers.occasion === 'evening')) {
      match = perfumesDB[0]; // Oudh Noir
    } else if (quizAnswers.accord === 'fresh' || quizAnswers.occasion === 'daywear') {
      match = perfumesDB[1]; // Dhaka Breeze
    } else if (quizAnswers.accord === 'sweet' || quizAnswers.gender === 'feminine') {
      match = perfumesDB[2]; // Banani Bloom
    } else {
      match = perfumesDB[3]; // Sillage Gold
    }

    const takeover = document.getElementById('quizResultTakeover');
    const resName = document.getElementById('resultName');
    const resAccords = document.getElementById('resultAccords');
    const resDesc = document.getElementById('resultDesc');
    const orderBtn = document.getElementById('resultOrderBtn');

    if (match && takeover) {
      resName.textContent = match.name;
      resAccords.textContent = match.accords;
      resDesc.textContent = match.desc;
      
      // WhatsApp order link compilation
      if (orderBtn) {
        const message = `Hello Sillage Dhaka, I completed your Scent Finder quiz and matched with *${match.name}*. I'd like to place a booking order.`;
        const encoded = encodeURIComponent(message);
        orderBtn.setAttribute('href', `https://wa.me/8801700000000?text=${encoded}`);
      }

      steps.forEach(step => step.classList.remove('active'));
      takeover.classList.add('active');
      progress.style.width = "100%";
    }
  }

  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      quizAnswers.gender = '';
      quizAnswers.accord = '';
      quizAnswers.occasion = '';
      
      const takeover = document.getElementById('quizResultTakeover');
      if (takeover) takeover.classList.remove('active');
      
      showStep(0);
    });
  }

  showStep(0);
}

/* ==========================================================================
   Newsletter Signup Form Logic
   ========================================================================== */
function initNewsletterForm() {
  const form = document.querySelector('.newsletter-form');
  const submitBtn = form?.querySelector('.newsletter-btn');
  
  if (!form || !submitBtn) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('.newsletter-input');
    const originalText = submitBtn.innerHTML;

    // Loading State
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg viewBox="0 0 50 50" style="width: 14px; height: 14px; animation: spin 1s linear infinite; display: inline-block;">
        <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" stroke-width="6" stroke-dasharray="1, 150; stroke-dashoffset: 0; animation: dash 1.5s ease-in-out infinite;"></circle>
      </svg>
    `;

    // Inject styles for spinner if not present
    if (!document.getElementById('spinner-style-newsletter')) {
      const spinStyle = document.createElement('style');
      spinStyle.id = 'spinner-style-newsletter';
      spinStyle.innerText = `
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `;
      document.head.appendChild(spinStyle);
    }

    setTimeout(() => {
      input.value = '';
      input.placeholder = 'ADDED TO PRIVATE CIRCLE';
      submitBtn.disabled = false;
      submitBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 16px; height: 16px;">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      `;

      setTimeout(() => {
        input.placeholder = 'Your Email Address';
        submitBtn.innerHTML = originalText;
      }, 3500);
    }, 1200);
  });
}

/* ==========================================================================
   Oudh Heritage Extraction Timeline
   ========================================================================== */
function initHeritageTimeline() {
  const steps = document.querySelectorAll('.timeline-step');
  const heritageImg = document.getElementById('heritageImg');

  if (steps.length === 0 || !heritageImg) return;

  steps.forEach(step => {
    step.addEventListener('click', () => {
      // Remove active from all steps
      steps.forEach(s => s.classList.remove('active'));

      // Add active to current step
      step.classList.add('active');

      // Update main heritage image with fade-out / fade-in
      const newImgSrc = step.getAttribute('data-image');
      if (newImgSrc && heritageImg.src.indexOf(newImgSrc) === -1) {
        heritageImg.classList.add('fade-out');

        setTimeout(() => {
          heritageImg.src = newImgSrc;
          heritageImg.classList.remove('fade-out');
        }, 300);
      }
    });
  });
}
