gsap.registerPlugin(ScrollTrigger);

// 1. Mouse Follower
const initCursor = () => {
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');
    window.addEventListener('mousemove', (e) => {
        gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0 });
        gsap.to(outline, { x: e.clientX, y: e.clientY, duration: 0.4, ease: "power2.out" });
    });
};

// 2. Navigation & Mobile Menu
const initNav = () => {
    const mobileMenu = document.querySelector('#mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('is-active');
        navLinks.classList.toggle('active');
    });

    window.addEventListener('scroll', () => {
        const nav = document.querySelector('#main-nav');
        const logo = document.querySelector('.main-logo');
        if (window.scrollY > 80) {
            nav.style.height = "70px";
            nav.style.background = "rgba(10, 10, 10, 0.98)";
            logo.style.height = "35px";
        } else {
            nav.style.height = "90px";
            nav.style.background = "rgba(10, 10, 10, 0.8)";
            logo.style.height = "50px";
        }
    });

    gsap.from(".nav-links li, .logo-link", {
        y: -50, opacity: 0, duration: 1, stagger: 0.1, ease: "back.out(1.7)"
    });
};

// 3. Hero Slider Logic
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.nav-dot');

function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');

    const tl = gsap.timeline();
    tl.fromTo(slides[currentSlide].querySelector('.hero-title'), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 })
      .fromTo(slides[currentSlide].querySelector('.hero-subtitle'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.4")
      .fromTo(slides[currentSlide].querySelector('.hero-btns'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.4");
}

const initCinematicAbout = () => {
    // 1. Kinetic Text Reveal on Scroll
    gsap.from(".word", {
        scrollTrigger: {
            trigger: ".about-cinematic",
            start: "top 70%",
            end: "bottom 20%",
            scrub: 1
        },
        x: -100,
        opacity: 0,
        stagger: 0.2,
        ease: "power4.out"
    });

    // 2. Background Orbit Animation
    gsap.to(".orbit-circle:nth-child(2)", {
        rotation: 360,
        duration: 25,
        repeat: -1,
        ease: "none"
    });

    // 3. Cursor Lens Effect over Philosophy Box
    const philosophyBox = document.querySelector('.philosophy-box');
    const cursorOutline = document.querySelector('.cursor-outline');

    philosophyBox.addEventListener('mouseenter', () => {
        cursorOutline.classList.add('lens-mode');
        gsap.to(cursorOutline, { 
            scale: 2.5, 
            duration: 0.4, 
            ease: "power2.out" 
        });
    });

    philosophyBox.addEventListener('mouseleave', () => {
        cursorOutline.classList.remove('lens-mode');
        gsap.to(cursorOutline, { 
            scale: 1, 
            duration: 0.4, 
            ease: "power2.out" 
        });
    });
};

window.addEventListener('load', initCinematicAbout);

// 4. Services Section Animation (CONSOLIDATED)
const initServices = () => {
    // Set initial states
    gsap.set(".reveal-header, .reveal-subtext", { y: 30, autoAlpha: 0 });
    gsap.set(".service-card", { y: 60, autoAlpha: 0 });

    // Header Reveal
    gsap.timeline({
        scrollTrigger: {
            trigger: ".section-header",
            start: "top 85%",
        }
    })
    .to(".reveal-header", { autoAlpha: 1, y: 0, duration: 1 })
    .to(".reveal-subtext", { autoAlpha: 1, y: 0, duration: 1 }, "-=0.6");

    // Cards Batch Reveal
    ScrollTrigger.batch(".service-card", {
        start: "top 90%",
        onEnter: batch => gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            stagger: 0.15,
            duration: 1,
            ease: "power4.out"
        }),
        once: true
    });

    // Card Glow Interaction
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--x', `${e.clientX - rect.left}px`);
            card.style.setProperty('--y', `${e.clientY - rect.top}px`);
        });
    });
};

// Initialize All
window.addEventListener('load', () => {
    initCursor();
    initNav();
    initServices();
    goToSlide(0);
    setInterval(() => {
        let next = (currentSlide + 1) % slides.length;
        goToSlide(next);
    }, 6000);
});

const initBentoEffects = () => {
    const items = document.querySelectorAll('.bento-item');
    
    items.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            gsap.to(item, {
                rotationY: x * 5,
                rotationX: -y * 5,
                transformPerspective: 1000,
                duration: 0.4
            });
        });

        item.addEventListener('mouseleave', () => {
            gsap.to(item, { rotationY: 0, rotationX: 0, duration: 0.6 });
        });
    });
};

const initAdvancedTestimonials = () => {
    const testimonialItems = document.querySelectorAll('.testimonial-item');
    const dotNavigation = document.querySelector('.dot-navigation');
    const prevBtn = document.querySelector('#prev-testimonial');
    const nextBtn = document.querySelector('#next-testimonial');
    let currentIndex = 0;
    let autoSlideInterval;

    // Create navigation dots
    testimonialItems.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        dot.addEventListener('click', () => goToSlide(index));
        dotNavigation.appendChild(dot);
    });
    const dots = document.querySelectorAll('.dot');

    const updateCarousel = () => {
        testimonialItems.forEach((item, i) => {
            item.classList.remove('active', 'prev', 'next');
            dots[i].classList.remove('active');

            if (i === currentIndex) {
                item.classList.add('active');
                dots[i].classList.add('active');
            } else if (i === (currentIndex - 1 + testimonialItems.length) % testimonialItems.length) {
                item.classList.add('prev');
            } else if (i === (currentIndex + 1) % testimonialItems.length) {
                item.classList.add('next');
            }
            // All other items remain hidden by default CSS (opacity: 0, visibility: hidden)
        });
    };

    const goToSlide = (index) => {
        currentIndex = index;
        updateCarousel();
        resetAutoSlide();
    };

    const nextSlide = () => {
        currentIndex = (currentIndex + 1) % testimonialItems.length;
        updateCarousel();
    };

    const prevSlide = () => {
        currentIndex = (currentIndex - 1 + testimonialItems.length) % testimonialItems.length;
        updateCarousel();
    };

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Mouse-Follow Glow for Testimonial Cards
    testimonialItems.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--x', `${e.clientX - rect.left}px`);
            card.style.setProperty('--y', `${e.clientY - rect.top}px`);
        });
    });

    // Auto-slide functionality
    const startAutoSlide = () => {
        autoSlideInterval = setInterval(nextSlide, 7000); // Change slide every 7 seconds
    };

    const resetAutoSlide = () => {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    };

    // Initial load
    updateCarousel();
    startAutoSlide();
};

// Ensure this is called on window load
window.addEventListener('load', () => {
    // ... other initializations
    initAdvancedTestimonials();
});

const initPremiumFooter = () => {
    // Reveal the big title and contact button with a stagger
    gsap.from(".footer-big-title, .footer-contact-wrap", {
        scrollTrigger: {
            trigger: ".footer-upper",
            start: "top 90%",
        },
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.3, // Slightly more stagger for a smoother feel
        ease: "power3.out"
    });

    // Staggered reveal for columns
    gsap.from(".footer-col", {
        scrollTrigger: {
            trigger: ".footer-main-grid",
            start: "top 90%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
    });
};

// Add to your window load
window.addEventListener('load', initPremiumFooter);