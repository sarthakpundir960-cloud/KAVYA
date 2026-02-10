// KAVYA International - Main JavaScript

// Initialize when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Remove preloader after page load
    window.addEventListener('load', function() {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            setTimeout(function() {
                preloader.classList.add('opacity-0');
                setTimeout(function() {
                    preloader.style.display = 'none';
                }, 500);
            }, 800);
        }
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('btn-mobile');
    const mobileMenu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('icon-open');
    const iconClose = document.getElementById('icon-close');

    if (mobileMenuBtn && mobileMenu && iconOpen && iconClose) {
        mobileMenuBtn.addEventListener('click', function() {
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'true');
                iconOpen.classList.add('hidden');
                iconClose.classList.remove('hidden');
            } else {
                mobileMenu.classList.add('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                iconOpen.classList.remove('hidden');
                iconClose.classList.add('hidden');
            }
        });
    }

    // Initialize testimonials carousel
    initTestimonialsCarousel();
    
    // Initialize counters
    initCounters();
    
    // Initialize back to top button
    initBackToTopButton();
    
    // Initialize contact form validation
    initContactForm();

    // Set copyright year
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Smooth scroll for internal anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for header height
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenuBtn.click();
                }
            }
        });
    });
    
    // Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });
    }
});

// Contact form validation and submission
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;
  
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form fields
    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const messageField = document.getElementById('message');
    const privacyField = document.getElementById('privacy-policy');
    
    // Basic validation
    let isValid = true;
    const errorClass = 'border-red-500';
    
    // Reset previous validation
    [nameField, emailField, messageField].forEach(field => {
      if (field) field.classList.remove(errorClass);
    });
    
    // Validate required fields
    if (!nameField || !nameField.value.trim()) {
      if (nameField) nameField.classList.add(errorClass);
      isValid = false;
    }
    
    if (!emailField || !emailField.value.trim()) {
      if (emailField) emailField.classList.add(errorClass);
      isValid = false;
    } else if (emailField && !isValidEmail(emailField.value)) {
      emailField.classList.add(errorClass);
      isValid = false;
    }
    
    if (!messageField || !messageField.value.trim()) {
      if (messageField) messageField.classList.add(errorClass);
      isValid = false;
    }
    
    if (privacyField && !privacyField.checked) {
      privacyField.parentElement.classList.add('text-red-500');
      isValid = false;
    } else if (privacyField) {
      privacyField.parentElement.classList.remove('text-red-500');
    }
    
    if (isValid) {
      // Show loading state
      const submitBtn = contactForm.querySelector('[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      
      // Simulate form submission (replace with actual API call)
      setTimeout(() => {
        // Reset form
        contactForm.reset();
        
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.className = 'bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mt-4';
        successMsg.innerHTML = '<strong>Success!</strong> Your message has been sent. We\'ll get back to you soon.';
        contactForm.appendChild(successMsg);
        
        // Reset button
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        
        // Remove success message after 5 seconds
        setTimeout(() => {
          successMsg.remove();
        }, 5000);
      }, 1500);
    }
  });
  
  // Email validation helper
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

// Testimonials carousel functionality
function initTestimonialsCarousel() {
    const slider = document.getElementById('testimonials-slider');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');
    const dots = document.querySelectorAll('.testimonial-dot');
    
    if (!slider || !prevBtn || !nextBtn) return;
    
    let currentIndex = 0;
    const slides = document.querySelectorAll('.testimonial-slide');
    const slideCount = slides.length;
    
    // Set initial position
    updateCarousel();
    
    // Event listeners
    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + slideCount) % slideCount;
        updateCarousel();
    });
    
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % slideCount;
        updateCarousel();
    });
    
    // Add dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateCarousel();
        });
    });
    
    // Auto-rotate every 5 seconds
    let interval = setInterval(() => {
        currentIndex = (currentIndex + 1) % slideCount;
        updateCarousel();
    }, 5000);
    
    // Pause auto-rotation when user interacts
    [prevBtn, nextBtn, ...dots].forEach(el => {
        el.addEventListener('mouseenter', () => clearInterval(interval));
        el.addEventListener('mouseleave', () => {
            interval = setInterval(() => {
                currentIndex = (currentIndex + 1) % slideCount;
                updateCarousel();
            }, 5000);
        });
    });
    
    function updateCarousel() {
        // Update slider position
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Update dots
        dots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('bg-blue-600');
                dot.classList.remove('bg-gray-300');
            } else {
                dot.classList.add('bg-gray-300');
                dot.classList.remove('bg-blue-600');
            }
        });
    }
}

