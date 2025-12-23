// =============================
        // ENHANCED MOBILE MENU TOGGLE
        // =============================
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const closeMobileMenu = document.getElementById('closeMobileMenu');
        const mobileMenu = document.getElementById('mobileMenu');
        const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');

        function openMobileNav() {
            mobileMenu.classList.add('open');
            mobileMenuOverlay.classList.add('active');
            mobileMenuBtn.setAttribute('aria-expanded', 'true');
            mobileMenu.setAttribute('aria-hidden', 'false');
            mobileMenuOverlay.setAttribute('aria-hidden', 'false');
            mobileMenuBtn.innerHTML = '<i class="fas fa-times"></i>';
            document.body.style.overflow = 'hidden';
            
            // Focus first element in mobile menu for accessibility
            setTimeout(() => {
                const firstFocusable = mobileMenu.querySelector('a, button, input');
                if (firstFocusable) firstFocusable.focus();
            }, 300);
        }

        function closeMobileNav() {
            mobileMenu.classList.remove('open');
            mobileMenuOverlay.classList.remove('active');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            mobileMenu.setAttribute('aria-hidden', 'true');
            mobileMenuOverlay.setAttribute('aria-hidden', 'true');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            document.body.style.overflow = '';
            
            // Return focus to menu button
            mobileMenuBtn.focus();
        }

        if (mobileMenuBtn && mobileMenu && closeMobileMenu) {
            // Open mobile menu
            mobileMenuBtn.addEventListener('click', openMobileNav);

            // Close mobile menu (X button)
            closeMobileMenu.addEventListener('click', closeMobileNav);

            // Close menu when clicking overlay
            mobileMenuOverlay.addEventListener('click', closeMobileNav);

            // Close menu on ESC key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
                    closeMobileNav();
                }
            });
        }

        // =============================
        // ENHANCED MOBILE DROPDOWN TOGGLE
        // =============================
        document.querySelectorAll('.dropdown-toggle').forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const dropdown = this.nextElementSibling;
                const isOpen = dropdown.classList.contains('open');
                
                // Close all other dropdowns
                document.querySelectorAll('.mobile-dropdown').forEach(d => {
                    if (d !== dropdown) {
                        d.classList.remove('open');
                        const prevBtn = d.previousElementSibling;
                        if (prevBtn && prevBtn.classList.contains('dropdown-toggle')) {
                            prevBtn.classList.remove('open');
                            prevBtn.setAttribute('aria-expanded', 'false');
                        }
                    }
                });
                
                // Toggle current dropdown
                if (isOpen) {
                    dropdown.classList.remove('open');
                    this.classList.remove('open');
                    this.setAttribute('aria-expanded', 'false');
                } else {
                    dropdown.classList.add('open');
                    this.classList.add('open');
                    this.setAttribute('aria-expanded', 'true');
                }
            });
        });

        // =============================
        // CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
        // =============================
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.dropdown-toggle') && !e.target.closest('.mobile-dropdown')) {
                document.querySelectorAll('.mobile-dropdown').forEach(dropdown => {
                    dropdown.classList.remove('open');
                });
                document.querySelectorAll('.dropdown-toggle').forEach(button => {
                    button.classList.remove('open');
                    button.setAttribute('aria-expanded', 'false');
                });
            }
        });

        // =============================
        // HANDLE MOBILE MENU ITEM CLICKS
        // =============================
        document.querySelectorAll('#mobileMenu a[href]').forEach(link => {
            link.addEventListener('click', function(e) {
                // Don't close for dropdown links
                if (!this.parentElement.classList.contains('mobile-dropdown')) {
                    // Add loading indicator
                    const originalHTML = this.innerHTML;
                    this.innerHTML = originalHTML + '<span class="loading-dots"><span></span><span></span><span></span></span>';
                    
                    setTimeout(() => {
                        closeMobileNav();
                        // Reset button content after navigation
                        this.innerHTML = originalHTML;
                    }, 300);
                }
            });
        });

        // =============================
        // STICKY HEADER EFFECT
        // =============================
        const mainNav = document.getElementById('mainNav');
        let lastScrollTop = 0;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Add/remove sticky class
            if (scrollTop > 100) {
                mainNav.classList.add('sticky-header');
            } else {
                mainNav.classList.remove('sticky-header');
            }
            
            // Hide/show on scroll direction
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                // Scrolling down
                mainNav.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                mainNav.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop;
        });

        // =============================
        // ACTIVE NAV LINK ON SCROLL
        // =============================
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section[id]');

        function setActiveNavLink() {
            let current = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop - 150;
                const sectionHeight = section.offsetHeight;

                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('nav-active');
                if (link.dataset.section === current) {
                    link.classList.add('nav-active');
                    link.setAttribute('aria-current', 'page');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        }

        if (sections.length > 0 && navLinks.length > 0) {
            window.addEventListener('scroll', setActiveNavLink);
            // Initialize on load
            setActiveNavLink();
        }

        // =============================
        // ENHANCED SMOOTH SCROLLING
        // =============================
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#' || targetId === '#!') return;

                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();

                    // Close mobile menu if open
                    if (mobileMenu.classList.contains('open')) {
                        closeMobileNav();
                    }

                    // Smooth scroll to target
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });

                    // Update URL without page reload
                    history.pushState(null, '', targetId);

                    // Add focus to target for accessibility
                    setTimeout(() => {
                        targetElement.setAttribute('tabindex', '-1');
                        targetElement.focus();
                        targetElement.removeAttribute('tabindex');
                    }, 1000);
                }
            });
        });

        // =============================
        // TOUCH DEVICE SUPPORT ENHANCEMENT
        // =============================
        if ('ontouchstart' in window) {
            // Add hover delay for touch devices
            let hoverTimeout;
            
            document.querySelectorAll('.nav-item.group').forEach(group => {
                const trigger = group.querySelector('a');
                const dropdown = group.querySelector('.dropdown-menu');
                
                if (trigger && dropdown) {
                    // Touch start
                    trigger.addEventListener('touchstart', function(e) {
                        if (window.innerWidth > 1024) {
                            e.preventDefault();
                            hoverTimeout = setTimeout(() => {
                                // Show dropdown
                                document.querySelectorAll('.dropdown-menu').forEach(d => {
                                    d.style.display = 'none';
                                    d.style.opacity = '0';
                                    d.style.visibility = 'hidden';
                                });
                                
                                dropdown.style.display = 'block';
                                dropdown.style.opacity = '1';
                                dropdown.style.visibility = 'visible';
                            }, 300);
                        }
                    });
                    
                    // Touch end - clear timeout if user didn't hold
                    trigger.addEventListener('touchend', function() {
                        clearTimeout(hoverTimeout);
                    });
                    
                    // Prevent dropdown close when touching inside
                    dropdown.addEventListener('touchstart', function(e) {
                        e.stopPropagation();
                    });
                }
            });
            
            // Close dropdowns when touching outside
            document.addEventListener('touchstart', function(e) {
                if (window.innerWidth > 1024 && !e.target.closest('.nav-item.group')) {
                    document.querySelectorAll('.dropdown-menu').forEach(dropdown => {
                        dropdown.style.display = 'none';
                        dropdown.style.opacity = '0';
                        dropdown.style.visibility = 'hidden';
                    });
                }
            });
        }

        // =============================
        // WINDOW RESIZE HANDLING
        // =============================
        window.addEventListener('resize', function() {
            // Close mobile menu on resize to desktop
            if (window.innerWidth > 1024 && mobileMenu.classList.contains('open')) {
                closeMobileNav();
            }
            
            // Reset dropdowns on resize
            document.querySelectorAll('.mobile-dropdown').forEach(dropdown => {
                dropdown.classList.remove('open');
            });
            document.querySelectorAll('.dropdown-toggle').forEach(button => {
                button.classList.remove('open');
                button.setAttribute('aria-expanded', 'false');
            });
            
            // Reset desktop dropdowns
            if (window.innerWidth > 1024) {
                document.querySelectorAll('.dropdown-menu').forEach(dropdown => {
                    dropdown.style.display = '';
                    dropdown.style.opacity = '';
                    dropdown.style.visibility = '';
                });
            }
        });

        // =============================
        // SEARCH FUNCTIONALITY
        // =============================
        const searchInput = document.querySelector('input[type="search"]');
        if (searchInput) {
            searchInput.addEventListener('input', function(e) {
                const searchTerm = e.target.value.toLowerCase();
                const menuItems = document.querySelectorAll('#mobileMenu a, #mobileMenu .dropdown-toggle');
                
                menuItems.forEach(item => {
                    const text = item.textContent.toLowerCase();
                    if (text.includes(searchTerm)) {
                        item.style.display = '';
                        item.parentElement.style.display = '';
                    } else {
                        item.style.display = 'none';
                        item.parentElement.style.display = 'none';
                    }
                });
            });
        }

        // =============================
        // KEYBOARD NAVIGATION ENHANCEMENT
        // =============================
        document.addEventListener('keydown', function(e) {
            // Tab key navigation in mobile menu
            if (mobileMenu.classList.contains('open') && e.key === 'Tab') {
                const focusableElements = mobileMenu.querySelectorAll('a, button, input');
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                
                // Trap focus within mobile menu
                if (e.shiftKey && document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                } else if (!e.shiftKey && document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        });

        // =============================
        // INITIALIZE ON LOAD
        // =============================
        document.addEventListener('DOMContentLoaded', function() {
            // Add loading state to body
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.3s ease';
            
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 100);
            
            // Check office hours and update status
            const now = new Date();
            const hours = now.getHours();
            const isOfficeOpen = hours >= 10 && hours < 18;
            const statusIndicator = document.querySelector('.status-indicator');
            
            if (statusIndicator) {
                if (isOfficeOpen) {
                    statusIndicator.style.backgroundColor = '#10b981';
                    statusIndicator.title = 'कार्यालय सध्या उघडे आहे';
                } else {
                    statusIndicator.style.backgroundColor = '#ef4444';
                    statusIndicator.title = 'कार्यालय सध्या बंद आहे';
                    statusIndicator.style.animation = 'none';
                }
            }
            
            // Log page view (for analytics)
            console.log('ग्रामपंचायत भारसिंगी (सहजापूर) - वेबसाइट लोड झाली');
        });
