
        // Gallery Images Data
        const galleryImages = [
            { src: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&w=600&h=800&fit=crop', category: 'evening', title: 'Evening Elegance' },
            { src: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&w=600&h=800&fit=crop', category: 'casual', title: 'Casual Chic' },
            { src: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?ixlib=rb-4.0.3&w=600&h=800&fit=crop', category: 'formal', title: 'Business Professional' },
            { src: 'https://images.unsplash.com/photo-1566174043390-7ba8b5d21918?ixlib=rb-4.0.3&w=600&h=800&fit=crop', category: 'bridal', title: 'Bridal Dreams' },
            { src: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?ixlib=rb-4.0.3&w=600&h=800&fit=crop', category: 'formal', title: 'Executive Style' },
            { src: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&w=600&h=800&fit=crop', category: 'evening', title: 'Red Carpet Ready' },
            { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&w=600&h=800&fit=crop', category: 'casual', title: 'Weekend Comfort' },
            { src: 'https://images.unsplash.com/photo-1566174043390-7ba8b5d21918?ixlib=rb-4.0.3&w=600&h=800&fit=crop', category: 'bridal', title: 'Wedding Bells' }
            
            
           
        ];

        // Navigation functionality
        function initNavigation() {
            const navLinks = document.querySelectorAll('.nav-link');
            const pageElements = document.querySelectorAll('.page-section');
            const menuToggle = document.getElementById('menu-toggle');
            const nav = document.getElementById('nav');

            // Handle page navigation
            function showPage(pageId) {
                // Hide all pages
                pageElements.forEach(page => page.classList.remove('active'));
                
                // Show selected page
                const targetPage = document.getElementById(`${pageId}-page`);
                if (targetPage) {
                    targetPage.classList.add('active');
                }

                // Update active nav link
                navLinks.forEach(link => link.classList.remove('active'));
                document.querySelector(`[data-page="${pageId}"]`).classList.add('active');

                // Close mobile menu
                nav.classList.remove('active');
                menuToggle.classList.remove('active');

                // Scroll to top
                window.scrollTo(0, 0);
            }

            // Add click event to nav links
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const pageId = link.getAttribute('data-page');
                    showPage(pageId);
                });
            });

            // Handle all elements with data-page attribute
            document.addEventListener('click', (e) => {
                const element = e.target.closest('[data-page]');
                if (element && !element.classList.contains('nav-link')) {
                    e.preventDefault();
                    const pageId = element.getAttribute('data-page');
                    showPage(pageId);
                }
            });

            // Mobile menu toggle
            menuToggle.addEventListener('click', () => {
                nav.classList.toggle('active');
                menuToggle.classList.toggle('active');
            });

            // Close mobile menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
                    nav.classList.remove('active');
                    menuToggle.classList.remove('active');
                }
            });
        }

        // Header scroll effect
        function initHeaderScroll() {
            const header = document.getElementById('header');
            
            window.addEventListener('scroll', () => {
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
        }

        // Testimonial slider
        function initTestimonialSlider() {
            const slides = document.querySelectorAll('.testimonial-slide');
            const dots = document.querySelectorAll('.dot');
            const prevBtn = document.querySelector('.testimonial-prev');
            const nextBtn = document.querySelector('.testimonial-next');
            let currentSlide = 0;

            function showSlide(index) {
                slides.forEach(slide => slide.classList.remove('active'));
                dots.forEach(dot => dot.classList.remove('active'));
                
                slides[index].classList.add('active');
                dots[index].classList.add('active');
                
                currentSlide = index;
            }

            function nextSlide() {
                const next = (currentSlide + 1) % slides.length;
                showSlide(next);
            }

            function prevSlide() {
                const prev = (currentSlide - 1 + slides.length) % slides.length;
                showSlide(prev);
            }

            // Event listeners
            nextBtn.addEventListener('click', nextSlide);
            prevBtn.addEventListener('click', prevSlide);
            
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => showSlide(index));
            });

            // Auto-play
            setInterval(nextSlide, 5000);
        }

        // Gallery functionality
        function initGallery() {
            const galleryContainer = document.querySelector('.gallery-container');
            const filterButtons = document.querySelectorAll('.filter-btn');
            const lightbox = document.getElementById('lightbox');
            const lightboxImage = document.getElementById('lightbox-image');
            const lightboxClose = document.getElementById('lightbox-close');

            // Populate gallery
            function populateGallery(filter = 'all') {
                galleryContainer.innerHTML = '';
                
                const filteredImages = filter === 'all' 
                    ? galleryImages 
                    : galleryImages.filter(img => img.category === filter);

                filteredImages.forEach(image => {
                    const galleryItem = document.createElement('div');
                    galleryItem.className = 'gallery-item';
                    galleryItem.setAttribute('data-category', image.category);
                    
                    galleryItem.innerHTML = `
                        <img src="${image.src}" alt="${image.title}" class="lazy-load" loading="lazy">
                        <div class="gallery-overlay">
                            <h3>${image.title}</h3>
                        </div>
                    `;
                    
                    galleryItem.addEventListener('click', () => {
                        lightboxImage.src = image.src;
                        lightboxImage.alt = image.title;
                        lightbox.classList.add('active');
                    });
                    
                    galleryContainer.appendChild(galleryItem);
                });

                // Trigger lazy loading
                lazyLoadImages();
            }

            // Filter functionality
            filterButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    filterButtons.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    
                    const filter = btn.getAttribute('data-filter');
                    populateGallery(filter);
                });
            });

            // Lightbox functionality
            lightboxClose.addEventListener('click', () => {
                lightbox.classList.remove('active');
            });

            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    lightbox.classList.remove('active');
                }
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    lightbox.classList.remove('active');
                }
            });

            // Initial gallery population
            populateGallery();
        }

        // Contact form functionality
        function initContactForm() {
            const form = document.getElementById('contact-form');
            
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const formData = new FormData(form);
                const data = Object.fromEntries(formData);
                
                // Validate form
                if (!validateForm(data)) {
                    return;
                }
                
                // Create WhatsApp message
                const message = createWhatsAppMessage(data);
                const whatsappUrl = `https://wa.me/2348103325314?text=${encodeURIComponent(message)}`;
                
                // Open WhatsApp
                window.open(whatsappUrl, '_blank');
                
                // Show success message
                showNotification('Message sent! You will be redirected to WhatsApp.', 'success');
                
                // Reset form
                form.reset();
            });
        }

        function validateForm(data) {
            const requiredFields = ['name', 'email', 'phone', 'service', 'message', 'consent'];
            const errors = [];

            requiredFields.forEach(field => {
                if (!data[field]) {
                    errors.push(`${field.replace('-', ' ')} is required`);
                }
            });

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (data.email && !emailRegex.test(data.email)) {
                errors.push('Please enter a valid email address');
            }

            // Phone validation
            const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
            if (data.phone && !phoneRegex.test(data.phone)) {
                errors.push('Please enter a valid phone number');
            }

            if (errors.length > 0) {
                showNotification(errors.join('\n'), 'error');
                return false;
            }

            return true;
        }

        function createWhatsAppMessage(data) {
            const serviceNames = {
                'custom-tailoring': 'Custom Tailoring',
                'fashion-design': 'Fashion Design',
                'alterations': 'Alterations',
                'bridal': 'Bridal Collection',
                'consultation': 'Style Consultation'
            };

            let message = `Hello! I'm interested in your fashion design services.\n\n`;
            message += `*Contact Information:*\n`;
            message += `Name: ${data.name}\n`;
            message += `Email: ${data.email}\n`;
            message += `Phone: ${data.phone}\n\n`;
            message += `*Service Interested In:* ${serviceNames[data.service] || data.service}\n`;
            
            if (data.date) {
                message += `*Preferred Consultation Date:* ${data.date}\n`;
            }
            
            message += `\n*Message:*\n${data.message}`;
            
            return message;
        }

        function showNotification(message, type = 'info') {
            // Create notification element
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 4px;
                color: white;
                z-index: 10000;
                font-weight: 500;
                max-width: 400px;
                word-wrap: break-word;
                white-space: pre-line;
                ${type === 'success' ? 'background-color: var(--accent-green);' : 'background-color: var(--accent-red);'}
            `;
            notification.textContent = message;
            
            document.body.appendChild(notification);
            
            // Remove notification after 5 seconds
            setTimeout(() => {
                notification.remove();
            }, 5000);
        }

        // Lazy loading functionality
        function lazyLoadImages() {
            const images = document.querySelectorAll('.lazy-load:not(.loaded)');
            
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        }

        // Smooth scrolling for anchor links
        function initSmoothScrolling() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
        }

        // Initialize all functionality when DOM is loaded
        document.addEventListener('DOMContentLoaded', function() {
            initNavigation();
            initHeaderScroll();
            initTestimonialSlider();
            initGallery();
            initContactForm();
            lazyLoadImages();
            initSmoothScrolling();

            // Set minimum date for consultation date input
            const dateInput = document.getElementById('date');
            if (dateInput) {
                const today = new Date().toISOString().split('T')[0];
                dateInput.setAttribute('min', today);
            }

            // Add loading animation
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 100);
        });

        // Performance optimization
        let ticking = false;
        function requestTick() {
            if (!ticking) {
                requestAnimationFrame(updateScrollEffects);
                ticking = true;
            }
        }

        function updateScrollEffects() {
            // Update scroll-dependent effects here
            ticking = false;
        }

        window.addEventListener('scroll', requestTick);

        // Service Worker for caching (optional)
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then(registration => console.log('SW registered'))
                    .catch(registrationError => console.log('SW registration failed'));
            });
        }
    