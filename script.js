// Mobile Menu Toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const closeMobileMenu = document.getElementById('closeMobileMenu');
        const mobileMenu = document.getElementById('mobileMenu');
        
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('open');
            mobileMenuBtn.setAttribute('aria-expanded', 'true');
            mobileMenu.setAttribute('aria-hidden', 'false');
        });
        
        closeMobileMenu.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            mobileMenu.setAttribute('aria-hidden', 'true');
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target) && mobileMenu.classList.contains('open')) {
                mobileMenu.classList.remove('open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                mobileMenu.setAttribute('aria-hidden', 'true');
            }
        });
        
        // Close mobile menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
                mobileMenu.classList.remove('open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                mobileMenu.setAttribute('aria-hidden', 'true');
            }
        });
        
        // Counter Animation for Population
        function animateCounter(elementId, finalValue, duration = 2000) {
            const element = document.getElementById(elementId);
            if (!element) return;
            
            let start = 0;
            const increment = finalValue / (duration / 16);
            const timer = setInterval(() => {
                start += increment;
                if (start >= finalValue) {
                    element.textContent = finalValue.toLocaleString('mr-IN');
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(start).toLocaleString('mr-IN');
                }
            }, 16);
        }
        
        // Initialize counter when in viewport
        function initCounter() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const counterElement = document.getElementById('population-counter');
                        if (counterElement) {
                            const finalValue = 1574;
                            animateCounter('population-counter', finalValue);
                            observer.unobserve(entry.target);
                        }
                    }
                });
            }, { threshold: 0.5 });
            
            const statsSection = document.querySelector('.bg-olive');
            if (statsSection) observer.observe(statsSection);
        }
        
        // Back to Top Button
        const backToTopBtn = document.getElementById('backToTop');
        
        function toggleBackToTop() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.remove('hidden');
                backToTopBtn.classList.add('flex');
            } else {
                backToTopBtn.classList.add('hidden');
                backToTopBtn.classList.remove('flex');
            }
        }
        
        // Debounce scroll event for performance
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(toggleBackToTop, 100);
        });
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            backToTopBtn.blur();
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    
                    // Close mobile menu if open
                    if (mobileMenu.classList.contains('open')) {
                        mobileMenu.classList.remove('open');
                        mobileMenuBtn.setAttribute('aria-expanded', 'false');
                        mobileMenu.setAttribute('aria-hidden', 'true');
                    }
                    
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                    
                    // Update URL without page reload
                    history.pushState(null, null, targetId);
                }
            });
        });
        
        // Active Navigation Link
        function setActiveNavLink() {
            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('.nav-link');
            
            let currentSection = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 150;
                const sectionHeight = section.clientHeight;
                
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    currentSection = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('nav-active');
                if (link.getAttribute('data-section') === currentSection) {
                    link.classList.add('nav-active');
                }
            });
        }
        
        // Debounced scroll for active nav
        let navScrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(navScrollTimeout);
            navScrollTimeout = setTimeout(setActiveNavLink, 100);
        });
        
        // Form Validation
        const quickContactForm = document.getElementById('quickContactForm');
        if (quickContactForm) {
            const nameInput = document.getElementById('name');
            const phoneInput = document.getElementById('phone');
            const subjectInput = document.getElementById('subject');
            const messageInput = document.getElementById('message');
            const submitBtn = document.getElementById('submitForm');
            const submitText = document.getElementById('submitText');
            const submitLoading = document.getElementById('submitLoading');
            
            function validateForm() {
                let isValid = true;
                
                // Validate name
                if (!nameInput.value.trim()) {
                    showError(nameInput, 'name-error', 'कृपया नाव प्रविष्ट करा');
                    isValid = false;
                } else {
                    clearError(nameInput, 'name-error');
                }
                
                // Validate phone
                const phoneRegex = /^[0-9]{10}$/;
                if (!phoneInput.value.trim()) {
                    showError(phoneInput, 'phone-error', 'कृपया फोन नंबर प्रविष्ट करा');
                    isValid = false;
                } else if (!phoneRegex.test(phoneInput.value.replace(/\D/g, ''))) {
                    showError(phoneInput, 'phone-error', 'कृपया वैध फोन नंबर प्रविष्ट करा');
                    isValid = false;
                } else {
                    clearError(phoneInput, 'phone-error');
                }
                
                // Validate subject
                if (!subjectInput.value) {
                    showError(subjectInput, 'subject-error', 'कृपया विषय निवडा');
                    isValid = false;
                } else {
                    clearError(subjectInput, 'subject-error');
                }
                
                // Validate message
                if (!messageInput.value.trim()) {
                    showError(messageInput, 'message-error', 'कृपया संदेश प्रविष्ट करा');
                    isValid = false;
                } else {
                    clearError(messageInput, 'message-error');
                }
                
                return isValid;
            }
            
            function showError(input, errorId, message) {
                input.classList.add('error');
                input.classList.remove('success');
                const errorElement = document.getElementById(errorId);
                errorElement.textContent = message;
                errorElement.classList.add('show');
            }
            
            function clearError(input, errorId) {
                input.classList.remove('error');
                input.classList.add('success');
                const errorElement = document.getElementById(errorId);
                errorElement.classList.remove('show');
            }
            
            // Real-time validation
            [nameInput, phoneInput, subjectInput, messageInput].forEach(input => {
                input.addEventListener('input', function() {
                    if (this.value.trim()) {
                        this.classList.remove('error');
                        this.classList.add('success');
                        const errorId = this.id + '-error';
                        document.getElementById(errorId).classList.remove('show');
                    }
                });
            });
            
            quickContactForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                
                if (!validateForm()) return;
                
                // Show loading state
                submitText.textContent = 'पाठवत आहे...';
                submitLoading.classList.remove('hidden');
                submitBtn.disabled = true;
                
                // Simulate API call
                try {
                    await new Promise(resolve => setTimeout(resolve, 1500));
                    
                    showToast('धन्यवाद! आपला संदेश यशस्वीरित्या पाठवला गेला आहे.');
                    
                    // Reset form
                    quickContactForm.reset();
                    [nameInput, phoneInput, subjectInput, messageInput].forEach(input => {
                        input.classList.remove('success', 'error');
                    });
                    
                } catch (error) {
                    showToast('काही त्रुटी आली आहे. कृपया पुन्हा प्रयत्न करा.', 'error');
                } finally {
                    // Reset button state
                    submitText.textContent = 'संदेश पाठवा';
                    submitLoading.classList.add('hidden');
                    submitBtn.disabled = false;
                }
            });
        }
        
        // Toast Notification
        function showToast(message, type = 'success') {
            const toast = document.getElementById('toast');
            const toastMessage = document.getElementById('toast-message');
            
            toastMessage.textContent = message;
            toast.className = 'toast';
            
            if (type === 'error') {
                toast.classList.add('bg-red-600');
            } else {
                toast.classList.add('bg-olive');
            }
            
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
        
        // Lazy Loading Images
        function lazyLoadImages() {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        const src = img.getAttribute('data-src');
                        if (src) {
                            img.src = src;
                            img.removeAttribute('data-src');
                        }
                        observer.unobserve(img);
                    }
                });
            });
            
            document.querySelectorAll('img.lazy-load').forEach(img => imageObserver.observe(img));
        }
        
        // Dark Mode Toggle
        const darkModeToggle = document.getElementById('darkModeToggle');
        const mobileDarkModeToggle = document.getElementById('mobileDarkModeToggle');
        
        function toggleDarkMode() {
            document.body.classList.toggle('dark-mode');
            const isDarkMode = document.body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', isDarkMode);
            
            // Update icon
            const icon = darkModeToggle.querySelector('i');
            if (isDarkMode) {
                icon.className = 'fas fa-sun';
                showToast('डार्क मोड सुरू केला');
            } else {
                icon.className = 'fas fa-moon';
                showToast('डार्क मोड बंद केला');
            }
        }
        
        if (darkModeToggle) {
            darkModeToggle.addEventListener('click', toggleDarkMode);
        }
        
        if (mobileDarkModeToggle) {
            mobileDarkModeToggle.addEventListener('click', toggleDarkMode);
        }
        
        // Check for saved dark mode preference
        if (localStorage.getItem('darkMode') === 'true') {
            document.body.classList.add('dark-mode');
            const icon = darkModeToggle.querySelector('i');
            if (icon) icon.className = 'fas fa-sun';
        }
        
        // Text Size Controls
        const textIncreaseBtn = document.getElementById('textIncrease');
        const textDecreaseBtn = document.getElementById('textDecrease');
        const mobileTextIncrease = document.getElementById('mobileTextIncrease');
        const mobileTextDecrease = document.getElementById('mobileTextDecrease');
        
        function changeTextSize(increase) {
            const currentSize = parseFloat(getComputedStyle(document.body).fontSize);
            const newSize = increase ? currentSize + 2 : currentSize - 2;
            
            // Limit size between 14px and 24px
            if (newSize >= 14 && newSize <= 24) {
                document.body.style.fontSize = newSize + 'px';
                localStorage.setItem('textSize', newSize);
                showToast(increase ? 'अक्षर आकार वाढवला' : 'अक्षर आकार कमी केला');
            }
        }
        
        if (textIncreaseBtn) {
            textIncreaseBtn.addEventListener('click', () => changeTextSize(true));
        }
        
        if (textDecreaseBtn) {
            textDecreaseBtn.addEventListener('click', () => changeTextSize(false));
        }
        
        if (mobileTextIncrease) {
            mobileTextIncrease.addEventListener('click', () => changeTextSize(true));
        }
        
        if (mobileTextDecrease) {
            mobileTextDecrease.addEventListener('click', () => changeTextSize(false));
        }
        
        // Restore text size preference
        const savedTextSize = localStorage.getItem('textSize');
        if (savedTextSize) {
            document.body.style.fontSize = savedTextSize + 'px';
        }
        
        // Print Page
        const printBtn = document.getElementById('printPage');
        if (printBtn) {
            printBtn.addEventListener('click', () => {
                window.print();
            });
        }
        
        // Newsletter Subscription
        const subscribeBtn = document.getElementById('subscribeBtn');
        const newsletterEmail = document.getElementById('newsletterEmail');
        
        if (subscribeBtn && newsletterEmail) {
            subscribeBtn.addEventListener('click', async () => {
                const email = newsletterEmail.value.trim();
                
                if (!email) {
                    showToast('कृपया ईमेल प्रविष्ट करा', 'error');
                    return;
                }
                
                if (!validateEmail(email)) {
                    showToast('कृपया वैध ईमेल प्रविष्ट करा', 'error');
                    return;
                }
                
                // Simulate subscription
                subscribeBtn.disabled = true;
                subscribeBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> पाठवत आहे...';
                
                try {
                    await new Promise(resolve => setTimeout(resolve, 1000));
                    showToast('न्यूझलेटरसाठी यशस्वीरित्या नोंदणी केली!');
                    newsletterEmail.value = '';
                } catch (error) {
                    showToast('काही त्रुटी आली आहे. कृपया पुन्हा प्रयत्न करा.', 'error');
                } finally {
                    subscribeBtn.disabled = false;
                    subscribeBtn.textContent = 'पाठवा';
                }
            });
        }
        
        // Email validation helper
        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }
        
        // Initialize when page loads
        document.addEventListener('DOMContentLoaded', function() {
            // Set current year
            const currentYear = new Date().getFullYear();
            document.getElementById('currentYear').textContent = currentYear;
            
            // Set last updated date
            const lastUpdated = new Date().toLocaleDateString('mr-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            document.getElementById('lastUpdated').textContent = `शेवटचे अद्ययावत: ${lastUpdated}`;
            
            // Initialize counter
            initCounter();
            
            // Initialize lazy loading
            lazyLoadImages();
            
            // Initialize active nav
            setActiveNavLink();
            
            // Initialize back to top button
            toggleBackToTop();
            
            // Initialize floating animations
            const floatingElements = document.querySelectorAll('.floating');
            floatingElements.forEach(el => {
                const delay = Math.random() * 2;
                el.style.animationDelay = `${delay}s`;
            });
            
            // Handle complaint button
            const complaintBtn = document.getElementById('complaintBtn');
            if (complaintBtn) {
                complaintBtn.addEventListener('click', () => {
                    showToast('तक्रार नोंदणी पृष्ठावर नेण्यात आले आहे');
                    setTimeout(() => {
                        window.location.href = '#contact';
                    }, 500);
                });
            }
            
            // Handle read more button
            const readMoreBtn = document.getElementById('readMoreBtn');
            if (readMoreBtn) {
                readMoreBtn.addEventListener('click', () => {
                    window.location.href = '#about';
                });
            }
            
            // Handle view more photos button
            const viewMorePhotosBtn = document.getElementById('viewMorePhotos');
            if (viewMorePhotosBtn) {
                viewMorePhotosBtn.addEventListener('click', () => {
                    showToast('गॅलरी विस्तृत केली जात आहे');
                    // In a real application, this would load more photos
                });
            }
            
            // Handle watch video button
            const watchVideoBtn = document.getElementById('watchVideoBtn');
            if (watchVideoBtn) {
                watchVideoBtn.addEventListener('click', () => {
                    showToast('व्हिडीओ प्लेयर उघडला जात आहे');
                    // In a real application, this would open a video modal
                });
            }
            
            // Handle dropdown menus for keyboard navigation
            document.querySelectorAll('.nav-item.group button').forEach(button => {
                button.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        const dropdown = button.nextElementSibling;
                        const isExpanded = button.getAttribute('aria-expanded') === 'true';
                        
                        button.setAttribute('aria-expanded', !isExpanded);
                        dropdown.style.display = isExpanded ? 'none' : 'block';
                        dropdown.style.opacity = isExpanded ? '0' : '1';
                        dropdown.style.visibility = isExpanded ? 'hidden' : 'visible';
                        dropdown.style.transform = isExpanded ? 'translateY(10px)' : 'translateY(0)';
                    }
                });
            });
            
            // Close dropdowns when clicking outside
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.nav-item.group')) {
                    document.querySelectorAll('.dropdown-menu').forEach(dropdown => {
                        dropdown.style.display = 'none';
                        dropdown.style.opacity = '0';
                        dropdown.style.visibility = 'hidden';
                        dropdown.style.transform = 'translateY(10px)';
                    });
                    document.querySelectorAll('.nav-item.group button').forEach(button => {
                        button.setAttribute('aria-expanded', 'false');
                    });
                }
            });
            
            // Add keyboard navigation for dropdowns
            document.querySelectorAll('.dropdown-menu a').forEach((link, index, links) => {
                link.addEventListener('keydown', (e) => {
                    if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        const nextIndex = (index + 1) % links.length;
                        links[nextIndex].focus();
                    } else if (e.key === 'ArrowUp') {
                        e.preventDefault();
                        const prevIndex = (index - 1 + links.length) % links.length;
                        links[prevIndex].focus();
                    } else if (e.key === 'Escape') {
                        e.preventDefault();
                        link.closest('.nav-item.group').querySelector('button').focus();
                        link.closest('.dropdown-menu').style.display = 'none';
                    }
                });
            });
        });
        
        // Handle offline/online status
        window.addEventListener('online', () => {
            showToast('इंटरनेट कनेक्शन पुनर्संचयित केले');
        });
        
        window.addEventListener('offline', () => {
            showToast('इंटरनेट कनेक्शन तुटले आहे', 'error');
        });


    // document java source code 


     document.addEventListener('DOMContentLoaded', () => {
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Get the PDF path from the data attribute
            const pdfUrl = this.getAttribute('');

            
            
            if (pdfUrl && pdfUrl !== "") {
                // Create a temporary link element
                const link = document.createElement('a');
                link.href = pdfUrl;
                
                // This forces the download instead of opening in a new tab
                link.download = pdfUrl.split('/').pop(); 
                
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            } else {
                console.warn("No PDF path defined for this card.");
            }
        });
    });
});