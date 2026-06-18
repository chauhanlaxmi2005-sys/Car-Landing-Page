// =====================================================
// GSAP ANIMATIONS
// =====================================================

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// =====================================================
// HERO SECTION ANIMATIONS
// =====================================================
function animateHero() {
    gsap.timeline()
        .from('.hero-title', {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power3.out'
        })
        .from('.hero-subtitle', {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power3.out'
        }, '-=0.7')
        .from('.btn-large', {
            duration: 1,
            scale: 0.8,
            opacity: 0,
            ease: 'back.out'
        }, '-=0.7')
        .from('.scroll-indicator', {
            duration: 1.5,
            opacity: 0,
            y: -30,
            ease: 'power2.inOut'
        }, '-=0.5');
    
    // Scroll indicator animation
    gsap.to('.wheel', {
        y: 10,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
    });
}

// =====================================================
// FEATURED SECTION ANIMATIONS
// =====================================================
function animateFeaturedSection() {
    gsap.registerPlugin(ScrollTrigger);
    
    gsap.to('.featured-image', {
        scrollTrigger: {
            trigger: '.featured-container',
            start: 'top 60%',
            end: 'bottom 40%',
            scrub: 1,
            markers: false
        },
        scale: 1.1,
        rotationY: 5,
        ease: 'power2.inOut'
    });
    
    gsap.from('.featured-content', {
        scrollTrigger: {
            trigger: '.featured-container',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        duration: 1,
        x: -100,
        opacity: 0,
        ease: 'power3.out'
    });
}

// =====================================================
// VEHICLE CARDS ANIMATION
// =====================================================
function animateVehicleCards() {
    gsap.utils.toArray('.vehicle-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            rotateX: 10,
            ease: 'back.out',
            delay: index * 0.1
        });
    });
    
    // Hover animation
    document.querySelectorAll('.vehicle-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.4,
                y: -15,
                boxShadow: '0 20px 60px rgba(0, 212, 255, 0.3)',
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.4,
                y: 0,
                boxShadow: 'none',
                ease: 'power2.out'
            });
        });
    });
}

// =====================================================
// SPEC ITEMS ANIMATION
// =====================================================
function animateSpecItems() {
    gsap.utils.toArray('.spec-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: '.specs-grid',
                start: 'top 75%',
                toggleActions: 'play none none none'
            },
            duration: 0.6,
            x: index % 2 === 0 ? -30 : 30,
            opacity: 0,
            ease: 'power3.out',
            delay: index * 0.1
        });
    });
}

// =====================================================
// CUSTOMIZER ANIMATION
// =====================================================
function animateCustomizer() {
    // Color palette animation
    gsap.from('.color-option', {
        scrollTrigger: {
            trigger: '.customizer-container',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        duration: 0.5,
        scale: 0.5,
        opacity: 0,
        ease: 'back.out',
        stagger: 0.08
    });
    
    // Image animation
    gsap.from('.customizer-image', {
        scrollTrigger: {
            trigger: '.customizer-container',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        duration: 0.8,
        scaleX: -1,
        opacity: 0,
        ease: 'power3.out'
    });
}

// =====================================================
// CONFIGURATOR ANIMATION
// =====================================================
function animateConfigurator() {
    gsap.from('.config-sidebar', {
        scrollTrigger: {
            trigger: '.configurator-container',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        duration: 0.8,
        x: -50,
        opacity: 0,
        ease: 'power3.out'
    });
    
    gsap.from('.config-content', {
        scrollTrigger: {
            trigger: '.configurator-container',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        duration: 0.8,
        scale: 0.9,
        opacity: 0,
        ease: 'power3.out',
        delay: 0.2
    });
    
    gsap.from('.config-summary', {
        scrollTrigger: {
            trigger: '.configurator-container',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        duration: 0.8,
        x: 50,
        opacity: 0,
        ease: 'power3.out'
    });
    
    // Step hover animation
    document.querySelectorAll('.step').forEach(step => {
        step.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.3,
                x: 10,
                boxShadow: '0 10px 30px rgba(0, 212, 255, 0.2)',
                ease: 'power2.out'
            });
        });
        
        step.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.3,
                x: 0,
                boxShadow: 'none',
                ease: 'power2.out'
            });
        });
    });
}

// =====================================================
// CALCULATOR SECTION ANIMATION
// =====================================================
function animateCalculator() {
    gsap.from('.calculator-form', {
        scrollTrigger: {
            trigger: '.calculator-container',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        duration: 0.8,
        x: -50,
        opacity: 0,
        ease: 'power3.out'
    });
    
    gsap.from('.result-box', {
        scrollTrigger: {
            trigger: '.calculator-container',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        duration: 0.6,
        y: 30,
        opacity: 0,
        ease: 'back.out',
        stagger: 0.15
    });
    
    // Hover glow effect
    document.querySelectorAll('.result-box').forEach(box => {
        box.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.3,
                scale: 1.05,
                boxShadow: '0 0 30px rgba(0, 212, 255, 0.4)',
                ease: 'power2.out'
            });
        });
        
        box.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.3,
                scale: 1,
                boxShadow: '0 0 15px rgba(0, 212, 255, 0.2)',
                ease: 'power2.out'
            });
        });
    });
}

