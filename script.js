// ===========================
// Mobile Menu Toggle
// ===========================

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuOpen = document.getElementById('menu-open');
const menuClose = document.getElementById('menu-close');

mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('active');
    mobileMenuBtn.setAttribute('aria-expanded', isOpen);

    // Toggle icon
    menuOpen.classList.toggle('hidden');
    menuClose.classList.toggle('hidden');
});

// Close mobile menu when clicking on a link
const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        menuOpen.classList.remove('hidden');
        menuClose.classList.add('hidden');
    });
});

// ===========================
// Sticky Navbar on Scroll
// ===========================

const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===========================
// Smooth Scrolling for Anchor Links
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Don't prevent default for empty hash
        if (href === '#') return;

        e.preventDefault();

        const target = document.querySelector(href);
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// FAQ Accordion
// ===========================

const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const isOpen = question.getAttribute('aria-expanded') === 'true';
        const answer = question.nextElementSibling;

        // Close all other answers (optional - remove if you want multiple open)
        faqQuestions.forEach(q => {
            if (q !== question) {
                q.setAttribute('aria-expanded', 'false');
                q.nextElementSibling.classList.remove('active');
            }
        });

        // Toggle current answer
        question.setAttribute('aria-expanded', !isOpen);
        answer.classList.toggle('active');
    });
});

// ===========================
// Contact Form Submission
// ===========================

const contactForm = document.getElementById('contact-form');
const successMsg = document.getElementById('success-msg');
const contactSubmitBtn = document.getElementById('contact-submit-btn');
const formErrorMsg = document.getElementById('form-error-msg');

const successFields = {
    name: document.getElementById('success-name'),
    company: document.getElementById('success-company'),
    phone: document.getElementById('success-phone'),
    email: document.getElementById('success-email'),
    industry: document.getElementById('success-industry'),
    challenge: document.getElementById('success-challenge')
};

const CONTACT_WEBHOOK_URL = 'https://hook.eu1.make.com/abatc14rpo2oe3n4yktjjayes7wko8q0';

function normalizeIsraeliPhoneNumber(phone = '') {
    const digitsOnly = String(phone).replace(/\D/g, '');

    if (!digitsOnly) {
        return '';
    }

    if (digitsOnly.startsWith('972')) {
        return digitsOnly;
    }

    if (digitsOnly.startsWith('0')) {
        return `972${digitsOnly.slice(1)}`;
    }

    return digitsOnly;
}

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const payload = Object.fromEntries(formData.entries());
        const normalizedPhone = normalizeIsraeliPhoneNumber(payload.phone);

        payload.phone = normalizedPhone;

        if (formErrorMsg) {
            formErrorMsg.classList.add('hidden');
        }

        if (contactSubmitBtn) {
            contactSubmitBtn.disabled = true;
            contactSubmitBtn.textContent = 'שולחים פרטים...';
        }

        try {
            const response = await fetch(CONTACT_WEBHOOK_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...payload,
                    source: 'dealflow-website',
                    submitted_at: new Date().toISOString()
                })
            });

            if (!response.ok) {
                throw new Error(`Webhook request failed with status ${response.status}`);
            }

            if (successFields.name) successFields.name.textContent = payload.name || '-';
            if (successFields.company) successFields.company.textContent = payload.company || '-';
            if (successFields.phone) successFields.phone.textContent = payload.phone || '-';
            if (successFields.email) successFields.email.textContent = payload.email || '-';
            if (successFields.industry) successFields.industry.textContent = payload.industry || '-';
            if (successFields.challenge) successFields.challenge.textContent = payload.challenge || '-';

            contactForm.style.display = 'none';
            successMsg.classList.remove('hidden');
            successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
            contactForm.reset();
        } catch (error) {
            console.error('Contact form submission failed:', error);

            if (formErrorMsg) {
                formErrorMsg.classList.remove('hidden');
            }
        } finally {
            if (contactSubmitBtn) {
                contactSubmitBtn.disabled = false;
                contactSubmitBtn.textContent = 'שלחו פרטים ונחזור אליכם';
            }
        }
    });
}

// ===========================
// Scroll Reveal Animation
// ===========================

const revealElements = () => {
    const reveals = document.querySelectorAll('.reveal');

    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
};

// Intersection Observer for better performance
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Stop observing once animated
        }
    });
}, observerOptions);

// Add reveal class to elements that should animate
document.addEventListener('DOMContentLoaded', () => {
    // Add reveal class to various sections
    const elementsToReveal = [
        ...document.querySelectorAll('.problem-card'),
        ...document.querySelectorAll('.solution-card'),
        ...document.querySelectorAll('.service-card'),
        ...document.querySelectorAll('.method-step'),
        ...document.querySelectorAll('.benefit-card'),
        ...document.querySelectorAll('.target-card'),
        ...document.querySelectorAll('.sign-item'),
        ...document.querySelectorAll('.about-story-layout'),
        ...document.querySelectorAll('.about-principle-card'),
        ...document.querySelectorAll('.about-values-band')
    ];

    elementsToReveal.forEach(element => {
        element.classList.add('reveal');
        observer.observe(element);
    });
});

// ===========================
// Animated Counter for Statistics (optional)
// ===========================

const animateMetricBars = () => {
    const metricBars = document.querySelectorAll('.metric-fill');

    metricBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;

        if (isVisible && !bar.classList.contains('animated')) {
            bar.classList.add('animated');
            const targetWidth = bar.style.width;
            bar.style.width = '0%';

            setTimeout(() => {
                bar.style.width = targetWidth;
            }, 100);
        }
    });
};

window.addEventListener('scroll', animateMetricBars);
window.addEventListener('load', animateMetricBars);

