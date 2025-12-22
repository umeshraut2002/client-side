document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    const submitBtn = document.getElementById('submitBtn');
    
    // Phone number validation
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function() {
        // Allow only numbers
        this.value = this.value.replace(/\D/g, '');
        
        // Limit to 10 digits
        if (this.value.length > 10) {
            this.value = this.value.slice(0, 10);
        }
    });
    
    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validation
        if (!name) {
            showError('कृपया तुमचे नाव प्रविष्ट करा.');
            return;
        }
        
        if (!phone || phone.length !== 10) {
            showError('कृपया वैध १०-अंकी मोबाईल नंबर प्रविष्ट करा.');
            return;
        }
        
        if (!message) {
            showError('कृपया संदेश प्रविष्ट करा.');
            return;
        }
        
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.innerHTML = '<i class="fas fa-spinner"></i> पाठवत आहे...';
        
        // Simulate API call
        setTimeout(() => {
            // Show success message
            successMessage.style.display = 'block';
            
            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            // Reset form
            contactForm.reset();
            
            // Reset button
            submitBtn.classList.remove('loading');
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> संदेश पाठवला गेला';
            
            // Change button to success state temporarily
            submitBtn.style.background = 'linear-gradient(to right, #4CAF50, #66bb6a)';
            
            // After 3 seconds, hide success message and reset button
            setTimeout(() => {
                successMessage.style.display = 'none';
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> संदेश पाठवा';
                submitBtn.style.background = 'linear-gradient(to right, var(--primary), var(--primary-light))';
                
                // Log the submission (in a real app, this would be an API call)
                console.log('Contact Form Submission:', {
                    name: name,
                    phone: phone,
                    message: message,
                    timestamp: new Date().toLocaleString('mr-IN')
                });
            }, 5000);
        }, 1500);
    });
    
    // Error display function
    function showError(message) {
        // Remove any existing error
        const existingError = document.querySelector('.error-message');
        if (existingError) existingError.remove();
        
        // Create error element
        const errorDiv = document.createElement('div');
        errorDiv.className = 'success-message error-message';
        errorDiv.style.background = 'linear-gradient(to right, #f44336, #e53935)';
        errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
        
        // Insert before form
        contactForm.parentNode.insertBefore(errorDiv, contactForm);
        
        // Auto remove after 4 seconds
        setTimeout(() => {
            errorDiv.remove();
        }, 4000);
    }
    
    // Add focus effects to form inputs
    const formControls = document.querySelectorAll('.form-control');
    formControls.forEach(control => {
        control.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        control.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
    
    // Add animation to cards on load
    const cards = document.querySelectorAll('.contact-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.animation = 'fadeIn 0.5s ease-out forwards';
        card.style.opacity = '0';
    });
});


document.addEventListener('DOMContentLoaded', () => {

    /* =============================
       CONTACT FORM LOGIC
    ============================= */

    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    const submitBtn = document.getElementById('submitBtn');
    const phoneInput = document.getElementById('phone');

    if (phoneInput) {
        phoneInput.addEventListener('input', () => {
            phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const phone = phoneInput.value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name) return showError('कृपया तुमचे नाव प्रविष्ट करा.');
            if (phone.length !== 10) return showError('कृपया वैध १०-अंकी मोबाईल नंबर प्रविष्ट करा.');
            if (!message) return showError('कृपया संदेश प्रविष्ट करा.');

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> पाठवत आहे...';

            setTimeout(() => {
                successMessage.style.display = 'block';
                contactForm.reset();

                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> संदेश पाठवा';

                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);

                console.log({
                    name,
                    phone,
                    message,
                    time: new Date().toLocaleString('mr-IN')
                });

            }, 1500);
        });
    }

    function showError(msg) {
        const oldError = document.querySelector('.error-message');
        if (oldError) oldError.remove();

        const div = document.createElement('div');
        div.className = 'error-message';
        div.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${msg}`;

        contactForm.prepend(div);
        setTimeout(() => div.remove(), 4000);
    }

    /* =============================
       MOBILE MENU
    ============================= */

    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMobileMenu = document.getElementById('closeMobileMenu');
    const overlay = document.getElementById('mobileMenuOverlay');

    const openMenu = () => {
        mobileMenu.classList.add('open');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        mobileMenu.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    mobileMenuBtn?.addEventListener('click', openMenu);
    closeMobileMenu?.addEventListener('click', closeMenu);
    overlay?.addEventListener('click', closeMenu);

    /* =============================
       MOBILE DROPDOWNS
    ============================= */

    document.querySelectorAll('.dropdown-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const dropdown = btn.nextElementSibling;
            const open = dropdown.classList.contains('open');

            document.querySelectorAll('.mobile-dropdown').forEach(d => d.classList.remove('open'));
            document.querySelectorAll('.dropdown-toggle').forEach(b => b.setAttribute('aria-expanded', 'false'));

            if (!open) {
                dropdown.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    /* =============================
       STICKY HEADER
    ============================= */

    const nav = document.getElementById('mainNav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const y = window.scrollY;

        nav?.classList.toggle('sticky-header', y > 100);
        nav.style.transform = (y > lastScroll && y > 200) ? 'translateY(-100%)' : 'translateY(0)';
        lastScroll = y;
    });

    /* =============================
       OFFICE STATUS
    ============================= */

    const indicator = document.querySelector('.status-indicator');
    if (indicator) {
        const h = new Date().getHours();
        indicator.style.backgroundColor = (h >= 10 && h < 18) ? '#10b981' : '#ef4444';
        indicator.title = (h >= 10 && h < 18) ? 'कार्यालय उघडे आहे' : 'कार्यालय बंद आहे';
    }

    console.log('ग्रामपंचायत भारसिंगी वेबसाइट initialized');
});
