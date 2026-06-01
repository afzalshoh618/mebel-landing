document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // --- 2. Header Style On Scroll ---
    const header = document.getElementById('header');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initially

    // --- 3. Scroll Reveal Animation using IntersectionObserver ---
    const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Once it is revealed, no need to track it anymore
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 4. Active Nav Item On Scroll ---
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 180)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // --- 5. Catalog Filter Logic ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    const filterProducts = (category) => {
        productCards.forEach(card => {
            const itemType = card.getAttribute('data-item');
            if (category === 'all' || itemType === category) {
                card.style.display = 'flex';
                // Trigger tiny entry transition
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    };

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filterValue = btn.getAttribute('data-filter');
            filterProducts(filterValue);
        });
    });

    // Link category cards click to shop filter
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            
            // Highlight matching filter button
            filterButtons.forEach(btn => {
                if (btn.getAttribute('data-filter') === category) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });

            // Filter products
            filterProducts(category);

            // Scroll smoothly to products section
            const productsSection = document.getElementById('products');
            if (productsSection) {
                window.scrollTo({
                    top: productsSection.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 6. Testimonial Carousel ---
    const slides = document.querySelectorAll('.testimonial-slide');
    const nextBtn = document.getElementById('slider-next');
    const prevBtn = document.getElementById('slider-prev');
    let currentSlide = 0;

    const showSlide = (n) => {
        slides.forEach(slide => {
            slide.classList.remove('active', 'prev');
        });
        
        // Remove active from current, set prev class
        const previousIndex = currentSlide;
        
        currentSlide = (n + slides.length) % slides.length;
        
        slides[previousIndex].classList.add('prev');
        slides[currentSlide].classList.add('active');
    };

    if (nextBtn && prevBtn && slides.length > 0) {
        nextBtn.addEventListener('click', () => {
            showSlide(currentSlide + 1);
        });

        prevBtn.addEventListener('click', () => {
            showSlide(currentSlide - 1);
        });

        // Auto slide every 6 seconds
        let autoSlideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 6000);

        // Reset interval on manual control
        const resetInterval = () => {
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(() => {
                showSlide(currentSlide + 1);
            }, 6000);
        };

        nextBtn.addEventListener('click', resetInterval);
        prevBtn.addEventListener('click', resetInterval);
    }

    // --- 7. Buy / Order Modal Popup Flow ---
    const orderModal = document.getElementById('order-modal');
    const modalClose = document.getElementById('modal-close');
    const modalSuccessCloseBtn = document.getElementById('modal-success-close-btn');
    const modalFormState = document.getElementById('modal-form-state');
    const modalSuccessState = document.getElementById('modal-success-state');
    const selectedProductName = document.getElementById('selected-product-name');
    const modalHiddenProduct = document.getElementById('modal-hidden-product');
    const contactFormSelect = document.getElementById('form-product');
    
    const openModal = (productName) => {
        if (selectedProductName) selectedProductName.textContent = productName;
        if (modalHiddenProduct) modalHiddenProduct.value = productName;
        
        // Reset states
        modalFormState.style.display = 'block';
        modalSuccessState.style.display = 'none';
        
        orderModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    };

    const closeModal = () => {
        orderModal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Unlock background scroll
    };

    // Attach buy triggers to catalog buttons
    const buyButtons = document.querySelectorAll('.order-trigger');
    buyButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productName = btn.getAttribute('data-product') || 'Mebel model';
            openModal(productName);
        });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalSuccessCloseBtn) modalSuccessCloseBtn.addEventListener('click', closeModal);
    
    // Close modal by clicking outside content
    if (orderModal) {
        orderModal.addEventListener('click', (e) => {
            if (e.target === orderModal) {
                closeModal();
            }
        });
    }

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && orderModal.classList.contains('active')) {
            closeModal();
        }
    });

    // --- 8. Order Modal Form Submit ---
    const modalOrderForm = document.getElementById('modal-order-form');
    if (modalOrderForm) {
        modalOrderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('modal-name').value;
            const phone = document.getElementById('modal-phone').value;
            const product = modalHiddenProduct.value;
            const note = document.getElementById('modal-notes').value;

            console.log('Order Submitted:', { name, phone, product, note });
            
            // Switch to success state
            modalFormState.style.display = 'none';
            modalSuccessState.style.display = 'block';
            modalOrderForm.reset();
        });
    }

    // --- 9. Inline Contact Form Submit ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('form-name').value;
            const phone = document.getElementById('form-phone').value;
            const product = contactFormSelect.value;
            const message = document.getElementById('form-message').value;

            console.log('Contact Inquiry Submitted:', { name, phone, product, message });
            
            // Open modal to show success state!
            openModal(product);
            modalFormState.style.display = 'none';
            modalSuccessState.style.display = 'block';
            
            contactForm.reset();
        });
    }

    // --- 10. Newsletter Form Submit ---
    const subscribeForm = document.getElementById('subscribe-form');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = subscribeForm.querySelector('.subscribe-input').value;
            console.log('Newsletter Subscription:', email);
            
            // Visual feedback on subscribe button
            const btn = subscribeForm.querySelector('.subscribe-btn');
            const origHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-check"></i>';
            btn.style.backgroundColor = 'var(--accent-gold)';
            btn.style.color = 'var(--cream-light)';
            
            subscribeForm.reset();
            
            setTimeout(() => {
                btn.innerHTML = origHTML;
                btn.style.backgroundColor = '';
                btn.style.color = '';
            }, 3000);
        });
    }
});
