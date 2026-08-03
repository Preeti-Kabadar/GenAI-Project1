document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================================================================
       1. PAGE LOADER
       ========================================================================== */
    const loader = document.getElementById("loader");
    if (loader) {
        window.addEventListener("load", () => {
            setTimeout(() => {
                loader.classList.add("fade-out");
            }, 300);
        });
        
        // Fallback: hide loader if load event takes too long
        setTimeout(() => {
            if (!loader.classList.contains("fade-out")) {
                loader.classList.add("fade-out");
            }
        }, 3000);
    }

    /* ==========================================================================
       2. MOBILE DRAWER NAVIGATION
       ========================================================================== */
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");
    const mobileLinks = document.querySelectorAll(".mobile-nav-links a");

    const toggleDrawer = () => {
        hamburgerBtn.classList.toggle("active");
        mobileDrawer.classList.toggle("active");
        
        // Prevent body scrolling when drawer is open
        if (mobileDrawer.classList.contains("active")) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    };

    if (hamburgerBtn && mobileDrawer) {
        hamburgerBtn.addEventListener("click", toggleDrawer);
    }

    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (mobileDrawer.classList.contains("active")) {
                toggleDrawer();
            }
        });
    });

    /* ==========================================================================
       3. HERO AUTO-TYPING EFFECT
       ========================================================================== */
    const typingElement = document.getElementById("typing-text");
    if (typingElement) {
        const phrases = [
            "BCA Student",
            "Java Full Stack Developer",
            "AI Enthusiast",
            "Aspiring Government Officer"
        ];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        const type = () => {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                // Delete characters
                typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50; // Deleting is faster
            } else {
                // Type characters
                typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100;
            }

            // Word completed
            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                typeSpeed = 1500; // Pause at full word
            } 
            // Word deleted completely
            else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 400; // Pause before typing next word
            }

            setTimeout(type, typeSpeed);
        };

        // Start typing loop
        setTimeout(type, 800);
    }

    /* ==========================================================================
       4. SCROLL EVENTS (STICKY HEADER & SCROLL TO TOP)
       ========================================================================== */
    const header = document.querySelector(".site-header");
    const scrollToTopBtn = document.getElementById("scrollToTopBtn");

    window.addEventListener("scroll", () => {
        const scrollPos = window.scrollY;

        // Sticky Header
        if (header) {
            if (scrollPos > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }

        // Scroll to Top Button Visibility
        if (scrollToTopBtn) {
            if (scrollPos > 400) {
                scrollToTopBtn.classList.add("show");
            } else {
                scrollToTopBtn.classList.remove("show");
            }
        }
    });

    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    /* ==========================================================================
       5. SMOOTH NAVIGATION SCROLLING & ACTIVE SCROLL-SPY (SCROLLSPY)
       ========================================================================== */
    const navLinks = document.querySelectorAll(".nav-links a, .mobile-nav-links a");
    const sections = document.querySelectorAll(".scroll-section");

    // Smooth scroll intercept
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            const href = link.getAttribute("href");
            
            // Check if it is a hash anchor linking on the current page
            if (href.startsWith("/#") || href.startsWith("#")) {
                const targetId = href.replace("/#", "").replace("#", "");
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    e.preventDefault();
                    
                    const offsetTop = targetSection.getBoundingClientRect().top + window.scrollY - 80;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // ScrollSpy Highlight active page sections
    const scrollSpy = () => {
        const scrollPosition = window.scrollY + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    const href = link.getAttribute("href");
                    if (href === `#${sectionId}` || href === `/#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    };

    if (sections.length > 0) {
        window.addEventListener("scroll", scrollSpy);
        window.addEventListener("load", scrollSpy);
    }

    /* ==========================================================================
       6. SCROLL REVEAL (FADE-IN ANIMATION)
       ========================================================================== */
    const revealItems = document.querySelectorAll(".reveal");
    
    if (revealItems.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const item = entry.target;
                    const delay = Number(item.dataset.revealDelay || 0);
                    setTimeout(() => {
                        item.classList.add("visible");
                    }, delay);
                    revealObserver.unobserve(item);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        });

        revealItems.forEach(item => revealObserver.observe(item));
    }

    /* ==========================================================================
       7. PROJECT FILTER ANIMATION
       ========================================================================== */
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Toggle active state on buttons
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const filterValue = button.dataset.filter;

            projectCards.forEach(card => {
                const cardCategories = card.dataset.category.split(" ");
                
                if (filterValue === "all" || cardCategories.includes(filterValue)) {
                    card.classList.remove("hidden");
                    
                    // Trigger tiny scale-up animation
                    card.style.animation = "none";
                    setTimeout(() => {
                        card.style.animation = "cardFadeIn 0.4s ease forwards";
                    }, 10);
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });

    /* ==========================================================================
       8. CONTACT FORM VALIDATION & REST API SUBMISSION
       ========================================================================== */
    const contactForm = document.querySelector("#contactForm");
    const formAlert = document.querySelector("#formAlert");
    const submitBtn = document.querySelector("#submitBtn");

    if (contactForm && formAlert && submitBtn) {
        contactForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            
            // Clear alerts
            formAlert.textContent = "";
            formAlert.className = "alert-box";
            
            // Client side validation
            const name = contactForm.name.value.trim();
            const email = contactForm.email.value.trim();
            const subject = contactForm.subject.value.trim();
            const message = contactForm.message.value.trim();

            if (!name || !email || !subject || !message) {
                showFormAlert("Please fill in all fields.", "error");
                return;
            }

            if (!validateEmail(email)) {
                showFormAlert("Please provide a valid email address.", "error");
                return;
            }

            // Set Loading state
            submitBtn.classList.add("loading");
            submitBtn.disabled = true;

            const formData = { name, email, subject, message };

            try {
                const response = await fetch("/api/contact", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                });

                const payload = await response.json();
                
                if (!response.ok) {
                    throw new Error(payload.message || "An error occurred while sending your message.");
                }

                // Success
                showFormAlert(payload.message || "Message sent successfully!", "success");
                contactForm.reset();
            } catch (error) {
                // Error
                showFormAlert(error.message, "error");
            } finally {
                // Reset loading state
                submitBtn.classList.remove("loading");
                submitBtn.disabled = false;
            }
        });
    }

    // Helper functions
    const showFormAlert = (text, type) => {
        formAlert.textContent = text;
        formAlert.className = `alert-box ${type}`;
        
        // Auto scroll to alert
        formAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };

    const validateEmail = (email) => {
        const re = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return re.test(email);
    };
});

/* CSS Animation keyframe triggers written dynamically via JS if needed */
const styleSheet = document.createElement("style");
styleSheet.textContent = `
@keyframes cardFadeIn {
    from {
        opacity: 0;
        transform: scale(0.92) translateY(10px);
    }
    to {
        opacity: 1;
        transform: scale(1) translateY(0);
    }
}
`;
document.head.appendChild(styleSheet);
