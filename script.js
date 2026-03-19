// ===========================
// Global Variables
// ===========================
let scrollPosition = 0;
let isScrolling = false;

// ===========================
// Navigation Functions
// ===========================
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelectorAll('.nav-link');

// Scroll event for navbar
window.addEventListener('scroll', () => {
    scrollPosition = window.scrollY;

    if (scrollPosition > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Update scroll to top button
    updateScrollTopButton();

    // Trigger animations on scroll
    animateOnScroll();
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = hamburger.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        // Remove active class from all links
        navLinks.forEach(l => l.classList.remove('active'));

        // Add active class to clicked link
        link.classList.add('active');

        // Close mobile menu
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';

        // Smooth scroll to section
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Update active link on scroll
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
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
}

window.addEventListener('scroll', updateActiveNavLink);

// ===========================
// Search Bar Functionality
// ===========================
const searchBtn = document.querySelector('.search-btn');
const searchDestination = document.getElementById('searchDestination');
const checkIn = document.getElementById('checkIn');
const checkOut = document.getElementById('checkOut');
const guests = document.getElementById('guests');

// Set minimum date for date inputs
const today = new Date().toISOString().split('T')[0];
checkIn.setAttribute('min', today);
checkOut.setAttribute('min', today);

// Update checkout minimum date when checkin changes
checkIn.addEventListener('change', () => {
    checkOut.setAttribute('min', checkIn.value);
    if (checkOut.value && checkOut.value < checkIn.value) {
        checkOut.value = '';
    }
});

// Search button click handler
searchBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const searchData = {
        destination: searchDestination.value,
        checkIn: checkIn.value,
        checkOut: checkOut.value,
        guests: guests.value
    };

    if (!searchData.destination || !searchData.checkIn || !searchData.checkOut) {
        showNotification('Please fill in all required fields', 'warning');
        return;
    }

    // Simulate search
    showNotification('Searching for your perfect destination...', 'success');

    // Log search data (in real app, this would send to server)
    console.log('Search Data:', searchData);

    // Simulate loading and scroll to destinations
    setTimeout(() => {
        const destinationsSection = document.getElementById('destinations');
        const offsetTop = destinationsSection.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }, 1000);
});

// ===========================
// Destination Cards
// ===========================
const destinationCards = document.querySelectorAll('.destination-card');
const cardButtons = document.querySelectorAll('.card-btn');

cardButtons.forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = btn.closest('.destination-card');
        const title = card.querySelector('.card-title').textContent;
        const location = card.querySelector('.card-location span').textContent;
        const price = card.querySelector('.card-price').textContent;

        showNotification(`Viewing details for ${title}, ${location}`, 'info');
        console.log('Destination Details:', { title, location, price });

        // Simulate modal or detail page
        simulateBooking(title, location, price);
    });
});

// ===========================
// Offer Cards
// ===========================
const offerButtons = document.querySelectorAll('.offer-btn');

offerButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const offerCard = btn.closest('.offer-card');
        const title = offerCard.querySelector('h3').textContent;
        const price = offerCard.querySelector('.new-price').textContent;

        showNotification(`Booking ${title} for ${price}`, 'success');
        console.log('Offer Selected:', { title, price });

        // Simulate booking process
        simulateBooking(title, 'Special Offer', price);
    });
});

// ===========================
// Contact Form
// ===========================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        destination: document.getElementById('destination').value,
        message: document.getElementById('message').value
    };

    // Validate form
    if (!formData.name || !formData.email || !formData.destination || !formData.message) {
        showNotification('Please fill in all required fields', 'warning');
        return;
    }

    // Simulate form submission
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
        showNotification('Thank you! We will contact you shortly.', 'success');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;

        console.log('Contact Form Data:', formData);
    }, 1500);
});

// ===========================
// Scroll to Top Button
// ===========================
const scrollTopBtn = document.getElementById('scrollTop');

function updateScrollTopButton() {
    if (scrollPosition > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
}

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===========================
// Animations on Scroll (AOS Alternative)
// ===========================
function animateOnScroll() {
    const elements = document.querySelectorAll('[data-aos]');

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight * 0.85 && elementBottom > 0) {
            element.classList.add('aos-animate');
        }
    });
}

// Initial animation check
document.addEventListener('DOMContentLoaded', () => {
    animateOnScroll();
});

// ===========================
// Notification System
// ===========================
function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${getNotificationIcon(type)}</span>
            <span class="notification-message">${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        min-width: 300px;
        max-width: 500px;
        animation: slideInRight 0.3s ease;
        backdrop-filter: blur(10px);
    `;

    // Add to document
    document.body.appendChild(notification);

    // Close button handler
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: transparent;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    `;

    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: '✓',
        warning: '⚠',
        error: '✕',
        info: 'ℹ'
    };
    return icons[type] || icons.info;
}

function getNotificationColor(type) {
    const colors = {
        success: 'linear-gradient(135deg, #10b981, #059669)',
        warning: 'linear-gradient(135deg, #f59e0b, #d97706)',
        error: 'linear-gradient(135deg, #ef4444, #dc2626)',
        info: 'linear-gradient(135deg, #3b82f6, #2563eb)'
    };
    return colors[type] || colors.info;
}