// ===========================
// Active Navigation Link Highlight
// ===========================

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a:not(.cta-btn)');

const highlightNavLink = () => {
    const scrollPosition = window.pageYOffset + 150;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
};

window.addEventListener('scroll', highlightNavLink);

// ===========================
// Prevent FOUC (Flash of Unstyled Content)
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '1';
});

// ===========================
// Handle External Links (optional security)
// ===========================

document.querySelectorAll('a[href^="http"]').forEach(link => {
    if (!link.href.includes(window.location.hostname)) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
    }
});

// ===========================
// Keyboard Navigation Enhancement
// ===========================

// Trap focus in mobile menu when open
mobileMenuBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        menuOpen.classList.remove('hidden');
        menuClose.classList.add('hidden');
    }
});

// ===========================
// Performance Optimization: Debounce Scroll Events
// ===========================

function debounce(func, wait = 10) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll-heavy functions
window.addEventListener('scroll', debounce(() => {
    highlightNavLink();
    animateMetricBars();
}, 10));

// ===========================
// Console Art (optional branding)
// ===========================

console.log('%c Deal Flow ', 'background: linear-gradient(135deg, #2563eb, #3b82f6); color: white; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 8px;');
console.log('%c ניהול מכירות במיקור חוץ לחברות שרוצות לצמוח ', 'color: #6b7280; font-size: 14px; padding: 5px 0;');

// ===========================
// Lazy Loading Images (if images are added later)
// ===========================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===========================
// Accessibility: Skip to Main Content
// ===========================

const createSkipLink = () => {
    const skipLink = document.createElement('a');
    skipLink.href = '#home';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'דלג לתוכן הראשי';
    document.body.insertBefore(skipLink, document.body.firstChild);
};

// Uncomment if you want to add skip link
// createSkipLink();

// ===========================
// Form Validation Enhancement
// ===========================

const formInputs = contactForm.querySelectorAll('input, textarea');

formInputs.forEach(input => {
    input.addEventListener('invalid', (e) => {
        e.preventDefault();
        input.classList.add('error');
    });

    input.addEventListener('input', () => {
        if (input.classList.contains('error') && input.checkValidity()) {
            input.classList.remove('error');
        }
    });
});

// Add error styles dynamically
const formErrorStyle = document.createElement('style');
formErrorStyle.textContent = `
    .form-group input.error,
    .form-group textarea.error {
        border-color: #ef4444;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
    }
`;
document.head.appendChild(formErrorStyle);

// ===========================
// Add Active State Styling for Nav Links
// ===========================

const navActiveStyle = document.createElement('style');
navActiveStyle.textContent = `
    .nav-links a.active {
        color: var(--electric-blue);
    }

    .nav-links a.active::after {
        width: 100%;
    }
`;
document.head.appendChild(navActiveStyle);

// ===========================
// Page Load Performance
// ===========================

window.addEventListener('load', () => {
    // Hide loading spinner if you have one
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.display = 'none';
    }

    // Trigger initial animations
    animateMetricBars();
    highlightNavLink();
});

// ===========================
// Handle Browser Back/Forward Navigation
// ===========================

window.addEventListener('popstate', () => {
    highlightNavLink();
});

// ===========================
// Prevent Form Resubmission on Page Refresh
// ===========================

if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// ===========================
// Add Smooth Reveal to Section Headers
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    const sectionHeaders = document.querySelectorAll('.section-header');

    sectionHeaders.forEach(header => {
        header.classList.add('reveal');
        observer.observe(header);
    });
});

// ===========================
// Dynamic Year in Footer (if needed)
// ===========================

const updateFooterYear = () => {
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.textContent = yearElement.textContent.replace('2025', currentYear);
    }
};

updateFooterYear();

// ===========================
// Log Page View (for analytics integration)
// ===========================

const logPageView = () => {
    // This is where you would integrate with analytics
    // Example: Google Analytics, Mixpanel, etc.

    // For now, just log to console
    console.log('Page loaded at:', new Date().toISOString());
    console.log('User Agent:', navigator.userAgent);
    console.log('Screen Resolution:', `${window.screen.width}x${window.screen.height}`);
};

logPageView();

// ===========================
// Expose API for External Integration (optional)
// ===========================

window.DealFlow = {
    version: '1.0.0',

    scrollToSection: (sectionId) => {
        const section = document.querySelector(`#${sectionId}`);
        if (section) {
            const offsetTop = section.offsetTop - 80;
            window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
    },

    openContact: () => {
        window.DealFlow.scrollToSection('contact');
        setTimeout(() => {
            document.querySelector('#name')?.focus();
        }, 500);
    },

    submitContactForm: (data) => {
        // API for programmatically submitting the contact form
        Object.keys(data).forEach(key => {
            const input = contactForm.querySelector(`[name="${key}"]`);
            if (input) input.value = data[key];
        });
        contactForm.dispatchEvent(new Event('submit'));
    }
};

// ===========================
// Handle Tab Visibility for Animations
// ===========================

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when tab is not visible
        document.body.style.animationPlayState = 'paused';
    } else {
        // Resume animations when tab is visible
        document.body.style.animationPlayState = 'running';
    }
});

// ===========================
// Print Styles Handler (optional)
// ===========================

window.addEventListener('beforeprint', () => {
    // Expand all FAQ items before printing
    faqQuestions.forEach(question => {
        question.setAttribute('aria-expanded', 'true');
        question.nextElementSibling.classList.add('active');
    });
});

window.addEventListener('afterprint', () => {
    // Collapse FAQ items after printing
    faqQuestions.forEach(question => {
        question.setAttribute('aria-expanded', 'false');
        question.nextElementSibling.classList.remove('active');
    });
});