// Counter animation
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    if (!counters.length) return;
    
    const options = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseFloat(counter.getAttribute('data-target'));
                const duration = 2000; // ms
                const step = target / (duration / 16); // 60fps
                
                let current = 0;
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        counter.textContent = Number.isInteger(target) ? target : target.toFixed(1);
                        clearInterval(timer);
                    } else {
                        counter.textContent = Number.isInteger(target) ? Math.floor(current) : current.toFixed(1);
                    }
                }, 16);
                
                observer.unobserve(counter);
            }
        });
    }, options);
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Back to top button functionality
function initBackToTopButton() {
    const backToTopButton = document.getElementById('back-to-top');
    
    if (!backToTopButton) return;
    
    // Show button when user scrolls down 300px from the top
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('opacity-100', 'visible');
            backToTopButton.classList.remove('opacity-0', 'invisible');
        } else {
            backToTopButton.classList.add('opacity-0', 'invisible');
            backToTopButton.classList.remove('opacity-100', 'visible');
        }
    });
    
    // Scroll to top when button is clicked
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Navigation functionality
function initNavigation() {
  // Mobile menu toggle
  const btnMobile = document.getElementById('btn-mobile');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('icon-open');
  const iconClose = document.getElementById('icon-close');
  
  if (btnMobile && mobileMenu && iconOpen && iconClose) {
    btnMobile.addEventListener('click', function() {
      mobileMenu.classList.toggle('hidden');
      iconOpen.classList.toggle('hidden');
      iconClose.classList.toggle('hidden');
      btnMobile.setAttribute('aria-expanded', mobileMenu.classList.contains('hidden') ? 'false' : 'true');
    });
  }
  
  // Add active class to current page in navigation
  const currentLocation = window.location.pathname;
  const navLinks = document.querySelectorAll('nav a');
  
  navLinks.forEach(link => {
    const linkPath = new URL(link.href, window.location.origin).pathname;
    if (currentLocation === linkPath || 
        (currentLocation.includes(linkPath) && linkPath !== '/')) {
      link.classList.add('active', 'text-blue-600');
      link.classList.add('header-nav-link');
    } else {
      link.classList.add('header-nav-link');
    }
  });
  
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        window.scrollTo({
          top: targetElement.offsetTop - 80, // Offset for fixed header
          behavior: 'smooth'
        });
      }
    });
  });
}

// Initialize animations
function initAnimations() {
  // Add animation classes to elements
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  animatedElements.forEach(el => {
    observer.observe(el);
  });
  
  // Hero section animations
  const heroElements = document.querySelectorAll('.hero-animate');
  heroElements.forEach((el, index) => {
    el.classList.add('animate-fade-in');
    el.style.animationDelay = `${index * 0.2}s`;
  });
}

// Initialize parallax effect
function initParallax() {
  const parallaxElements = document.querySelectorAll('.parallax-section');
  
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    parallaxElements.forEach(element => {
      const speed = element.dataset.speed || 0.5;
      element.style.backgroundPositionY = `${scrollY * speed}px`;
    });
  });
}

// Initialize carousels
function initCarousels() {
  // Testimonials carousel
  initTestimonialsCarousel();
  
  // Services carousel
  initServicesCarousel();
}

// Testimonials carousel
function initTestimonialsCarousel() {
  const container = document.getElementById('testimonials');
  if (!container) return;
  
  const testimonials = container.querySelectorAll('blockquote');
  if (testimonials.length <= 1) return;
  
  let currentIndex = 0;
  const prevBtn = document.getElementById('prevTest');
  const nextBtn = document.getElementById('nextTest');
  
  // Create indicators if they don't exist
  if (!document.querySelector('.carousel-indicators')) {
    const indicators = document.createElement('div');
    indicators.className = 'flex gap-3 mt-6 justify-center';
    
    for (let i = 0; i < testimonials.length; i++) {
      const dot = document.createElement('button');
      dot.className = i === 0 ? 'w-3 h-3 rounded-full bg-blue-600' : 'w-3 h-3 rounded-full bg-slate-300';
      dot.dataset.index = i;
      dot.addEventListener('click', () => showTestimonial(i));
      indicators.appendChild(dot);
    }
    
    container.parentNode.appendChild(indicators);
  }
  
  function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
      testimonial.classList.toggle('hidden', i !== index);
    });
    
    // Update indicators
    const dots = document.querySelectorAll('.carousel-indicators button');
    dots.forEach((dot, i) => {
      dot.className = i === index ? 'w-3 h-3 rounded-full bg-blue-600' : 'w-3 h-3 rounded-full bg-slate-300';
    });
    
    currentIndex = index;
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
      showTestimonial(currentIndex);
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % testimonials.length;
      showTestimonial(currentIndex);
    });
  }
  
  // Auto-rotate every 6 seconds
  setInterval(() => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
  }, 6000);
}

