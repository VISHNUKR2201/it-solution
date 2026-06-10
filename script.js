document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);
    // 1. New Preloader Logic (Expanding blue dot)
    const preloader = document.getElementById("preloader");
    const blueDot = document.querySelector(".blue-dot");

    if (preloader && blueDot) {
        // Timeline for the new preloader
        const preTl = gsap.timeline();

        window.addEventListener("load", () => {
            preTl.to(blueDot, {
                scale: 250, // Scale up massively to fill screen
                duration: 0.4,
                ease: "expo.inOut"
            })
                .to(preloader, {
                    opacity: 0,
                    duration: 0.3,
                    ease: "power2.out",
                    onComplete: () => {
                        preloader.style.display = "none";
                        startHeroAnimations();
                    }
                }, "-=0.1");
        });
    }


    // 3. GSAP animations initialization
    if (typeof CustomEase !== "undefined") {
        gsap.registerPlugin(ScrollTrigger, CustomEase);
    } else {
        gsap.registerPlugin(ScrollTrigger);
    }

    // Check if CustomEase is available
    const customEaseIn = (typeof CustomEase !== "undefined")
        ? CustomEase.create('custom-ease-in', '0.52, 0.00, 0.48, 1.00')
        : "power2.inOut";
    const fourtyFrames = 1.3333333;
    const fiftyFrames = 1.66666;
    const twoFrames = 0.666666;
    const fourFrames = 0.133333;
    const sixFrames = 0.2;

    function startHeroAnimations() {
        if (!document.querySelector("#shutter-left")) return; // Only run if shutters exist

        const tl = gsap.timeline();
        tl.to("#shutter-left", { xPercent: -100, duration: 0.4, ease: "power4.inOut" })
            .to("#shutter-right", { xPercent: 100, duration: 0.4, ease: "power4.inOut" }, "<")
            .to(["#shutter-left", "#shutter-right"], { display: "none" });

        // Fossil Museum Elements (Home Page Only)
        const btnCircle = document.querySelector('.fossil-book-circle');
        if (!btnCircle) return; // Exit if not on home page hero

        const btnText = document.querySelector('.fossil-btn-text span');
        const book = document.querySelector('.fossil-first-desc span');
        const open = document.querySelector('.fossil-second-desc span');
        const copy = document.querySelector('.fossil-copyright span');
        const scrollToRows = document.querySelectorAll('.fossil-scroll-to .fossil-scroll-row span');
        const eve = document.querySelector('#eve span');
        const ry = document.querySelector('#ry span');
        const fo = document.querySelector('#fo span');
        const ssil = document.querySelector('#ssil span');
        const tells = document.querySelector('#tells span');
        const a = document.querySelector('#a span');
        const st = document.querySelector('#st span');
        const ory = document.querySelector('#ory span');

        // Shorter durations for faster animations
        const fastForty = 0.4;
        const fastFifty = 0.6;

        tl.fromTo(btnCircle, { autoAlpha: 0, scale: 0.417 }, { autoAlpha: 1, scale: 1, duration: fastForty, ease: customEaseIn }, "-=0.1")
            .fromTo(eve, { x: '2.7rem' }, { x: '0rem', duration: fastFifty, ease: customEaseIn }, "-=0.4")
            .fromTo(book, { y: '0.5rem' }, { y: '0rem', duration: fastForty, ease: customEaseIn }, "-=0.2")
            .fromTo(fo, { x: '2.1rem' }, { x: '0rem', duration: fastFifty, ease: customEaseIn }, "-=0.2")
            .fromTo(a, { x: '-1.2rem' }, { x: '0rem', duration: fastFifty, ease: customEaseIn }, "-=0.2")
            .fromTo(ory, { x: '-3.2rem' }, { x: '0rem', duration: fastFifty, ease: customEaseIn }, "-=0.2")
            .fromTo(open, { y: '0.3rem' }, { y: '0rem', duration: fastForty, ease: customEaseIn }, "-=0.1")
            .fromTo(btnText, { y: '0.4rem' }, { y: '0rem', duration: fastForty, ease: customEaseIn }, "-=0.1")
            .fromTo(ry, { x: '-2rem' }, { x: '0rem', duration: fastFifty, ease: customEaseIn }, "-=0.1")
            .fromTo(ssil, { x: '-3.1rem' }, { x: '0rem', duration: fastFifty, ease: customEaseIn }, "-=0.1")
            .fromTo(tells, { x: '4.3rem' }, { x: '0rem', duration: fastFifty, ease: customEaseIn }, "-=0.1")
            .fromTo(st, { x: '1.9rem' }, { x: '0rem', duration: fastFifty, ease: customEaseIn }, "-=0.1")
            .fromTo(copy, { y: '0.4rem' }, { y: '0rem', duration: fastForty, ease: customEaseIn }, "-=0.1")
            .fromTo(scrollToRows, { y: '0.5rem' }, { y: '0rem', duration: fastForty, ease: customEaseIn }, "-=0.1");
    }

    // --- Global Running Number Counters ---
    const counters = document.querySelectorAll('.counter-value');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const suffix = counter.getAttribute('data-suffix') || '';
        let countObj = { val: 0 };

        gsap.to(countObj, {
            val: target,
            duration: 2.5,
            scrollTrigger: {
                trigger: counter,
                start: "top 90%",
                toggleActions: "play none none none"
            },
            ease: "power2.out",
            onUpdate: function () {
                counter.innerText = Math.ceil(countObj.val) + suffix;
            }
        });
    });

    // 4. Best IT Solution Section Animations
    gsap.from("#it-sol-content > *", {
        scrollTrigger: {
            trigger: ".it-solution-section",
            start: "top 75%",
            once: true
        },
        y: 60,
        opacity: 0,
        stagger: 0.1,
        duration: 1.2,
        ease: "power3.out"
    });

    // Skill Bars Animation
    document.querySelectorAll(".skill-fill").forEach(bar => {
        const targetWidth = bar.getAttribute("data-width");
        gsap.to(bar, {
            scrollTrigger: {
                trigger: bar,
                start: "top 90%",
                once: true
            },
            width: targetWidth,
            duration: 1.5,
            ease: "power4.out"
        });
    });

    gsap.from(".reel-img-main", {
        scrollTrigger: {
            trigger: "#it-sol-images",
            start: "top 75%",
            once: true
        },
        x: 100,
        opacity: 0,
        duration: 2,
        ease: "power4.out"
    });

    gsap.from(".reel-img-sub", {
        scrollTrigger: {
            trigger: "#it-sol-images",
            start: "top 80%",
            once: true
        },
        x: -80,
        opacity: 0,
        duration: 2,
        ease: "power4.out"
    });

    // 4.1 PREMIUM Process Section Animations (SCREENSHOT MATCH)
    const processTL = gsap.timeline({
        scrollTrigger: {
            trigger: ".process-section",
            start: "top 60%",
            once: true
        }
    });

    // 1. Header & Heading reveal
    processTL.from("#process-header > *", {
        y: 80,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: "power4.out"
    })
        // 2. White Background slide up
        .from("#process-diagram-white-bg", {
            y: 200,
            opacity: 0,
            duration: 1.5,
            ease: "expo.out"
        }, "-=0.8");

    // Process Diagram Connector Logic
    const hub = document.querySelector(".center-node-v2");
    const items = document.querySelectorAll(".process-item");
    const lines = document.querySelectorAll(".connector-line");
    const hubDots = document.querySelectorAll(".hub-indicator-dot");

    if (hub && items.length > 0) {
        // Initial state
        gsap.set(".center-node-v2", { scale: 0 });

        function updatePremiumConnectors() {
            const container = document.getElementById("process-diagram-container");
            const containerRect = container.getBoundingClientRect();

            items.forEach((item, i) => {
                const node = item.querySelector(".process-node");
                const nodeRect = node.getBoundingClientRect();
                const nodeX = (nodeRect.left + nodeRect.width / 2) - containerRect.left;
                const nodeY = (nodeRect.top + nodeRect.height / 2) - containerRect.top;

                const dot = hubDots[i];
                const dotRect = dot.getBoundingClientRect();
                const startX = (dotRect.left + dotRect.width / 2) - containerRect.left;
                const startY = (dotRect.top + dotRect.height / 2) - containerRect.top;

                const line = lines[i];
                if (line) {
                    line.setAttribute("d", `M ${startX} ${startY} L ${nodeX} ${nodeY}`);
                    const length = line.getTotalLength();
                    line.style.strokeDasharray = length;
                    if (!line.dataset.animated) {
                        line.style.strokeDashoffset = length;
                    }
                }
            });
        }

        window.addEventListener("load", updatePremiumConnectors);
        window.addEventListener("resize", updatePremiumConnectors);
        setTimeout(updatePremiumConnectors, 500);

        // Sequence
        processTL.to(".center-node-v2", {
            scale: 1,
            duration: 1.2,
            ease: "back.out(1.5)"
        }, "-=0.5")
            .add(() => {
                lines.forEach((line, i) => {
                    gsap.to(line, {
                        strokeDashoffset: 0,
                        duration: 1,
                        delay: i * 0.1,
                        onStart: () => { line.dataset.animated = "true"; }
                    });

                    const item = items[i];
                    gsap.from(item, {
                        scale: 0.5,
                        opacity: 0,
                        y: 30,
                        duration: 0.8,
                        delay: 0.2 + (i * 0.1),
                        ease: "back.out(1.2)"
                    });
                });
            }, "-=0.2");

        // Hub floating
        gsap.to(hub, {
            y: -10,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }

    // Robot hand floating (Enhanced)
    gsap.to(".floating-anim", {
        y: 20,
        x: 10,
        rotation: -40,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });



    // 5. Swiper.js Carousel (Features)
    if (document.querySelector(".mySwiper")) {
        const swiper = new Swiper(".mySwiper", {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            breakpoints: {
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 4 },
            }
        });
    }

    // 6. Staggered Entrance for Feature Slides
    gsap.set(".mySwiper", { opacity: 1 }); // Force container visibility
    gsap.from(".mySwiper .swiper-slide", {
        scrollTrigger: {
            trigger: ".mySwiper",
            start: "top 80%",
            once: true
        },
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.15,
        ease: "expo.out"
    });

    // 7. Designing for the Future Entrance (GSAP)
    gsap.from("#future-left", {
        scrollTrigger: {
            trigger: "#services",
            start: "top 70%",
        },
        x: -100,
        opacity: 0,
        duration: 2,
        ease: "power4.out"
    });

    gsap.from("#future-right > *", {
        scrollTrigger: {
            trigger: "#services",
            start: "top 70%",
        },
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 1.5,
        ease: "power3.out"
    });



    // Client Logos Entrance
    gsap.to(".client-logo-item", {
        scrollTrigger: {
            trigger: "#client-logos",
            start: "top 95%",
        },
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 1,
        ease: "back.out(1.7)"
    });

    // 8. Creative Minds Section Animations
    gsap.from("#creative-text > *", {
        scrollTrigger: {
            trigger: "#creative-text",
            start: "top 80%",
        },
        opacity: 0,
        y: 60,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out"
    });

    // Parallax and Floating for Oval Portrait Images
    gsap.to(".portrait-top", {
        scrollTrigger: {
            trigger: "#creative-images",
            start: "top 80%",
            end: "bottom 20%",
            scrub: 1.5,
        },
        y: -50,
        x: 10,
        ease: "none"
    });

    gsap.to(".portrait-bottom", {
        scrollTrigger: {
            trigger: "#creative-images",
            start: "top 80%",
            end: "bottom 20%",
            scrub: 1.5,
        },
        y: 40,
        x: -10,
        ease: "none"
    });

    // Neon Glow Animation
    gsap.to(".neon-glow-orb", {
        scrollTrigger: {
            trigger: "#creative-images",
            start: "top 90%",
            scrub: 2,
        },
        scale: 1.3,
        opacity: 0.9,
    });

    gsap.from(".feature-list-item", {
        scrollTrigger: {
            trigger: "#creative-list",
            start: "top 85%",
        },
        opacity: 0,
        x: 40,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
        clearProps: "all"
    });

    // 9. Client Thoughts (Testimonials) Swiper Initialization
    if (document.querySelector(".testimonialSwiper")) {
        const testimonialSwiper = new Swiper(".testimonialSwiper", {
            loop: true,
            effect: "fade",
            fadeEffect: {
                crossFade: true
            },
            speed: 1000,
            navigation: {
                nextEl: ".test-nav-btn.next",
                prevEl: ".test-nav-btn.prev",
            },
        });
    }

    // Testimonials GSAP Entrance
    gsap.from(".quote-circle", {
        scrollTrigger: {
            trigger: ".testimonials-section",
            start: "top 85%",
        },
        scale: 0.8,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out"
    });

    gsap.from("#testimonial-dynamic", {
        scrollTrigger: {
            trigger: ".testimonials-section",
            start: "top 85%",
        },
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out"
    });

    // 10. Our Capabilities Section (Designing for the Future Instance)
    gsap.to("#capabilities-header", {
        scrollTrigger: {
            trigger: ".capabilities-section",
            start: "top 70%",
        },
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power2.out"
    });

    gsap.from("#cap-future-left", {
        scrollTrigger: {
            trigger: "#capabilities-hub-new",
            start: "top 75%",
        },
        x: -80,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out"
    });

    gsap.from("#cap-future-right > *", {
        scrollTrigger: {
            trigger: "#capabilities-hub-new",
            start: "top 75%",
        },
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 1.2,
        ease: "power3.out"
    });



    // 11. Our Price Section JS Logic
    const pricingData = {
        essential: {
            title: "Essential",
            subtitle: "Great for Startups & Small Brands",
            price: "$49",
            features: ["5 Basic Components", "Standard Illustrations", "7-Day Delivery"]
        },
        premium: {
            title: "Premium",
            subtitle: "Perfect for Growing Businesses",
            price: "$79",
            features: ["15 Advanced Components", "Custom Illustrations", "3-Day Delivery"]
        },
        professional: {
            title: "Professional",
            subtitle: "Great for Basic ui/ux design Needs",
            price: "$100",
            features: ["100% Better Results", "Valuable Industry Insights", "Priority 24/7 Support"]
        }
    };

    const priceTabs = document.querySelectorAll('.pricing-tab');
    const tierTitle = document.getElementById('tier-title');
    const priceDisplay = document.querySelector('.pricing-card .text-6xl');
    const featureList = document.querySelector('.pricing-card ul');

    priceTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            priceTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const tier = tab.dataset.tier;
            const data = pricingData[tier];

            gsap.to(".pricing-card-container", {
                opacity: 0,
                x: 20,
                duration: 0.3,
                onComplete: () => {
                    if (tierTitle) tierTitle.innerText = data.title;
                    if (priceDisplay) priceDisplay.innerText = data.price;
                    if (featureList) featureList.innerHTML = data.features.map(f => `
                        <li class="flex items-center gap-3 text-sm font-medium text-gray-600">
                            <div class="w-2 h-2 rounded-full bg-lime-400"></div> ${f}
                        </li>
                    `).join('');

                    gsap.to(".pricing-card-container", {
                        opacity: 1,
                        x: 0,
                        duration: 0.5,
                        ease: "power2.out"
                    });
                }
            });
        });
    });



    // Pricing Section Entrance
    gsap.from(".pricing-left > *", {
        scrollTrigger: {
            trigger: ".pricing-section",
            start: "top 70%",
        },
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out"
    });

    gsap.from(".pricing-card-container", {
        scrollTrigger: {
            trigger: ".pricing-section",
            start: "top 60%",
        },
        opacity: 0,
        x: 60,
        duration: 1.5,
        ease: "power3.out"
    });

    // 12. Blog & Contact Section GSAP Animations
    gsap.from(".blog-post", {
        scrollTrigger: {
            trigger: ".blog-section",
            start: "top 70%",
        },
        opacity: 0,
        y: 60,
        duration: 1.2,
        stagger: 0.3,
        ease: "power2.out"
    });

    gsap.from(".contact-form-wrap", {
        scrollTrigger: {
            trigger: ".contact-section",
            start: "top 70%",
        },
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: "power2.out"
    });

    gsap.from(".contact-image", {
        scrollTrigger: {
            trigger: ".contact-section",
            start: "top 70%",
        },
        opacity: 0,
        x: 50,
        duration: 1.5,
        ease: "power3.out"
    });

    // 13. Our Active Members Section (Team Carousel)
    if (document.querySelector(".memberSwiper")) {
        const memberSwiper = new Swiper(".memberSwiper", {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: "#member-next",
                prevEl: "#member-prev",
            },
            breakpoints: {
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
            }
        });
    }

    // GSAP Entrance Animations for Active Members
    gsap.from("#members-header > *", {
        scrollTrigger: {
            trigger: "#portfolio",
            start: "top 75%",
        },
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out"
    });



    // 14. Navbar background change & Section Observer
    const navbar = document.getElementById("navbar");
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollTopBtn = document.getElementById('scroll-top');

    window.addEventListener("scroll", () => {
        // Navbar change
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add("bg-black/80", "backdrop-blur-md");
                navbar.classList.remove("bg-transparent");
            } else {
                navbar.classList.remove("bg-black/80", "backdrop-blur-md");
                navbar.classList.add("bg-transparent");
            }
        }

        // Scroll to Top Visibility
        if (scrollTopBtn) {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('show');
            } else {
                scrollTopBtn.classList.remove('show');
            }
        }
    });

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    // 15. Mobile Menu Toggle
    const menuTrigger = document.getElementById('menu-trigger');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMenuBtn = document.getElementById('close-menu');
    const animateLinks = mobileMenu ? mobileMenu.querySelectorAll('.mobile-nav-item, nav > a') : [];
    const closeLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];
    let menuOpen = false;

    // Initially hide the menu
    if (mobileMenu) {
        gsap.set(mobileMenu, { autoAlpha: 0, y: '-100%' });
    }

    const openMenu = () => {
        if (!mobileMenu || menuOpen) return;
        menuOpen = true;
        document.body.style.overflow = 'hidden';
        gsap.set(mobileMenu, { pointerEvents: 'auto' });
        gsap.timeline()
            .to(mobileMenu, { autoAlpha: 1, y: '0%', duration: 0.55, ease: 'power3.out' })
            .fromTo(animateLinks,
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out', clearProps: 'opacity,transform' },
                '-=0.3');
    };

    const closeMenu = () => {
        if (!mobileMenu || !menuOpen) return;
        menuOpen = false;
        document.body.style.overflow = '';
        gsap.to(mobileMenu, {
            autoAlpha: 0,
            y: '-100%',
            duration: 0.45,
            ease: 'power3.in',
            onComplete: () => gsap.set(mobileMenu, { pointerEvents: 'none' })
        });
    };

    if (menuTrigger) menuTrigger.addEventListener('click', openMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMenu);
    closeLinks.forEach(link => link.addEventListener('click', closeMenu));

    // Mobile menu dropdown toggle logic
    if (mobileMenu) {
        mobileMenu.querySelectorAll('.mobile-dropdown-btn').forEach(btn => {
            btn.addEventListener('click', function (e) {
                const parent = this.closest('.mobile-nav-item');
                if (parent) {
                    parent.classList.toggle('active');
                }
            });
        });
    }

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

    // 16. Scroll to Top Action
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 17. Footer & Newsletter Scroll Animations
    gsap.from(".newsletter-section .container > div", {
        scrollTrigger: {
            trigger: ".newsletter-section",
            start: "top 80%",
        },
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out"
    });

    gsap.from(".newsletter-section .lg\\:w-3\\/5 > *", {
        scrollTrigger: {
            trigger: ".newsletter-section",
            start: "top 80%",
        },
        x: -50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.3
    });

    gsap.from(".newsletter-img-wrap", {
        scrollTrigger: {
            trigger: ".newsletter-section",
            start: "top 80%",
        },
        scale: 0.8,
        rotate: -5,
        opacity: 0,
        duration: 1.5,
        ease: "elastic.out(1, 0.75)",
        delay: 0.5
    });

    gsap.from(".footer-premium .grid > div", {
        scrollTrigger: {
            trigger: ".footer-premium",
            start: "top 90%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power2.out"
    });

    // 18. About Page: NEW SECTIONS ANIMATIONS
    if (document.querySelector(".mission-section")) {
        // Our Mission
        gsap.from(".mission-section img", {
            scrollTrigger: {
                trigger: ".mission-section",
                start: "top 70%",
            },
            scale: 1.2,
            opacity: 0,
            duration: 1.5,
            ease: "power4.out"
        });

        gsap.from("#mission-text > *", {
            scrollTrigger: {
                trigger: "#mission-text",
                start: "top 80%",
            },
            y: 50,
            opacity: 0,
            stagger: 0.15,
            duration: 1.2,
            ease: "power3.out"
        });

        // What We Do (Capabilities Grid)
        gsap.from(".what-we-do h2, .what-we-do span", {
            scrollTrigger: {
                trigger: ".what-we-do",
                start: "top 80%",
            },
            y: 40,
            opacity: 0,
            stagger: 0.2,
            duration: 1,
            ease: "power2.out"
        });

        gsap.from("#capabilities-grid > div", {
            scrollTrigger: {
                trigger: "#capabilities-grid",
                start: "top 85%",
            },
            y: 80,
            opacity: 0,
            stagger: 0.1,
            duration: 1.2,
            ease: "expo.out"
        });

        // Why Choose Us
        gsap.from("#why-choose-content > *", {
            scrollTrigger: {
                trigger: "#why-choose-content",
                start: "top 80%",
            },
            x: -60,
            opacity: 0,
            stagger: 0.15,
            duration: 1.2,
            ease: "power4.out"
        });

        gsap.from(".why-choose-us img", {
            scrollTrigger: {
                trigger: ".why-choose-us",
                start: "top 70%",
            },
            scale: 1.3,
            rotate: 5,
            opacity: 0,
            duration: 2,
            ease: "expo.out"
        });

        gsap.from(".why-choose-us .animate-bounce-slow", {
            scrollTrigger: {
                trigger: ".why-choose-us",
                start: "top 60%",
            },
            y: 100,
            opacity: 0,
            duration: 1.5,
            delay: 0.5,
            ease: "back.out(1.7)"
        });

        // Premium CTA (About Page specific)
        gsap.from("#cta-heading", {
            scrollTrigger: {
                trigger: ".final-cta",
                start: "top 70%",
            },
            y: 100,
            opacity: 0,
            duration: 1.5,
            ease: "power4.out"
        });
    }
    // 18. About Page Specific Animations
    if (document.querySelector('.about-hero')) {
        gsap.from(".about-hero .stagger-text", {
            y: 50,
            opacity: 0,
            duration: 1.2,
            stagger: 0.2,
            ease: "power4.out"
        });



        gsap.from(".journey-section .lg\\:w-1\\/2", {
            scrollTrigger: {
                trigger: ".journey-section",
                start: "top 80%"
            },
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.3,
            ease: "power3.out"
        });

        gsap.from(".values-section .grid > div", {
            scrollTrigger: {
                trigger: ".values-section",
                start: "top 80%"
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out"
        });
    }
});
