// ===========================
// Mobile JavaScript for Deal Flow
// ===========================

document.addEventListener('DOMContentLoaded', function() {

    // ===========================
    // Mobile Sidebar Menu Toggle
    // ===========================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileSidebar = document.getElementById('mobile-sidebar');
    const sidebarOverlay = document.getElementById('mobile-sidebar-overlay');
    const sidebarCloseBtn = document.getElementById('sidebar-close-btn');

    // Function to open sidebar
    function openSidebar() {
        mobileSidebar.classList.add('active');
        sidebarOverlay.classList.add('active');
        mobileMenuBtn.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent body scroll
    }

    // Function to close sidebar
    function closeSidebar() {
        mobileSidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        document.body.style.overflow = ''; // Restore body scroll
    }

    // Open sidebar when hamburger button is clicked
    mobileMenuBtn.addEventListener('click', function() {
        if (mobileSidebar.classList.contains('active')) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    // Close sidebar when close button is clicked
    sidebarCloseBtn.addEventListener('click', closeSidebar);

    // Close sidebar when overlay is clicked
    sidebarOverlay.addEventListener('click', closeSidebar);

    // Close sidebar when clicking on a navigation link
    const sidebarLinks = mobileSidebar.querySelectorAll('.sidebar-link, .sidebar-cta-btn');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', closeSidebar);
    });

    // ===========================
    // Smooth Scroll for Anchor Links
    // ===========================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = document.querySelector('.mobile-navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===========================
    // FAQ Accordion
    // ===========================
    const faqItems = document.querySelectorAll('.faq-item-mobile');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question-mobile');

        question.addEventListener('click', function() {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // ===========================
    // Contact Form Handling
    // ===========================
    const contactForm = document.getElementById('contact-form-mobile');
    const successMessage = document.getElementById('success-message-mobile');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                company: document.getElementById('company').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };

            // Here you would typically send the data to a server
            // For now, we'll just show the success message
            console.log('Form submitted:', formData);

            // Hide form and show success message
            contactForm.style.display = 'none';
            successMessage.classList.remove('hidden');

            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Optional: Reset after 5 seconds
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'grid';
                successMessage.classList.add('hidden');
            }, 5000);
        });
    }

    // ===========================
    // Navbar Scroll Effect
    // ===========================
    const navbar = document.querySelector('.mobile-navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 8px 20px rgba(15, 23, 42, 0.1)';
        } else {
            navbar.style.boxShadow = '0 4px 12px rgba(15, 23, 42, 0.05)';
        }

        lastScroll = currentScroll;
    });

    // ===========================
    // Touch Feedback Enhancement
    // ===========================
    const touchElements = document.querySelectorAll('a, button, .solution-card, .benefit-card-mobile, .problem-card, .method-step-mobile');

    touchElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.opacity = '0.8';
        });

        element.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.opacity = '1';
            }, 100);
        });

        element.addEventListener('touchcancel', function() {
            this.style.opacity = '1';
        });
    });

    // ===========================
    // Viewport Height Fix for Mobile Browsers
    // ===========================
    function setVH() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }

    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', setVH);

    // ===========================
    // Prevent Zoom on Input Focus (iOS)
    // ===========================
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            document.querySelector('meta[name=viewport]').setAttribute('content',
                'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0');
        });

        input.addEventListener('blur', function() {
            document.querySelector('meta[name=viewport]').setAttribute('content',
                'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes');
        });
    });

    // ===========================
    // Lazy Loading Images (if needed)
    // ===========================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ===========================
    // Performance: Passive Event Listeners
    // ===========================
    window.addEventListener('scroll', function() {
        // Scroll animations would go here
    }, { passive: true });

    window.addEventListener('touchstart', function() {
        // Touch interactions
    }, { passive: true });

    // ===========================
    // Analytics Event Tracking (placeholder)
    // ===========================
    function trackEvent(category, action, label) {
        console.log('Event tracked:', category, action, label);
        // Integrate with Google Analytics or your analytics platform
        // Example: gtag('event', action, { 'event_category': category, 'event_label': label });
    }

    // Track CTA clicks
    document.querySelectorAll('.hero-cta, .menu-cta, .submit-btn-mobile').forEach(button => {
        button.addEventListener('click', function() {
            trackEvent('CTA', 'click', this.textContent.trim());
        });
    });

    // Track WhatsApp button
    const whatsappBtn = document.querySelector('.whatsapp-float-mobile');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function() {
            trackEvent('Contact', 'whatsapp_click', 'floating_button');
        });
    }

    // ===========================
    // Online/Offline Status
    // ===========================
    window.addEventListener('online', function() {
        console.log('Connection restored');
    });

    window.addEventListener('offline', function() {
        console.log('Connection lost');
        // You could show a notification to the user
    });

    // ===========================
    // Console Welcome Message
    // ===========================
    console.log('%c👋 Welcome to Deal Flow Mobile!', 'color: #2563eb; font-size: 16px; font-weight: bold;');
    console.log('%cOptimized for mobile devices', 'color: #6b7280; font-size: 12px;');
});

// ===========================
// Service Worker Registration (for PWA capabilities)
// ===========================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment when you have a service worker file
        // navigator.serviceWorker.register('/sw.js').then(function(registration) {
        //     console.log('Service Worker registered:', registration);
        // }).catch(function(error) {
        //     console.log('Service Worker registration failed:', error);
        // });
    });
}
