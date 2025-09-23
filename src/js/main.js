// Project data for modal
const projectData = [
  {
    title: "Rocket Trajectory Optimizer",
    description: "Advanced simulation system for optimizing rocket trajectories using machine learning algorithms. This project combines aerospace engineering principles with cutting-edge AI to predict and optimize flight paths for maximum efficiency and safety.",
    emoji: "🚀",
    technologies: ["Python", "TensorFlow", "Aerospace", "NumPy", "Matplotlib"],
    github: "https://github.com/anwithtelluri/rocket-optimizer",
    demo: "https://rocket-optimizer.demo.com"
  },
  {
    title: "AI Code Assistant",
    description: "Intelligent code completion and debugging tool powered by large language models. Features include real-time code suggestions, bug detection, performance optimization recommendations, and automated documentation generation.",
    emoji: "🤖",
    technologies: ["JavaScript", "Node.js", "AI/ML", "OpenAI API", "VS Code Extension"],
    github: "https://github.com/anwithtelluri/ai-code-assistant",
    demo: "https://ai-code-assistant.demo.com"
  },
  {
    title: "Data Visualization Platform",
    description: "Interactive dashboard for analyzing and visualizing large-scale datasets in real-time. Supports multiple data sources, custom chart types, and collaborative features for data scientists and analysts.",
    emoji: "📊",
    technologies: ["React", "D3.js", "WebGL", "Node.js", "MongoDB"],
    github: "https://github.com/anwithtelluri/data-viz-platform",
    demo: "https://data-viz.demo.com"
  },
  {
    title: "Research Analytics Suite",
    description: "Comprehensive tool for academic researchers to analyze and publish scientific data. Includes statistical analysis tools, publication-ready chart generation, and collaboration features.",
    emoji: "🔬",
    technologies: ["Python", "Django", "PostgreSQL", "R", "LaTeX"],
    github: "https://github.com/anwithtelluri/research-analytics",
    demo: "https://research-analytics.demo.com"
  }
];

class Website {
  constructor() {
    this.navbar = document.querySelector('.navbar');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.sections = document.querySelectorAll('section[id]');
    this.carousel = new Carousel();
    this.modal = new Modal();
    
    this.init();
  }

  init() {
    this.setupNavbar();
    this.setupSmoothScrolling();
    this.setupScrollAnimations();
    this.setupIntersectionObserver();
    
    this.carousel.init();
    this.modal.init();
    this.setupProjectCards();
  }

  setupNavbar() {
    let ticking = false;

    const updateNavbar = () => {
      const scrollY = window.scrollY;
      
      if (scrollY > 100) {
        this.navbar.classList.add('nav--compact');
      } else {
        this.navbar.classList.remove('nav--compact');
      }
      
      ticking = false;
    };

    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(updateNavbar);
        ticking = true;
      }
    };

    window.addEventListener('scroll', requestTick);
  }

  setupSmoothScrolling() {
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
          const navHeight = this.navbar.offsetHeight;
          const targetPosition = targetSection.offsetTop - navHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  setupScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in--visible');
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.section-title, .about-text, .project-card, .skill-category');
    animatedElements.forEach(el => {
      el.classList.add('fade-in');
      observer.observe(el);
    });
  }

  setupIntersectionObserver() {
    const navHeight = this.navbar.offsetHeight;
    
    const observerOptions = {
      rootMargin: `-${navHeight}px 0px -50% 0px`,
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const navLink = document.querySelector(`[data-section="${entry.target.id}"]`);
        
        if (entry.isIntersecting) {
          this.navLinks.forEach(link => link.classList.remove('active'));
          if (navLink) {
            navLink.classList.add('active');
          }
        }
      });

      const lastSection = this.sections[this.sections.length - 1];
      const lastSectionBottom = lastSection.offsetTop + lastSection.offsetHeight;
      const scrollPosition = window.scrollY + window.innerHeight;
      
      if (scrollPosition >= lastSectionBottom - 100) {
        this.navLinks.forEach(link => link.classList.remove('active'));
        const lastNavLink = document.querySelector(`[data-section="${lastSection.id}"]`);
        if (lastNavLink) {
          lastNavLink.classList.add('active');
        }
      }
    }, observerOptions);

    this.sections.forEach(section => {
      observer.observe(section);
    });
  }

  setupProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
      card.addEventListener('click', () => {
        const projectIndex = parseInt(card.dataset.project);
        this.modal.open(projectData[projectIndex]);
      });
    });
  }
}

class Carousel {
  constructor() {
    this.track = document.querySelector('.carousel-track');
    this.slides = document.querySelectorAll('.carousel-slide');
    this.prevBtn = document.querySelector('.carousel-btn-prev');
    this.nextBtn = document.querySelector('.carousel-btn-next');
    this.indicators = document.querySelectorAll('.carousel-indicator');
    this.currentSlide = 0;
    this.totalSlides = this.slides.length;
  }

