/**
 * YAYASAN HARAPAN NUSANTARA - INTERACTIVE JAVASCRIPT
 * Handling Navbar scroll, Mobile menu, Gallery filter, Lightbox modal, Count-up stats, & Copy to clipboard.
 */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------
   * 1. STICKY NAVBAR & ACTIVE LINK ON SCROLL
   * -------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    // Add scrolled class when page is scrolled > 40px
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll spy for active link highlight
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  /* --------------------------------------------------
   * 2. MOBILE MENU TOGGLE
   * -------------------------------------------------- */
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinksMenu = document.getElementById('navLinks');

  if (mobileToggle && navLinksMenu) {
    mobileToggle.addEventListener('click', () => {
      navLinksMenu.classList.toggle('mobile-open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (navLinksMenu.classList.contains('mobile-open')) {
          icon.className = 'fas fa-times';
        } else {
          icon.className = 'fas fa-bars';
        }
      }
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksMenu.classList.remove('mobile-open');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      });
    });
  }

  /* --------------------------------------------------
   * 3. PROGRAM PILAR TAB SYSTEM (ABOUT SECTION)
   * -------------------------------------------------- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const activePane = document.getElementById(`tab-${targetTab}`);
      if (activePane) {
        activePane.classList.add('active');
      }
    });
  });

  /* --------------------------------------------------
   * 4. DOKUMENTASI GALLERY FILTER
   * -------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const docCards = document.querySelectorAll('.doc-card');

  if (filterBtns.length > 0 && docCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filterValue = btn.getAttribute('data-filter');

        // Update button active state
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Filter cards
        docCards.forEach(card => {
          const cardCategory = card.getAttribute('data-category');

          if (filterValue === 'all' || cardCategory === filterValue) {
            card.classList.remove('hide');
            card.style.display = 'flex';
          } else {
            card.classList.add('hide');
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* --------------------------------------------------
   * 5. INTERACTIVE LIGHTBOX MODAL FOR GALLERY
   * -------------------------------------------------- */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTag = document.getElementById('lightboxTag');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxDate = document.getElementById('lightboxDate');
  const lightboxLoc = document.getElementById('lightboxLoc');

  // Add click handlers to all zoom buttons and read more links
  const triggerElements = document.querySelectorAll('.doc-zoom-btn, .read-more-link, .doc-img');

  triggerElements.forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const card = el.closest('.doc-card');
      if (!card) return;

      const imgSrc = card.querySelector('.doc-img').getAttribute('src');
      const badge = card.querySelector('.doc-badge').textContent;
      const title = card.querySelector('.doc-title').textContent;
      const desc = card.querySelector('.doc-desc').textContent;
      const date = card.querySelector('.doc-meta span:first-child').innerText.trim();
      const location = card.querySelector('.doc-location').innerText.trim();

      lightboxImg.setAttribute('src', imgSrc);
      lightboxTag.textContent = badge;
      lightboxTitle.textContent = title;
      lightboxDesc.textContent = desc;
      lightboxDate.textContent = date;
      lightboxLoc.textContent = location;

      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
  });

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  /* --------------------------------------------------
   * 6. STATS COUNTER ANIMATION ON SCROLL
   * -------------------------------------------------- */
  const counterNumbers = document.querySelectorAll('.impact-number[data-target]');
  let animated = false;

  function startCounters() {
    counterNumbers.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const prefix = counter.getAttribute('data-prefix') || '';
      const suffix = counter.getAttribute('data-suffix') || '';
      const duration = 2000; // ms
      const stepTime = 30;
      const steps = duration / stepTime;
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = prefix + target.toLocaleString('id-ID') + suffix;
          clearInterval(timer);
        } else {
          counter.textContent = prefix + Math.floor(current).toLocaleString('id-ID') + suffix;
        }
      }, stepTime);
    });
  }

  // Intersection Observer to trigger counter when visible
  const impactSection = document.getElementById('dampak');
  if (impactSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          startCounters();
        }
      });
    }, { threshold: 0.3 });

    observer.observe(impactSection);
  }

  /* --------------------------------------------------
   * 7. COPY BANK ACCOUNT NUMBER TO CLIPBOARD
   * -------------------------------------------------- */
  const copyBtns = document.querySelectorAll('.copy-btn');

  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const numberToCopy = btn.getAttribute('data-copy');
      if (numberToCopy) {
        navigator.clipboard.writeText(numberToCopy).then(() => {
          const originalText = btn.innerHTML;
          btn.innerHTML = '<i class="fas fa-check"></i> Tersalin!';
          btn.style.backgroundColor = '#10b981';
          setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.backgroundColor = '';
          }, 2000);
        }).catch(err => {
          console.error('Gagal menyalin:', err);
        });
      }
    });
  });

});