// Services carousel
function initServicesCarousel() {
  const servicesCarousel = document.querySelector('.services-carousel');
  if (!servicesCarousel) return;
  
  const carouselInner = servicesCarousel.querySelector('.carousel-inner');
  const items = servicesCarousel.querySelectorAll('.carousel-item');
  const prevBtn = servicesCarousel.querySelector('.carousel-control-prev');
  const nextBtn = servicesCarousel.querySelector('.carousel-control-next');
  const indicators = servicesCarousel.querySelectorAll('.carousel-indicator');
  
  let currentIndex = 0;
  const itemWidth = items[0].offsetWidth;
  
  function updateCarousel() {
    carouselInner.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
    
    // Update indicators
    indicators.forEach((indicator, i) => {
      indicator.classList.toggle('active', i === currentIndex);
    });
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = Math.max(0, currentIndex - 1);
      updateCarousel();
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = Math.min(items.length - 1, currentIndex + 1);
      updateCarousel();
    });
  }
  
  indicators.forEach((indicator, i) => {
    indicator.addEventListener('click', () => {
      currentIndex = i;
      updateCarousel();
    });
  });
}

// Initialize counters
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const countTo = parseInt(target.dataset.count);
        let count = 0;
        const duration = 2000; // 2 seconds
        const increment = Math.ceil(countTo / (duration / 16)); // 60fps
        
        const timer = setInterval(() => {
          count += increment;
          if (count >= countTo) {
            target.textContent = countTo;
            clearInterval(timer);
          } else {
            target.textContent = count;
          }
        }, 16);
        
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(counter => {
    observer.observe(counter);
  });
}

// Form validation and submission
function initForms() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    const inputs = form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
      // Add form-input class for styling
      input.classList.add('form-input');
      
      // Add validation feedback
      input.addEventListener('blur', function() {
        if (this.hasAttribute('required') && !this.value.trim()) {
          this.classList.add('border-red-500');
          
          // Add error message if it doesn't exist
          let errorMsg = this.nextElementSibling;
          if (!errorMsg || !errorMsg.classList.contains('error-message')) {
            errorMsg = document.createElement('p');
            errorMsg.className = 'text-red-500 text-xs mt-1 error-message';
            errorMsg.textContent = `${this.getAttribute('placeholder') || 'This field'} is required`;
            this.parentNode.insertBefore(errorMsg, this.nextSibling);
          }
        } else {
          this.classList.remove('border-red-500');
          
          // Remove error message if it exists
          const errorMsg = this.nextElementSibling;
          if (errorMsg && errorMsg.classList.contains('error-message')) {
            errorMsg.remove();
          }
        }
      });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Validate all required fields
      let isValid = true;
      const requiredInputs = form.querySelectorAll('[required]');
      
      requiredInputs.forEach(input => {
        if (!input.value.trim()) {
          input.classList.add('border-red-500');
          isValid = false;
          
          // Trigger blur event to show error message
          input.dispatchEvent(new Event('blur'));
        }
      });
      
      if (isValid) {
        // Show loading state
        const submitBtn = form.querySelector('[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
          // Reset form
          form.reset();
          
          // Show success message
          const successMsg = document.createElement('div');
          successMsg.className = 'bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mt-4';
          successMsg.innerHTML = '<strong>Success!</strong> Your message has been sent.';
          form.appendChild(successMsg);
          
          // Reset button
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          
          // Remove success message after 5 seconds
          setTimeout(() => {
            successMsg.remove();
          }, 5000);
        }, 1500);
      }
    });
  });
}

// Initialize scroll spy
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  if (!sections.length) return;
  
  window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY + 100; // Offset for fixed header
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        document.querySelector(`a[href="#${sectionId}"]`)?.classList.add('active');
      } else {
        document.querySelector(`a[href="#${sectionId}"]`)?.classList.remove('active');
      }
    });
  });
}