  init() {
    if (!this.track || this.totalSlides === 0) return;

    this.setupEventListeners();
    this.updateCarousel();
  }

  setupEventListeners() {
    this.prevBtn.addEventListener('click', () => this.prevSlide());
    this.nextBtn.addEventListener('click', () => this.nextSlide());

    // Indicator click handlers
    this.indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => this.goToSlide(index));
    });

    this.startAutoPlay();
    
    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('mouseenter', () => this.stopAutoPlay());
    carouselContainer.addEventListener('mouseleave', () => this.startAutoPlay());

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.prevSlide();
      if (e.key === 'ArrowRight') this.nextSlide();
    });
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
    this.updateCarousel();
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
    this.updateCarousel();
  }

  goToSlide(slideIndex) {
    this.currentSlide = slideIndex;
    this.updateCarousel();
  }

  updateCarousel() {
    const translateX = -this.currentSlide * 100;
    this.track.style.transform = `translateX(${translateX}%)`;
    
    // Update indicators
    this.indicators.forEach((indicator, index) => {
      indicator.classList.toggle('active', index === this.currentSlide);
    });
  }

  startAutoPlay() {
    this.autoPlayInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
    }
  }
}

class Modal {
  constructor() {
    this.modal = document.getElementById('project-modal');
    this.overlay = document.querySelector('.modal-overlay');
    this.closeBtn = document.querySelector('.modal-close');
    this.title = document.getElementById('modal-title');
    this.description = document.querySelector('.modal-description');
    this.placeholder = document.querySelector('.modal-placeholder');
    this.tags = document.querySelector('.modal-tags');
    this.links = document.querySelectorAll('.modal-link');
  }

  init() {
    if (!this.modal) return;
    this.setupEventListeners();
  }

  setupEventListeners() {
    this.closeBtn.addEventListener('click', () => this.close());
    this.overlay.addEventListener('click', () => this.close());
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.classList.contains('modal--open')) {
        this.close();
      }
    });
  }

  open(projectData) {
    this.title.textContent = projectData.title;
    this.description.textContent = projectData.description;
    
    // Set the modal image
    const modalImg = document.getElementById('modal-img');
    const projectIndex = projectData.technologies.indexOf('Python') !== -1 ? 
      (projectData.title.includes('Rocket') ? 0 : 3) :
      (projectData.title.includes('AI') ? 1 : 2);
    modalImg.src = `assets/project${projectIndex + 1}.jpg`;
    modalImg.alt = projectData.title;
    
    this.tags.innerHTML = '';
    projectData.technologies.forEach(tech => {
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = tech;
      this.tags.appendChild(tag);
    });
    
    this.links[0].href = projectData.demo;
    this.links[1].href = projectData.github;
    
    this.modal.classList.add('modal--open');
    document.body.style.overflow = 'hidden';
    this.closeBtn.focus();
  }

  close() {
    this.modal.classList.remove('modal--open');
    document.body.style.overflow = '';
  }
}

function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

document.addEventListener('DOMContentLoaded', () => {
  new Website();
  setupScrollToTop();
});

function setupScrollToTop() {
  const scrollBtn = document.createElement('button');
  scrollBtn.innerHTML = '↑';
  scrollBtn.className = 'scroll-to-top';
  scrollBtn.setAttribute('aria-label', 'Scroll to top');
  
  Object.assign(scrollBtn.style, {
    position: 'fixed',
    bottom: '2rem',
    right: '2rem',
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    border: 'none',
    backgroundColor: '#2563eb',
    color: 'white',
    fontSize: '1.5rem',
    cursor: 'pointer',
    opacity: '0',
    transform: 'translateY(100px)',
    transition: 'all 0.3s ease',
    zIndex: '1000',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
  });
  
  document.body.appendChild(scrollBtn);
  
  const toggleScrollBtn = throttle(() => {
    if (window.scrollY > 500) {
      scrollBtn.style.opacity = '1';
      scrollBtn.style.transform = 'translateY(0)';
    } else {
      scrollBtn.style.opacity = '0';
      scrollBtn.style.transform = 'translateY(100px)';
    }
  }, 100);
  
  window.addEventListener('scroll', toggleScrollBtn);
  
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  
  scrollBtn.addEventListener('mouseenter', () => {
    scrollBtn.style.backgroundColor = '#1d4ed8';
    scrollBtn.style.transform = 'translateY(0) scale(1.1)';
  });
  
  scrollBtn.addEventListener('mouseleave', () => {
    scrollBtn.style.backgroundColor = '#2563eb';
    scrollBtn.style.transform = 'translateY(0) scale(1)';
  });
}