// =====================================================
// DEALERS SECTION ANIMATION
// =====================================================
function animateDealers() {
    gsap.from('.dealers-map', {
        scrollTrigger: {
            trigger: '.dealers-container',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        duration: 0.8,
        x: -50,
        opacity: 0,
        ease: 'power3.out'
    });
    
    gsap.utils.toArray('.dealer-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: '.dealers-container',
                start: 'top 70%',
                toggleActions: 'play none none none'
            },
            duration: 0.6,
            y: 30,
            opacity: 0,
            ease: 'back.out',
            delay: (index % 3) * 0.1
        });
    });
    
    // Hover animation
    document.querySelectorAll('.dealer-card').forEach(card => {
        card.addEventListener('mouseenter', this, function() {
            gsap.to(this, {
                duration: 0.3,
                x: 10,
                boxShadow: '0 10px 40px rgba(0, 212, 255, 0.2)',
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.3,
                x: 0,
                boxShadow: 'none',
                ease: 'power2.out'
            });
        });
    });
}

// =====================================================
// CONTACT FORM ANIMATION
// =====================================================
function animateContactForm() {
    gsap.from('.booking-form', {
        scrollTrigger: {
            trigger: '.booking-form',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        duration: 0.8,
        y: 50,
        opacity: 0,
        scale: 0.95,
        ease: 'back.out'
    });
    
    gsap.from('.form-group', {
        scrollTrigger: {
            trigger: '.booking-form',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        duration: 0.5,
        x: -30,
        opacity: 0,
        ease: 'power3.out',
        stagger: 0.08
    });
}

// =====================================================
// BUTTON ANIMATIONS
// =====================================================
function animateButtons() {
    gsap.utils.toArray('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.3,
                scale: 1.05,
                boxShadow: '0 15px 40px rgba(0, 212, 255, 0.4)',
                ease: 'power2.out'
            });
        });
        
        btn.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.3,
                scale: 1,
                boxShadow: '0 10px 30px rgba(0, 212, 255, 0.3)',
                ease: 'power2.out'
            });
        });
    });
}

// =====================================================
// FOOTER ANIMATION
// =====================================================
function animateFooter() {
    gsap.from('.footer-section', {
        scrollTrigger: {
            trigger: '.footer',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 0.6,
        y: 30,
        opacity: 0,
        ease: 'back.out',
        stagger: 0.1
    });
}

// =====================================================
// SCROLL TRIGGER TEXT ANIMATIONS
// =====================================================
function setupScrollTriggerAnimations() {
    gsap.utils.toArray('h2').forEach(heading => {
        gsap.from(heading, {
            scrollTrigger: {
                trigger: heading,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: 'power3.out'
        });
    });
    
    gsap.utils.toArray('.section-header p').forEach(para => {
        gsap.from(para, {
            scrollTrigger: {
                trigger: para,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            duration: 0.8,
            y: 20,
            opacity: 0,
            ease: 'power3.out'
        });
    });
}

// =====================================================
// FEATURE COUNTER ANIMATION
// =====================================================
function animateCounters() {
    gsap.utils.toArray('.spec-value').forEach(counter => {
        const finalValue = parseInt(counter.textContent);
        if (!isNaN(finalValue)) {
            gsap.from(counter, {
                scrollTrigger: {
                    trigger: counter,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                duration: 2,
                innerHTML: 0,
                snap: { innerHTML: 1 },
                ease: 'power1.inOut'
            });
        }
    });
}

// =====================================================
// INITIALIZATION
// =====================================================
document.addEventListener('DOMContentLoaded', function() {
    // Run all animations
    animateHero();
    animateFeaturedSection();
    animateVehicleCards();
    animateSpecItems();
    animateCustomizer();
    animateConfigurator();
    animateCalculator();
    animateDealers();
    animateContactForm();
    animateButtons();
    animateFooter();
    setupScrollTriggerAnimations();
    animateCounters();
    
    // Refresh ScrollTrigger after a short delay
    setTimeout(() => {
        ScrollTrigger.refresh();
    }, 500);
});

// Refresh ScrollTrigger on window resize
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});

// =====================================================
// STAGGERED ANIMATION UTILITY
// =====================================================
function createStaggerAnimation(selector, options = {}) {
    const defaults = {
        duration: 0.6,
        fromVars: {
            opacity: 0,
            y: 30
        },
        ease: 'power3.out',
        stagger: 0.1
    };
    
    const config = { ...defaults, ...options };
    
    gsap.utils.toArray(selector).forEach((el, index) => {
        gsap.from(el, {
            ...config.fromVars,
            duration: config.duration,
            ease: config.ease,
            delay: index * config.stagger,
            scrollTrigger: {
                trigger: el,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    });
}

// =====================================================
// PARALLAX SCROLL ANIMATION
// =====================================================
gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray('[data-speed]').forEach(el => {
    gsap.to(el, {
        y: (i, target) => {
            return -ScrollTrigger.maxScroll(window) * parseFloat(target.dataset.speed);
        },
        ease: 'none',
        scrollTrigger: {
            trigger: el,
            scrub: true,
            markers: false
        }
    });
});
