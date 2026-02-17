/**
 * SMA AL-MANAR CIBARUSAH - Main JavaScript
 * Handles mobile menu, sticky header, smooth scroll, and interactions
 */

document.addEventListener("DOMContentLoaded", function () {
    // ============================================
    // Mobile Menu Toggle
    // ============================================
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", function () {
            const isExpanded = this.getAttribute("aria-expanded") === "true";

            // Toggle menu visibility
            mobileMenu.classList.toggle("hidden");

            // Update ARIA attribute
            this.setAttribute("aria-expanded", !isExpanded);

            // Prevent body scroll when menu is open
            document.body.style.overflow = !isExpanded ? "hidden" : "";
        });

        // Close mobile menu when clicking on a link
        const mobileMenuLinks = mobileMenu.querySelectorAll("a");
        mobileMenuLinks.forEach((link) => {
            link.addEventListener("click", function () {
                mobileMenu.classList.add("hidden");
                mobileMenuBtn.setAttribute("aria-expanded", "false");
                document.body.style.overflow = "";
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener("click", function (event) {
            if (!mobileMenuBtn.contains(event.target) && !mobileMenu.contains(event.target)) {
                if (!mobileMenu.classList.contains("hidden")) {
                    mobileMenu.classList.add("hidden");
                    mobileMenuBtn.setAttribute("aria-expanded", "false");
                    document.body.style.overflow = "";
                }
            }
        });
    }

    // ============================================
    // Sticky Header with Backdrop Blur
    // ============================================
    const header = document.getElementById("header");
    let lastScrollY = window.scrollY;
    let ticking = false;
    let isHeaderVisible = true;

    function updateHeader() {
        const currentScrollY = window.scrollY;

        // Add/remove scrolled class based on scroll position
        if (currentScrollY > 20) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        // Hide/show header based on scroll direction (for better UX)
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            // Scrolling down - hide header
            if (isHeaderVisible) {
                header.style.transform = "translateY(-100%)";
                isHeaderVisible = false;
            }
        } else {
            // Scrolling up - show header
            if (!isHeaderVisible) {
                header.style.transform = "translateY(0)";
                isHeaderVisible = true;
            }
        }

        lastScrollY = currentScrollY;
        ticking = false;
    }

    window.addEventListener(
        "scroll",
        function () {
            if (!ticking) {
                window.requestAnimationFrame(updateHeader);
                ticking = true;
            }
        },
        { passive: true },
    );

    // ============================================
    // Smooth Scroll for Anchor Links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
            const href = this.getAttribute("href");

            // Skip if it's just "#"
            if (href === "#") return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                // Calculate header height for offset
                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth",
                });

                // Update focus for accessibility
                target.setAttribute("tabindex", "-1");
                target.focus();
            }
        });
    });

    // ============================================
    // Intersection Observer for Scroll Animations
    // ============================================
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Optional: Stop observing once animated
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements with .reveal class
    const revealElements = document.querySelectorAll(".reveal");
    revealElements.forEach((el) => observer.observe(el));

    // ============================================
    // Lazy Loading Images
    // ============================================
    if ("loading" in HTMLImageElement.prototype) {
        // Browser supports native lazy loading
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach((img) => {
            img.addEventListener("load", function () {
                this.classList.add("loaded");
            });
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');

        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src;
                    img.classList.add("loaded");
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach((img) => imageObserver.observe(img));
    }

    // ============================================
    // Keyboard Navigation
    // ============================================
    // Handle Escape key to close mobile menu
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            if (!mobileMenu.classList.contains("hidden")) {
                mobileMenu.classList.add("hidden");
                mobileMenuBtn.setAttribute("aria-expanded", "false");
                document.body.style.overflow = "";
                mobileMenuBtn.focus();
            }
        }
    });

    // ============================================
    // Active Navigation Link Highlight
    // ============================================
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    function highlightNavLink() {
        const scrollY = window.pageYOffset;

        sections.forEach((section) => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute("id");

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach((link) => {
                    link.classList.remove("text-primary");
                    if (link.getAttribute("href") === `#${sectionId}`) {
                        link.classList.add("text-primary");
                    }
                });
            }
        });
    }

    window.addEventListener("scroll", highlightNavLink, { passive: true });

    // ============================================
    // Stats Counter Animation
    // ============================================
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);

        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start) + "+";
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + "+";
            }
        }

        updateCounter();
    }

    // Trigger counter animation when stats section is visible
    const statsSection = document.getElementById("stats");
    if (statsSection) {
        const statsObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const statValues = statsSection.querySelectorAll('[data-cms-field^="stat_"][data-cms-field$="_value"]');
                        statValues.forEach((stat) => {
                            const text = stat.textContent;
                            const number = parseInt(text.replace(/\D/g, ""));
                            if (!isNaN(number)) {
                                animateCounter(stat, number);
                            }
                        });
                        statsObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 },
        );

        statsObserver.observe(statsSection);
    }

    // ============================================
    // Form Validation (for future use)
    // ============================================
    function validateForm(form) {
        const inputs = form.querySelectorAll("input, textarea, select");
        let isValid = true;

        inputs.forEach((input) => {
            if (input.hasAttribute("required") && !input.value.trim()) {
                isValid = false;
                input.classList.add("border-red-500");
            } else {
                input.classList.remove("border-red-500");
            }
        });

        return isValid;
    }

    // ============================================
    // Console Message
    // ============================================
    console.log("%c SMA AL-MANAR CIBARUSAH ", "background: #047857; color: white; padding: 5px 10px; border-radius: 3px;");
    console.log("%c Website Redesign Prototype ", "background: #D97706; color: white; padding: 5px 10px; border-radius: 3px;");
    console.log("Built with Tailwind CSS");
});

// ============================================
// Polyfill for smooth scroll (older browsers)
// ============================================
if (!("scrollBehavior" in document.documentElement.style)) {
    document.querySelector("html").style.scrollBehavior = "smooth";
}
