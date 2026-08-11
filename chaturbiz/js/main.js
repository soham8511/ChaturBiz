/* ==========================================================================
   CHaturBiz Pharmaceutical Technology - Global Application Script
   Navigation, Dynamic Product Filtering, Modal Windows, B2B Forms
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileDrawer();
  initProductFilterTabs();
  initModalHandlers();
  initContactForms();
  initScrollAnimations();
});

/* ------------------------------------------------------------------------
   1. STICKY HEADER SCROLL EFFECT
   ------------------------------------------------------------------------ */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* ------------------------------------------------------------------------
   2. MOBILE NAVIGATION DRAWER
   ------------------------------------------------------------------------ */
function initMobileDrawer() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const closeBtn = document.querySelector('.mobile-close-btn');
  const drawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.drawer-overlay');

  if (!toggleBtn || !drawer || !overlay) return;

  const openDrawer = () => {
    drawer.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
}

/* ------------------------------------------------------------------------
   3. PRODUCT PORTFOLIO DYNAMIC FILTER TABS
   ------------------------------------------------------------------------ */
function initProductFilterTabs() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  if (!filterBtns.length || !productCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      productCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const tech = card.getAttribute('data-tech');

        if (filterValue === 'all' || category === filterValue || tech === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });
}

/* ------------------------------------------------------------------------
   4. MODAL POPUP HANDLERS FOR PRODUCT DETAILS & ENQUIRIES
   ------------------------------------------------------------------------ */
function initModalHandlers() {
  const modal = document.getElementById('productDetailModal');
  const closeBtn = document.querySelector('.modal-close-icon');
  const backdrop = document.querySelector('.modal-backdrop');

  if (!modal || !backdrop) return;

  window.openProductModal = (productName, category, tech, desc) => {
    document.getElementById('modalTitle').textContent = productName || 'Product Overview';
    document.getElementById('modalCategory').textContent = category || 'Dermatology';
    document.getElementById('modalTechBadge').textContent = tech || 'TRISOME';
    document.getElementById('modalDesc').textContent = desc || 'Advanced formulation supported by CHaturBiz delivery technology.';

    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
}

/* ------------------------------------------------------------------------
   5. B2B CONTACT & ENQUIRY FORM SIMULATION
   ------------------------------------------------------------------------ */
function initContactForms() {
  const forms = document.querySelectorAll('.b2b-enquiry-form');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : 'Submit Enquiry';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending Enquiry...';
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '✓ Enquiry Sent Successfully!';
          submitBtn.classList.add('btn-green');
        }

        form.reset();

        setTimeout(() => {
          if (submitBtn) {
            submitBtn.innerHTML = originalText;
            submitBtn.classList.remove('btn-green');
          }
        }, 4000);
      }, 1200);
    });
  });
}

/* ------------------------------------------------------------------------
   6. SCROLL REVEAL ANIMATIONS
   ------------------------------------------------------------------------ */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.tech-card, .app-card, .why-card, .product-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    observer.observe(el);
  });
}

// Add CSS keyframe dynamically for revealed state
const style = document.createElement('style');
style.textContent = `
  .revealed {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(style);
