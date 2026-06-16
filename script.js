// ===== DOM Elements =====
const navbar = document.querySelector('.navbar');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const backToTopBtn = document.getElementById('back-to-top');
const pricingToggle = document.getElementById('pricing-toggle');
const priceElements = document.querySelectorAll('.price[data-monthly][data-annual]');
const statNumbers = document.querySelectorAll('.stat-number[data-target]');

// ===== Mobile Menu =====
let mobileMenu = document.createElement('div');
mobileMenu.className = 'mobile-menu';
mobileMenu.innerHTML = `
    <button class="mobile-menu-close">
        <i class="fas fa-times"></i>
    </button>
    <div class="nav-links">
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
        <a href="#testimonials">Testimonials</a>
        <a href="#contact">Contact</a>
    </div>
    <div class="auth-buttons">
        <button class="btn btn-outline">Log In</button>
        <button class="btn btn-primary">Sign Up</button>
    </div>
`;

let overlay = document.createElement('div');
overlay.className = 'overlay';

document.body.appendChild(mobileMenu);
document.body.appendChild(overlay);

const mobileMenuClose = mobileMenu.querySelector('.mobile-menu-close');

// ===== Event Listeners =====

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Back to top button visibility
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

// Mobile menu toggle
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

mobileMenuClose.addEventListener('click', closeMobileMenu);
overlay.addEventListener('click', closeMobileMenu);

function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Close mobile menu when clicking on links
mobileMenu.querySelectorAll('a, button').forEach(element => {
    element.addEventListener('click', closeMobileMenu);
});

// Back to top button
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Pricing toggle
pricingToggle.addEventListener('change', () => {
    const isAnnual = pricingToggle.checked;
    
    priceElements.forEach(priceEl => {
        const monthlyPrice = priceEl.getAttribute('data-monthly');
        const annualPrice = priceEl.getAttribute('data-annual');
        
        // Animate the price change
        animateValue(priceEl, isAnnual ? annualPrice : monthlyPrice);
    });
});

// Animate price change
function animateValue(element, targetValue) {
    const currentValue = parseInt(element.textContent) || 0;
    const target = parseInt(targetValue);
    const duration = 300;
    const steps = 20;
    const increment = (target - currentValue) / steps;
    let step = 0;
    
    const timer = setInterval(() => {
        step++;
        const newValue = Math.round(currentValue + increment * step);
        element.textContent = newValue;
        
        if (step >= steps) {
            clearInterval(timer);
            element.textContent = target;
        }
    }, duration / steps);
}

// Stats counter animation
function animateStats() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                
                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        entry.target.textContent = Math.floor(current).toLocaleString();
                        requestAnimationFrame(updateCounter);
                    } else {
                        entry.target.textContent = target.toLocaleString();
                    }
                };
                
                updateCounter();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// Initialize stats animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    animateStats();
    
    // Add animation classes to elements for scroll animations
    const animateElements = document.querySelectorAll(
        '.feature-card, .pricing-card, .testimonial-card, .stat-item, .step'
    );
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                
                // Add delay classes based on index
                const index = Array.from(animateElements).indexOf(entry.target);
                if (index % 3 === 0) entry.target.classList.add('delay-1');
                if (index % 3 === 1) entry.target.classList.add('delay-2');
                if (index % 3 === 2) entry.target.classList.add('delay-3');
            }
        });
    }, { threshold: 0.1 });
    
    animateElements.forEach(el => observer.observe(el));
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Newsletter form submission
document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        if (email) {
            // Simple validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(email)) {
                alert('Thank you for subscribing! We\'ll keep you updated.');
                this.reset();
            } else {
                alert('Please enter a valid email address.');
            }
        }
    });
});

// Add hover effects to feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        const icon = card.querySelector('.feature-icon');
        if (icon) {
            icon.style.transform = 'scale(1.1) rotate(5deg)';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        const icon = card.querySelector('.feature-icon');
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0)';
        }
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const walletMockup = document.querySelector('.wallet-mockup');
    
    if (hero && walletMockup && scrolled < hero.offsetHeight) {
        walletMockup.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger initial animations
    setTimeout(() => {
        document.querySelectorAll('.hero-text > *').forEach((el, index) => {
            el.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
        });
    }, 100);
});

// Console message
console.log('%c WalletFlow - Modern SaaS Wallet Solution ', 
    'background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; font-size: 20px; padding: 10px 20px; border-radius: 5px;');
console.log('%c Built with ❤️ using HTML, CSS, and JavaScript ', 
    'color: #6b7280; font-size: 14px;');