/* ==========================================
   QUEUE COFFEE SHOP — INTERACTIVE SCRIPTS
   3D Scroll-Driven Effects Engine
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Loader ----
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 1500);
    });
    setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 4000);

    // ---- Custom Cursor ----
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');

    if (window.matchMedia('(pointer: fine)').matches) {
        let mouseX = 0, mouseY = 0;
        let ringX = 0, ringY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        });

        function animateRing() {
            ringX += (mouseX - ringX) * 0.12;
            ringY += (mouseY - ringY) * 0.12;
            cursorRing.style.left = ringX + 'px';
            cursorRing.style.top = ringY + 'px';
            requestAnimationFrame(animateRing);
        }
        animateRing();

        const hoverTargets = document.querySelectorAll('a, button, .menu-card, .gallery-item');
        hoverTargets.forEach(el => {
            el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
        });
    }

    // ---- Navbar Scroll Effect ----
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('.parallax-section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function handleNavScroll() {
        const scrollY = window.scrollY;
        if (scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        sections.forEach(section => {
            const top = section.offsetTop - 200;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollY >= top && scrollY < bottom) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', handleNavScroll, { passive: true });

    // ---- Mobile Menu ----
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : 'auto';
    });
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = 'auto';
        });
    });

    // ---- Hero Particles ----
    const particleContainer = document.getElementById('heroParticles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('hero-particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = (Math.random() * 3 + 1) + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = (Math.random() * 8 + 6) + 's';
        particle.style.animationDelay = (Math.random() * 5) + 's';
        particleContainer.appendChild(particle);
    }

    // =========================================
    // 3D SCROLL ENGINE
    // =========================================

    const windowH = () => window.innerHeight;

    // Utility: get element's scroll progress relative to viewport
    // Returns 0 when element top enters bottom of viewport, 1 when element top reaches top
    function getScrollProgress(el, offset = 0) {
        const rect = el.getBoundingClientRect();
        const start = windowH() - offset;
        const end = -rect.height;
        const progress = (start - rect.top) / (start - end);
        return Math.max(0, Math.min(1, progress));
    }

    // Utility: map a value from one range to another
    function mapRange(value, inMin, inMax, outMin, outMax) {
        const clamped = Math.max(inMin, Math.min(inMax, value));
        return outMin + (clamped - inMin) * (outMax - outMin) / (inMax - inMin);
    }

    // Utility: ease out quart
    function easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
    }

    // Utility: ease in out cubic
    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    // ---- 1. HERO 3D DEPTH PARALLAX ----
    const heroContent = document.querySelector('.hero-content');
    const heroBg = document.querySelector('.hero-video-bg');
    const scrollIndicator = document.querySelector('.scroll-indicator');

    function heroDepthEffect() {
        const scrollY = window.scrollY;
        const vh = windowH();
        const progress = Math.min(scrollY / (vh * 0.8), 1);

        if (heroBg) {
            // Hero video shrinks into a central diamond portal, delayed slightly so cup is visible longer
            let delayedProgress = Math.max(0, (progress - 0.2) * 1.25);
            delayedProgress = Math.min(delayedProgress, 1);
            
            const clipInset = delayedProgress * 15;
            const clipRadius = delayedProgress * 50;
            heroBg.style.clipPath = `polygon(${clipInset}% ${clipInset}%, ${100 - clipInset}% ${clipInset}%, ${100 - clipInset}% ${100 - clipInset}%, ${clipInset}% ${100 - clipInset}%)`;
            heroBg.style.borderRadius = `${clipRadius}px`;
            heroBg.style.transform = `scale(${1 - delayedProgress * 0.1})`;
        }

        if (heroContent) {
            const translateZ = -progress * 1500;
            const translateY = scrollY * 0.5;
            const rotateX = progress * 40;
            const scale = 1 - progress * 0.5;
            heroContent.style.transform = `perspective(1000px) translate3d(0, ${translateY}px, ${translateZ}px) rotateX(${rotateX}deg) scale(${scale})`;
            heroContent.style.opacity = 1 - progress * 1.5;
        }
        if (scrollIndicator) {
            scrollIndicator.style.opacity = 1 - progress * 4;
        }
    }

    // ---- AMBIENT ORBS PARALLAX ----
    const orbs = document.querySelectorAll('.orb');
    
    function ambientOrbsParallax() {
        const scrollY = window.scrollY;
        orbs.forEach((orb, i) => {
            const speedY = (i + 1) * 0.15;
            const speedX = (i % 2 === 0 ? 1 : -1) * 0.05 * (i + 1);
            const rotZ = scrollY * 0.05 * (i % 2 === 0 ? 1 : -1);
            orb.style.transform = `translate3d(${scrollY * speedX}px, ${scrollY * -speedY}px, 0) rotateZ(${rotZ}deg)`;
        });
    }

    // ---- 2. SECTION 3D POPUP REVEALS ----
    // Elements pop from scaled-down+rotated state into full view as they scroll in
    const popup3DElements = document.querySelectorAll('.popup-3d');

    function section3DPopups() {
        popup3DElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const vh = windowH();

            // Start when element enters viewport, complete when it's 30% up
            if (rect.top < vh * 1.1 && rect.bottom > 0) {
                const raw = (vh - rect.top) / (vh * 0.7);
                const progress = Math.max(0, Math.min(1, raw));
                const eased = Math.pow(progress, 3); // More aggressive easing

                const scale = 0.4 + eased * 0.6;
                const rotateX = (1 - eased) * 30;
                const rotateY = (1 - eased) * -15;
                const translateZ = (1 - eased) * -500;
                const translateY = (1 - eased) * 200;
                const opacity = Math.min(1, eased * 2);

                el.style.transform = `perspective(800px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, ${translateY}px, ${translateZ}px)`;
                el.style.opacity = opacity;
            }
        });
    }

    // ---- 3. DEEP 3D FLY-THROUGH SECTION ----
    const flySection = document.querySelector('.fly-through-section');
    const flyFrames = document.querySelectorAll('.fly-frame');
    
    function deepFlyThrough() {
        if (!flySection || flyFrames.length === 0) return;
        
        const rect = flySection.getBoundingClientRect();
        const vh = windowH();
        const scrollDistance = rect.height - vh;
        
        // Progress from 0 to 1 over the 400vh sticky duration
        let progress = -rect.top / scrollDistance;
        progress = Math.max(0, Math.min(1, progress));

        // We have 5 frames. Map progress across them.
        const frameCount = flyFrames.length;
        const phaseLength = 1 / frameCount;

        flyFrames.forEach((frame, index) => {
            // Frame's peak active time
            const centerProgress = (index * phaseLength) + (phaseLength / 2);
            // Distance from current scroll to frame's peak
            const dist = progress - centerProgress;
            
            // Normalized local time: -1 (coming), 0 (peak), 1 (passed)
            // Reduced divisor to 1.1 to make the frames appear and disappear faster, reducing overlap
            let localTime = dist / (phaseLength * 1.0);
            
            // If it's too far outside bounds, hide it completely
            if (localTime < -1 || localTime > 1) {
                frame.style.opacity = 0;
                frame.style.pointerEvents = 'none';
                return;
            }

            frame.style.pointerEvents = 'auto';

            // Calculate deep space transforms
            // Starts far back (-3000Z), comes to screen (0Z), flies past (+1500Z)
            let zPos = localTime * 2000; 
            
            // Scale and rotations
            let scale = 1 + (localTime * 0.5); 
            // Avoid scale crashing through negative
            scale = Math.max(0.1, scale);
            
            let rotateX = localTime * -8; // Tilted back when coming, forward when leaving
            let rotateY = (index % 2 === 0 ? 1 : -1) * localTime * 5;
            
            // Calculate opacity (bell curve around 0)
            // Increased the multiplier from 1.5 to 1.8 so it fades out quicker
            let opacity = 1 - Math.abs(localTime * 1.8);
            opacity = Math.max(0, opacity);

            // Invert the Z translation logic so negative time means deep space (-Z), positive time means past screen (+Z)
            // localTime goes from -1 (coming) to 0 (peak) to 1 (passed)
            zPos = localTime * 1500; // Fly through from -1500 to +1500

            frame.style.transform = `perspective(2000px) translate3d(0, 0, ${zPos}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;
            frame.style.opacity = opacity;
        });
    }

    // ---- 4. GALLERY 3D FLIP-IN ----
    const galleryItems = document.querySelectorAll('.gallery-item');

    function gallery3DFlipIn() {
        galleryItems.forEach((item, index) => {
            const rect = item.getBoundingClientRect();
            const vh = windowH();

            if (rect.top < vh * 1.05 && rect.bottom > 0) {
                const raw = (vh - rect.top) / (vh * 0.65);
                const progress = Math.max(0, Math.min(1, raw));
                const eased = Math.pow(progress, 3); // More punchy entrance

                // Alternate rotation direction for variety
                const direction = index % 2 === 0 ? 1 : -1;
                const rotateY = (1 - eased) * 60 * direction;
                const rotateX = (1 - eased) * 25;
                const translateZ = (1 - eased) * -400;
                const scale = 0.4 + eased * 0.6;
                const opacity = Math.min(1, eased * 2);

                item.style.transform = `perspective(800px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) translate3d(0, 0, ${translateZ}px) scale(${scale})`;
                item.style.opacity = opacity;
            }
        });
    }

    // ---- 5. GALLERY IMAGE HOVER PARALLAX (desktop only) ----
    if (window.matchMedia('(pointer: fine)').matches) {
        galleryItems.forEach(item => {
            const img = item.querySelector('img');
            item.addEventListener('mousemove', (e) => {
                const rect = item.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                img.style.transform = `scale(1.1) translate(${x * -10}px, ${y * -10}px)`;
            });
            item.addEventListener('mouseleave', () => {
                img.style.transform = 'scale(1)';
            });
        });
    }

    // ---- 6. DIVIDER PARALLAX ----
    const dividerBgs = document.querySelectorAll('.divider-bg');

    function dividerParallax() {
        dividerBgs.forEach(bg => {
            const rect = bg.closest('section').getBoundingClientRect();
            const vh = windowH();
            if (rect.top < vh && rect.bottom > 0) {
                const speed = parseFloat(bg.getAttribute('data-speed')) || 0.5;
                const offset = rect.top * speed;
                bg.style.transform = `translate3d(0, ${offset}px, 0)`;
            }
        });
    }

    // ---- 7. PROCESS STEPS — STAGGERED 3D POP ----
    const processSteps = document.querySelectorAll('.process-step');

    function processSteps3D() {
        processSteps.forEach((step, index) => {
            const rect = step.getBoundingClientRect();
            const vh = windowH();

            if (rect.top < vh && rect.bottom > 0) {
                const staggerDelay = index * 0.08;
                const raw = (vh - rect.top) / (vh * 0.6) - staggerDelay;
                const progress = Math.max(0, Math.min(1, raw));
                const eased = easeOutQuart(progress);

                const translateY = (1 - eased) * 150;
                const translateZ = (1 - eased) * -200;
                const rotateX = (1 - eased) * 45;
                const scale = 0.5 + eased * 0.5;

                step.style.transform = `perspective(600px) rotateX(${rotateX}deg) translate3d(0, ${translateY}px, ${translateZ}px) scale(${scale})`;
                step.style.opacity = Math.min(1, eased * 2);
            }
        });
    }

    // ---- 8. COUNTER ANIMATION ----
    const statNumbers = document.querySelectorAll('.stat-number');
    const counterTriggered = new Set();

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counterTriggered.has(entry.target)) {
                counterTriggered.add(entry.target);
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'));
                animateCounter(el, target);
            }
        });
    }, { threshold: 0.5 });
    statNumbers.forEach(el => counterObserver.observe(el));

    function animateCounter(el, target) {
        const duration = 2000;
        const start = performance.now();
        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeOutQuart(progress);
            const current = Math.floor(target * eased);
            el.textContent = target >= 1000 ? current.toLocaleString() : current;
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    // ---- 9. SECTION TITLE 3D BREATHING ----
    const sectionTitles = document.querySelectorAll('.section-title');

    function titleBreathing() {
        sectionTitles.forEach(title => {
            const rect = title.getBoundingClientRect();
            const vh = windowH();

            if (rect.top < vh && rect.bottom > 0) {
                const raw = (vh - rect.top) / (vh * 0.5);
                const progress = Math.max(0, Math.min(1, raw));
                const eased = easeOutQuart(progress);

                const scale = 0.5 + eased * 0.5;
                const translateY = (1 - eased) * 80;
                const rotateX = (1 - eased) * 25;

                title.style.transform = `perspective(600px) rotateX(${rotateX}deg) translateY(${translateY}px) scale(${scale})`;
                title.style.opacity = Math.min(1, eased * 2);
            }
        });
    }

    // ---- 10. TESTIMONIAL CARDS 3D ----
    const testimonialSection = document.querySelector('.testimonials-section');

    function testimonial3D() {
        if (!testimonialSection) return;
        const rect = testimonialSection.getBoundingClientRect();
        const vh = windowH();

        if (rect.top < vh && rect.bottom > 0) {
            const raw = (vh - rect.top) / (vh * 0.7);
            const progress = Math.max(0, Math.min(1, raw));
            const eased = easeOutQuart(progress);

            const slider = testimonialSection.querySelector('.testimonials-slider');
            if (slider) {
                const scale = 0.5 + eased * 0.5;
                const translateZ = (1 - eased) * -300;
                const rotateX = (1 - eased) * 25;
                slider.style.transform = `perspective(800px) rotateX(${rotateX}deg) translate3d(0, 0, ${translateZ}px) scale(${scale})`;
                slider.style.opacity = Math.min(1, eased * 2);
            }
        }
    }

    // ---- 11. CONTACT FORM 3D TILT REVEAL ----
    const contactForm = document.querySelector('.contact-form');

    function contactForm3D() {
        if (!contactForm) return;
        const rect = contactForm.getBoundingClientRect();
        const vh = windowH();

        if (rect.top < vh && rect.bottom > 0) {
            const raw = (vh - rect.top) / (vh * 0.7);
            const progress = Math.max(0, Math.min(1, raw));
            const eased = easeOutQuart(progress);

            const rotateY = (1 - eased) * -35;
            const rotateX = (1 - eased) * 20;
            const translateZ = (1 - eased) * -400;
            const scale = 0.5 + eased * 0.5;

            contactForm.style.transform = `perspective(800px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) translate3d(0, 0, ${translateZ}px) scale(${scale})`;
            contactForm.style.opacity = Math.min(1, eased * 2);
        }
    }

    // ---- 12. MENU CARDS 3D STACK REVEAL ----
    const menuCards = document.querySelectorAll('.menu-card');

    function menuCards3D() {
        menuCards.forEach((card, index) => {
            if (card.style.display === 'none') return;

            const rect = card.getBoundingClientRect();
            const vh = windowH();

            if (rect.top < vh * 1.2 && rect.bottom > 0) {
                const stagger = (index % 4) * 0.04; // reduced stagger slightly
                // Changed from vh * 0.25 to vh * 0.15 so they finish appearing almost instantly
                const raw = (vh - rect.top) / (vh * 0.15) - stagger;
                const progress = Math.max(0, Math.min(1, raw));
                const eased = easeOutQuart(progress);

                const translateY = (1 - eased) * 250;
                const translateZ = (1 - eased) * -600;
                const rotateX = (1 - eased) * 40;
                const scale = 0.4 + eased * 0.6;
                const opacity = Math.min(1, eased * 2.5);

                // Don't override hover transforms when fully revealed
                if (eased < 0.98) {
                    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) translate3d(0, ${translateY}px, ${translateZ}px) scale(${scale})`;
                    card.style.opacity = opacity;
                    card.dataset.scrollRevealed = 'false';
                } else {
                    if (card.dataset.scrollRevealed !== 'true') {
                        card.style.transform = '';
                        card.style.opacity = '1';
                        card.dataset.scrollRevealed = 'true';
                    }
                }
            }
        });
    }

    // ---- 13. SCROLL TEXT REVEALS ----
    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right');

    function textReveals() {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const vh = windowH();

            if (rect.top < vh * 0.9 && rect.bottom > 0) {
                const raw = (vh * 0.9 - rect.top) / (vh * 0.5);
                const progress = Math.max(0, Math.min(1, raw));
                const eased = easeOutQuart(progress);

                const isLeft = el.classList.contains('reveal-left');
                const translateX = (1 - eased) * (isLeft ? -60 : 60);
                const rotateY = (1 - eased) * (isLeft ? -8 : 8);

                el.style.transform = `perspective(1000px) rotateY(${rotateY}deg) translateX(${translateX}px)`;
                el.style.opacity = Math.min(1, eased * 1.5);
            }
        });
    }

    // ---- 14. BLOCKQUOTE POP ----
    const dividerContent = document.querySelectorAll('.divider-content');

    function blockquotePop() {
        dividerContent.forEach(content => {
            const rect = content.getBoundingClientRect();
            const vh = windowH();

            if (rect.top < vh && rect.bottom > 0) {
                const raw = (vh - rect.top) / (vh * 0.6);
                const progress = Math.max(0, Math.min(1, raw));
                const eased = easeOutQuart(progress);

                const scale = 0.4 + eased * 0.6;
                const translateZ = (1 - eased) * -300;
                const rotateX = (1 - eased) * -30;

                content.style.transform = `perspective(600px) rotateX(${rotateX}deg) translate3d(0, 0, ${translateZ}px) scale(${scale})`;
                content.style.opacity = Math.min(1, eased * 2);
            }
        });
    }

    // =========================================
    // MAIN SCROLL LOOP — single rAF for perf
    // =========================================
    let ticking = false;

    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                heroDepthEffect();
                ambientOrbsParallax();
                section3DPopups();
                deepFlyThrough();
                gallery3DFlipIn();
                dividerParallax();
                processSteps3D();
                titleBreathing();
                testimonial3D();
                contactForm3D();
                menuCards3D();
                textReveals();
                blockquotePop();
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    // Initial call
    onScroll();

    // ---- MENU CATEGORY TABS ----
    const menuTabs = document.querySelectorAll('.menu-tab');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.getAttribute('data-category');
            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            menuCards.forEach(card => {
                if (card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    // Reset 3D state for re-entry animation
                    card.dataset.scrollRevealed = 'false';
                    card.style.opacity = '0';
                    card.style.transform = 'perspective(800px) rotateX(40deg) translate3d(0, 250px, -600px) scale(0.4)';
                } else {
                    card.style.display = 'none';
                }
            });

            // Trigger re-calculation
            setTimeout(() => onScroll(), 50);
        });
    });

    // ---- 3D TILT ON MENU CARDS (hover) ----
    if (window.matchMedia('(pointer: fine)').matches) {
        menuCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                if (card.dataset.scrollRevealed !== 'true') return;
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / centerY * -6;
                const rotateY = (x - centerX) / centerX * 6;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.03)`;
            });
            card.addEventListener('mouseleave', () => {
                if (card.dataset.scrollRevealed !== 'true') return;
                card.style.transform = '';
            });
        });
    }

    // ---- TESTIMONIAL SLIDER ----
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let autoSlideInterval;

    function showSlide(index) {
        testimonialCards.forEach(c => c.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        testimonialCards[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        showSlide((currentSlide + 1) % testimonialCards.length);
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            clearInterval(autoSlideInterval);
            showSlide(parseInt(dot.getAttribute('data-index')));
            startAutoSlide();
        });
    });

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }
    startAutoSlide();

    // ---- CONTACT FORM SUBMIT ----
    const contactFormEl = document.getElementById('contactForm');
    contactFormEl.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactFormEl.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span>Reservation Sent!</span>';
        btn.style.background = '#2ecc71';
        btn.style.borderColor = '#2ecc71';
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.style.borderColor = '';
            btn.disabled = false;
            contactFormEl.reset();
        }, 3000);
    });

    // ---- SMOOTH SCROLL ----
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                const offset = navbar.offsetHeight;
                window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
            }
        });
    });
});