// ===========================
// Simulate Booking Modal
// ===========================
function simulateBooking(title, location, price) {
    // Create modal overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(10px);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease;
    `;

    // Create modal content
    const modal = document.createElement('div');
    modal.className = 'booking-modal';
    modal.style.cssText = `
        background: linear-gradient(135deg, rgba(26, 26, 46, 0.95), rgba(15, 15, 30, 0.95));
        border: 1px solid rgba(212, 175, 55, 0.3);
        border-radius: 20px;
        padding: 2rem;
        max-width: 500px;
        width: 90%;
        box-shadow: 0 16px 64px rgba(0, 0, 0, 0.5);
        animation: slideInUp 0.3s ease;
    `;

    modal.innerHTML = `
        <h2 style="font-family: 'Playfair Display', serif; color: #d4af37; margin-bottom: 1rem; font-size: 2rem;">
            ${title}
        </h2>
        <p style="color: #b8b8c8; margin-bottom: 0.5rem;">
            <strong>Location:</strong> ${location}
        </p>
        <p style="color: #b8b8c8; margin-bottom: 1.5rem;">
            <strong>Price:</strong> ${price}
        </p>
        <div style="background: rgba(255, 255, 255, 0.05); padding: 1.5rem; border-radius: 12px; margin-bottom: 1.5rem;">
            <p style="color: #b8b8c8; line-height: 1.6;">
                This is a demo booking interface. In a production environment, this would connect to a real booking system with secure payment processing, availability checking, and confirmation emails.
            </p>
        </div>
        <div style="display: flex; gap: 1rem;">
            <button class="modal-book-btn" style="
                flex: 1;
                padding: 1rem;
                background: linear-gradient(135deg, #d4af37, #b8941f);
                color: #0a0a14;
                border: none;
                border-radius: 8px;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.3s ease;
            ">
                Proceed to Booking
            </button>
            <button class="modal-close-btn" style="
                flex: 1;
                padding: 1rem;
                background: transparent;
                color: #b8b8c8;
                border: 2px solid rgba(255, 255, 255, 0.2);
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
            ">
                Close
            </button>
        </div>
    `;

    modalOverlay.appendChild(modal);
    document.body.appendChild(modalOverlay);
    document.body.style.overflow = 'hidden';

    // Button hover effects
    const bookBtn = modal.querySelector('.modal-book-btn');
    const closeBtn = modal.querySelector('.modal-close-btn');

    bookBtn.addEventListener('mouseenter', () => {
        bookBtn.style.transform = 'translateY(-2px)';
        bookBtn.style.boxShadow = '0 6px 20px rgba(212, 175, 55, 0.4)';
    });

    bookBtn.addEventListener('mouseleave', () => {
        bookBtn.style.transform = 'translateY(0)';
        bookBtn.style.boxShadow = 'none';
    });

    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.background = 'rgba(255, 255, 255, 0.05)';
    });

    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.background = 'transparent';
    });

    // Close modal handlers
    function closeModal() {
        modalOverlay.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modalOverlay.remove();
            document.body.style.overflow = '';
        }, 300);
    }

    closeBtn.addEventListener('click', closeModal);

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    bookBtn.addEventListener('click', () => {
        showNotification('Redirecting to booking page...', 'success');
        closeModal();
    });
}

// ===========================
// Add Animation Keyframes
// ===========================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }

    @keyframes slideInUp {
        from {
            transform: translateY(50px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }

    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }

    .notification-icon {
        font-size: 1.25rem;
        font-weight: bold;
    }
`;
document.head.appendChild(style);

// ===========================
// Smooth Parallax Effect for Hero
// ===========================
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const heroImage = document.querySelector('.hero-image');
            if (heroImage && scrollPosition < window.innerHeight) {
                const offset = scrollPosition * 0.5;
                heroImage.style.transform = `translateY(${offset}px) scale(1.1)`;
            }
            ticking = false;
        });
        ticking = true;
    }
});

// ===========================
// Interactive Service Cards
// ===========================
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px) scale(1.02)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(-8px) scale(1)';
    });
});

// ===========================
// Log Welcome Message
// ===========================
console.log('%cWelcome to ORIGINOVA', 'color: #d4af37; font-size: 24px; font-weight: bold;');
console.log('%cLuxury Travel Experiences', 'color: #b8b8c8; font-size: 14px;');
console.log('%cThis is a front-end design showcase.', 'color: #7a7a8a; font-size: 12px;');

// ===========================
// Performance Optimization
// ===========================
// Lazy load images when they come into viewport
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
            observer.unobserve(img);
        }
    });
}, {
    rootMargin: '50px'
});

// Observe all images with data-src attribute
document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ===========================
// Initialize App
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    console.log('ORIGINOVA initialized successfully');

    // Show welcome notification after page loads
    setTimeout(() => {
        showNotification('Welcome to ORIGINOVA - Your luxury travel partner', 'info');
    }, 1000);
});
