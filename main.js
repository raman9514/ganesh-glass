document.addEventListener('DOMContentLoaded', () => {
  // --- Navigation & Scroll Header Behavior ---
  const header = document.getElementById('main-header');
  const logoLink = document.getElementById('logo-link');
  const navLinks = document.querySelectorAll('.nav-item-link');
  const navCta = document.getElementById('header-cta');
  const menuToggle = document.getElementById('menu-toggle');
  const toggleSpans = menuToggle.querySelectorAll('span');
  const heroSection = document.getElementById('hero');

  // Helper to toggle light/dark hero classes on header items
  const setHeaderTheme = (isLightHero) => {
    if (isLightHero) {
      header.classList.remove('opaque');
      logoLink.classList.add('light-hero');
      navLinks.forEach(link => link.classList.add('light-hero'));
      navCta.classList.add('light-hero');
      toggleSpans.forEach(span => span.classList.add('light-hero'));
    } else {
      header.classList.add('opaque');
      logoLink.classList.remove('light-hero');
      navLinks.forEach(link => link.classList.remove('light-hero'));
      navCta.classList.remove('light-hero');
      toggleSpans.forEach(span => span.classList.remove('light-hero'));
    }
  };

  // Intersection Observer for Hero Section to toggle Header theme
  if (heroSection) {
    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        // If hero is in view, we keep the header transparent with light themes
        // If hero leaves view (isIntersecting is false), we turn header opaque
        setHeaderTheme(entry.isIntersecting);
      });
    }, {
      root: null,
      threshold: 0.15 // Trigger when 15% of hero is in view
    });
    
    heroObserver.observe(heroSection);
  }

  // Active navigation link tracking via scroll
  const sections = document.querySelectorAll('section');
  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    root: null,
    threshold: 0.4 // Trigger when 40% of the section is visible
  });

  sections.forEach(section => activeObserver.observe(section));


  // --- Mobile Drawer Menu ---
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-nav-cta');

  const toggleDrawer = () => {
    menuToggle.classList.toggle('open');
    mobileDrawer.classList.toggle('open');
    drawerBackdrop.classList.toggle('active');
    
    // Prevent scrolling behind drawer
    if (mobileDrawer.classList.contains('open')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  menuToggle.addEventListener('click', toggleDrawer);
  drawerBackdrop.addEventListener('click', toggleDrawer);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Close drawer on link click
      if (mobileDrawer.classList.contains('open')) {
        toggleDrawer();
      }
    });
  });


  // --- Smooth Scroll For Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
        
        // Update URL hash without jumping
        history.pushState(null, null, targetId);
      }
    });
  });


  // --- All Categories Multi-Image Gallery Modal & Lightbox ---
  const CATEGORY_GALLERIES = [
    {
      id: 'shower-cubicle',
      index: '01',
      title: 'Shower Cubicle',
      description: '10mm–12mm toughened frameless shower enclosures with SS-304 hinges, matte black, chrome, or brushed gold hardware.',
      workType: 'glass',
      images: [
        {
          src: 'assets/images/categories/shower-cubicle-1.jpg',
          title: 'Frameless Corner Glass Shower Cubicle',
          caption: '12mm clear toughened glass with polished chrome heavy-duty hinges and vertical pull bar.'
        },
        {
          src: 'assets/images/categories/shower-cubicle-2.jpg',
          title: 'Matte Black Walk-In Shower Enclosure',
          caption: 'Minimalist fixed + swing glass enclosure with matte black clamps and floor U-channel.'
        },
        {
          src: 'assets/images/shower_enclosure.png',
          title: 'Luxury Marble Hinged Shower Cubicle',
          caption: 'Custom floor-to-ceiling tempered shower cabin engineered for modern master suites.'
        }
      ]
    },
    {
      id: 'glass-partition',
      index: '02',
      title: 'Glass Partition',
      description: 'Frameless acoustic office dividers and toughened residential glass walls engineered for light and privacy.',
      workType: 'glass',
      images: [
        {
          src: 'assets/images/categories/glass-partition-1.jpg',
          title: 'Frameless Acoustic Office Partition',
          caption: 'Floor-to-ceiling clear tempered glass conference enclosure with brushed steel patch fittings.'
        },
        {
          src: 'assets/images/categories/glass-partition-2.jpg',
          title: 'Fluted & Clear Residential Glass Divider',
          caption: 'Custom ribbed fluted glass paired with clear panels for living and dining separation.'
        },
        {
          src: 'assets/images/partition.png',
          title: 'Full-Height Architectural Grid Partition',
          caption: 'Contemporary interior glass wall with integrated hinged door and acoustic sealing.'
        }
      ]
    },
    {
      id: 'slim-profile',
      index: '03',
      title: 'Slim Profile',
      description: 'Ultra-narrow 16mm–20mm anodized aluminum profile glass systems for sleek, uninterrupted interiors.',
      workType: 'aluminum',
      images: [
        {
          src: 'assets/images/categories/slim-profile-1.jpg',
          title: 'Champagne-Bronze Slim Profile Door',
          caption: 'Ultra-thin champagne anodized aluminum vertical stiles with full-height clear glass.'
        },
        {
          src: 'assets/images/categories/slim-profile-2.jpg',
          title: 'Charcoal Slim Frame Smoked Glass',
          caption: 'Dark charcoal slim-profile aluminum framing paired with sleek grey tinted glass.'
        },
        {
          src: 'assets/images/categories/slim-sliding-2.jpg',
          title: 'Minimalist Slim Mullion System',
          caption: 'Precision-engineered slim tracks and narrow sightlines for modern luxury residences.'
        }
      ]
    },
    {
      id: 'aluminum-glazing',
      index: '04',
      title: 'Aluminum Glazing & Glass',
      description: 'Weather-tight structural curtain walls, heavy-duty thermally broken facades, and multi-story glazing.',
      workType: 'curtain-wall',
      images: [
        {
          src: 'assets/images/categories/aluminum-glazing-1.jpg',
          title: 'Commercial Curtain Wall Facade',
          caption: 'High-performance double-glazed aluminum curtain wall built for commercial towers.'
        },
        {
          src: 'assets/images/categories/aluminum-glazing-2.jpg',
          title: 'Architectural Villa Glass Glazing',
          caption: 'Charcoal powder-coated aluminum window walls and corner structural glazing.'
        },
        {
          src: 'assets/images/categories/aluminum-glazing-3.jpg',
          title: 'Double-Height Lobby Mullion Glazing',
          caption: 'High-span anodized aluminum mullion and transom facade for corporate entrances.'
        }
      ]
    },
    {
      id: 'spider-glazing',
      index: '05',
      title: 'Spider Glazing',
      description: 'Point-fixed frameless structural facades using SS-316 4-way spider brackets and tempered glass fins.',
      workType: 'curtain-wall',
      images: [
        {
          src: 'assets/images/categories/spider-glazing-1.jpg',
          title: 'Point-Fixed Atrium Glass Facade',
          caption: 'Double-height frameless corporate entrance supported by structural glass fins.'
        },
        {
          src: 'assets/images/categories/spider-glazing-2.jpg',
          title: '4-Way Stainless Steel Spider Fittings',
          caption: 'Precision-machined SS-316 spider connectors and routels for zero-mullion clarity.'
        },
        {
          src: 'assets/images/categories/spider-glazing-3.jpg',
          title: 'Frameless Spider Canopy & Entrance',
          caption: 'Integrated glass entrance doors and overhead point-fixed facade canopy.'
        }
      ]
    },
    {
      id: 'slim-sliding',
      index: '06',
      title: 'Slim Sliding & Door',
      description: 'Smooth multi-track, telescopic, and soft-close slim aluminum sliding doors for patios and interiors.',
      workType: 'aluminum',
      images: [
        {
          src: 'assets/images/categories/slim-sliding-1.jpg',
          title: 'Multi-Track Terrace Sliding Doors',
          caption: 'Ultra-slim matte black aluminum sliding glass doors opening seamlessly to outdoor decks.'
        },
        {
          src: 'assets/images/categories/slim-sliding-2.jpg',
          title: 'Telescopic Kitchen-Dining Slider',
          caption: 'Synchronized multi-panel slim glass sliding partition with concealed top track.'
        },
        {
          src: 'assets/images/sliding_doors.png',
          title: 'Poolside Slim Aluminum Sliding Door',
          caption: 'Heavy-duty acoustic double-glazed sliding system with recessed floor threshold.'
        }
      ]
    },
    {
      id: 'slim-profile-cubicle',
      index: '07',
      title: 'Slim Profile Cubicle',
      description: 'Modular slim-framed glass cabins and executive office cubicles combining acoustic comfort with modern design.',
      workType: 'aluminum',
      images: [
        {
          src: 'assets/images/categories/slim-profile-2.jpg',
          title: 'Charcoal Slim-Frame Lounge Cabin',
          caption: 'Enclosed smoked-glass cabin built with razor-thin charcoal aluminum profiles.'
        },
        {
          src: 'assets/images/categories/slim-profile-1.jpg',
          title: 'Bronze Slim-Profile Executive Cubicle',
          caption: 'Private studio enclosure featuring champagne-bronze slim frame and pivot door.'
        },
        {
          src: 'assets/images/categories/glass-partition-1.jpg',
          title: 'Corner Acoustic Glass Office Cabin',
          caption: 'L-shaped enclosed meeting cubicle engineered for contemporary workspaces.'
        }
      ]
    },
    {
      id: 'led-mirror',
      index: '08',
      title: 'LED Mirror',
      description: 'Custom backlit and edge-lit vanity mirrors with warm/cool touch dimming and anti-fog defoggers.',
      workType: 'glass',
      images: [
        {
          src: 'assets/images/categories/led-mirror-1.jpg',
          title: 'Warm Halo Backlit Oval LED Mirrors',
          caption: 'Frameless oval vanity mirrors with concealed warm-white perimeter LED glow.'
        },
        {
          src: 'assets/images/categories/led-mirror-2.jpg',
          title: 'Edge-Lit Vanity LED Mirror Strip',
          caption: 'Precision sandblasted light channel integrated on 5mm copper-free Saint-Gobain mirror.'
        }
      ]
    },
    {
      id: 'premium-mirror',
      index: '09',
      title: 'Premium Mirror',
      description: 'Architectural bronze, smoked grey, beveled geometric, and distortion-free decorative wall mirrors.',
      workType: 'glass',
      images: [
        {
          src: 'assets/images/categories/premium-mirror-1.jpg',
          title: 'Bronze Tinted Beveled Mirror Wall',
          caption: 'Floor-to-ceiling tinted bronze mirror grid expanding light and spatial depth.'
        },
        {
          src: 'assets/images/categories/premium-mirror-2.jpg',
          title: 'Architectural Grid Beveled Panelling',
          caption: 'Precision diamond-polished and beveled mirror tiles for luxury living spaces.'
        },
        {
          src: 'assets/images/categories/premium-mirror-3.jpg',
          title: 'Full-Height Luxury Living Mirror',
          caption: 'Seamless custom-sized decorative mirror installation with recessed cove reflection.'
        }
      ]
    },
    {
      id: 'stylish-partition',
      index: '10',
      title: 'Stylish Aluminum & Glass Partition',
      description: 'Bespoke designer aluminum grid, fluted, tinted, and laminated glass partitions tailored to your interiors.',
      workType: 'aluminum',
      images: [
        {
          src: 'assets/images/partition.png',
          title: 'Designer Black Grid Aluminum Partition',
          caption: 'Architectural black anodized aluminum mullion grid with hinged glass door.'
        },
        {
          src: 'assets/images/categories/glass-partition-2.jpg',
          title: 'Bronze Frame Fluted Glass Partition',
          caption: 'Alternating clear and fluted glass bays framed in sleek dark bronze aluminum.'
        },
        {
          src: 'assets/images/categories/slim-sliding-2.jpg',
          title: 'Telescopic Architectural Room Divider',
          caption: 'Stylish multi-bay slim aluminum & glass partition separating open-plan rooms.'
        }
      ]
    }
  ];

  const categoryCards = document.querySelectorAll('.category-card');
  const modalBackdrop = document.getElementById('category-modal-backdrop');
  const modalBadge = document.getElementById('category-modal-badge');
  const modalTitle = document.getElementById('category-modal-title');
  const modalDesc = document.getElementById('category-modal-desc');
  const modalTabs = document.getElementById('category-modal-tabs');
  const modalGrid = document.getElementById('category-modal-grid');
  const modalClose = document.getElementById('category-modal-close');
  const categoryQuoteBtn = document.getElementById('category-quote-btn');

  const lightbox = document.getElementById('category-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let activeCategoryObj = null;
  let activeLightboxIndex = 0;

  const renderModalTabs = (activeId) => {
    if (!modalTabs) return;
    modalTabs.innerHTML = '';
    CATEGORY_GALLERIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `category-modal-tab${cat.id === activeId ? ' active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', cat.id === activeId ? 'true' : 'false');
      btn.textContent = `${cat.index}. ${cat.title}`;
      btn.addEventListener('click', () => openCategoryModal(cat.id));
      modalTabs.appendChild(btn);

      if (cat.id === activeId) {
        requestAnimationFrame(() => {
          btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        });
      }
    });
  };

  const openLightbox = (imgIndex) => {
    if (!activeCategoryObj || !lightbox) return;
    const total = activeCategoryObj.images.length;
    activeLightboxIndex = ((imgIndex % total) + total) % total;
    const item = activeCategoryObj.images[activeLightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCaption.textContent = `${activeCategoryObj.title} — ${item.title} (${activeLightboxIndex + 1}/${total})`;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  const openCategoryModal = (categoryId) => {
    const category = CATEGORY_GALLERIES.find((c) => c.id === categoryId);
    if (!category || !modalBackdrop) return;

    activeCategoryObj = category;
    modalBadge.textContent = `Category ${category.index} of ${CATEGORY_GALLERIES.length}`;
    modalTitle.textContent = category.title;
    modalDesc.textContent = category.description;
    categoryQuoteBtn.textContent = `Get Quote for ${category.title}`;

    renderModalTabs(category.id);

    modalGrid.innerHTML = '';
    modalGrid.classList.toggle('two-items', category.images.length === 2);

    category.images.forEach((imgObj, idx) => {
      const card = document.createElement('div');
      card.className = 'category-photo-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Enlarge ${imgObj.title}`);

      card.innerHTML = `
        <div class="category-photo-thumb">
          <img src="${imgObj.src}" alt="${imgObj.title}" loading="eager">
          <span class="category-photo-zoom" aria-hidden="true">&#10530;</span>
        </div>
        <div class="category-photo-meta">
          <h4>${imgObj.title}</h4>
          <p>${imgObj.caption}</p>
        </div>
      `;

      card.addEventListener('click', () => openLightbox(idx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });

      modalGrid.appendChild(card);
    });

    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeCategoryModal = () => {
    if (!modalBackdrop) return;
    closeLightbox();
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  categoryCards.forEach((card) => {
    card.addEventListener('click', () => {
      const catId = card.getAttribute('data-category');
      openCategoryModal(catId);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeCategoryModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeCategoryModal();
      }
    });
  }

  if (categoryQuoteBtn) {
    categoryQuoteBtn.addEventListener('click', () => {
      if (!activeCategoryObj) return;
      const selectedCat = activeCategoryObj;
      closeCategoryModal();

      const inquireSection = document.getElementById('inquire');
      const workSelect = document.getElementById('contact-work');
      const messageBox = document.getElementById('contact-message');

      if (workSelect && selectedCat.workType) {
        workSelect.value = selectedCat.workType;
      }
      if (messageBox && !messageBox.value.trim()) {
        messageBox.value = `Looking for a quote for ${selectedCat.title}. Please share options and pricing.`;
      }
      if (inquireSection) {
        inquireSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => openLightbox(activeLightboxIndex - 1));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => openLightbox(activeLightboxIndex + 1));
  }
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (lightbox && lightbox.classList.contains('open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(activeLightboxIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(activeLightboxIndex + 1);
    } else if (modalBackdrop && modalBackdrop.classList.contains('open')) {
      if (e.key === 'Escape') closeCategoryModal();
    }
  });


  // --- Portfolio Carousel & Filtering System ---
  const filterTabs = document.querySelectorAll('.filter-tab');
  const portfolioCards = document.querySelectorAll('.portfolio-card');
  const track = document.getElementById('portfolio-track');
  const prevBtn = document.getElementById('portfolio-prev');
  const nextBtn = document.getElementById('portfolio-next');
  const dotsContainer = document.getElementById('portfolio-dots');
  
  let visibleCards = [];
  let currentIndex = 0;
  const gap = 24; // Width of card gaps in CSS (24px)

  const getVisibleCount = () => {
    if (window.innerWidth <= 768) return 1;
    const containerWidth = track.parentElement.offsetWidth;
    const cardWidth = visibleCards[0] ? visibleCards[0].offsetWidth : 420;
    return Math.floor(containerWidth / (cardWidth + gap)) || 1;
  };

  const slideCarousel = () => {
    visibleCards = Array.from(portfolioCards).filter(card => !card.classList.contains('hidden'));
    
    if (window.innerWidth <= 768) {
      // On mobile, let CSS horizontal layout scroll naturally
      track.style.transform = 'none';
      return;
    }
    
    const cardWidth = visibleCards[0] ? visibleCards[0].offsetWidth : 420;
    track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;
    
    // Update dots active state
    const dots = dotsContainer.querySelectorAll('.portfolio-carousel-dot');
    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
    
    // Update button states
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, visibleCards.length - visibleCount);
    
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= maxIndex;
    
    // Hide buttons entirely if all cards fit on screen
    if (visibleCards.length <= visibleCount) {
      prevBtn.style.opacity = '0';
      prevBtn.style.pointerEvents = 'none';
      nextBtn.style.opacity = '0';
      nextBtn.style.pointerEvents = 'none';
    } else {
      prevBtn.style.opacity = '';
      prevBtn.style.pointerEvents = '';
      nextBtn.style.opacity = '';
      nextBtn.style.pointerEvents = '';
    }
  };

  const generateDots = () => {
    dotsContainer.innerHTML = '';
    visibleCards = Array.from(portfolioCards).filter(card => !card.classList.contains('hidden'));
    const visibleCount = getVisibleCount();
    const dotsNum = Math.max(0, visibleCards.length - visibleCount + 1);
    
    if (dotsNum <= 1 || window.innerWidth <= 768) return; // No dots on mobile or if all fit
    
    for (let i = 0; i < dotsNum; i++) {
      const dot = document.createElement('div');
      dot.classList.add('portfolio-carousel-dot');
      if (i === currentIndex) dot.classList.add('active');
      dot.addEventListener('click', () => {
        currentIndex = i;
        slideCarousel();
      });
      dotsContainer.appendChild(dot);
    }
  };

  const filterProjects = (category) => {
    portfolioCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category');
      
      if (category === 'all' || cardCategory === category || (category === 'glass' && cardCategory.includes('glass')) || (category === 'aluminum' && cardCategory.includes('aluminum'))) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
    
    currentIndex = 0;
    generateDots();
    slideCarousel();
    
    // Reset scroll position of the viewport on mobile/tablet native scroll
    const viewport = track.parentElement;
    if (viewport) {
      viewport.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  filterTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      // Toggle active states
      filterTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      this.classList.add('active');
      this.setAttribute('aria-selected', 'true');
      
      const category = this.getAttribute('data-filter');
      filterProjects(category);
    });
  });

  // Carousel click listeners
  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        slideCarousel();
      }
    });

    nextBtn.addEventListener('click', () => {
      const visibleCount = getVisibleCount();
      const maxIndex = Math.max(0, visibleCards.length - visibleCount);
      if (currentIndex < maxIndex) {
        currentIndex++;
        slideCarousel();
      }
    });
  }

  // Update carousel on viewport resize
  window.addEventListener('resize', () => {
    currentIndex = 0;
    generateDots();
    slideCarousel();
    
    // Reset scroll position of the viewport on mobile/tablet native scroll
    const viewport = track.parentElement;
    if (viewport) {
      viewport.scrollLeft = 0;
    }
  });

  // Check URL parameters on load to auto-apply filter/inquiry details
  const handleUrlParams = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const filterParam = urlParams.get('filter');
    const inquiryParam = urlParams.get('inquiry');

    if (filterParam) {
      const targetTab = document.querySelector(`.filter-tab[data-filter="${filterParam}"]`);
      if (targetTab) {
        targetTab.click();
      }
    }

    if (inquiryParam) {
      const workSelect = document.getElementById('contact-work');
      if (workSelect) {
        workSelect.value = inquiryParam;
      }
    }
  };

  handleUrlParams();
  generateDots();
  slideCarousel();

  // Listen for hash/query changes dynamically
  window.addEventListener('popstate', handleUrlParams);


  // --- Intersection Observer for Scroll Reveals ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Stop observing once animated
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(el => revealObserver.observe(el));


  // --- Contact Form Submission ---
  const contactForm = document.getElementById('project-contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name').value;
      const phone = document.getElementById('contact-phone').value;
      const email = document.getElementById('contact-email').value;
      const service = document.getElementById('contact-work').options[document.getElementById('contact-work').selectedIndex].text;
      
      // Simulate estimator lookup / email sending
      formFeedback.style.display = 'block';
      formFeedback.style.color = 'var(--electric-blue)';
      formFeedback.innerText = 'Submitting request details...';

      setTimeout(() => {
        // Change feedback to success response
        formFeedback.innerText = `Thank you ${name}! Estimator will contact you soon for "${service}" at ${phone}.`;
        formFeedback.style.color = 'green';
        contactForm.reset();
        
        // Hide feedback after 8 seconds
        setTimeout(() => {
          formFeedback.style.display = 'none';
        }, 8000);
      }, 1500);
    });
  }
});
