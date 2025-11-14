/* ============================================
   L'atelierMD_ - Scripts JavaScript
   ============================================ */

(function() {
    'use strict';

    /* ============================================
       MENU BURGER - Toggle Navigation Mobile
       ============================================ */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');

    // Toggle menu burger
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Fermer le menu au clic sur un lien
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 767) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Fermer le menu si on redimensionne la fenêtre
    window.addEventListener('resize', function() {
        if (window.innerWidth > 767) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    /* ============================================
       SMOOTH SCROLL pour les ancres
       ============================================ */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignorer les liens vides ou vers #
            if (href === '#' || href === '') {
                return;
            }

            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ============================================
       ANIMATIONS AU SCROLL avec IntersectionObserver - Améliorées
       ============================================ */
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Ajouter un délai progressif pour un effet en cascade
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index % 3 * 100); // Délai de 0, 100, 200ms pour créer un effet cascade
            }
        });
    }, observerOptions);

    // Observer tous les éléments avec les classes d'animation
    const animatedElements = document.querySelectorAll('.fade-in, .slide-up');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    /* ============================================
       HEADER - Changement de style au scroll avec animations
       ============================================ */
    const header = document.getElementById('header');
    let lastScroll = 0;
    let ticking = false;

    function updateHeader() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            header.classList.add('scrolled');
            header.style.boxShadow = '0 4px 20px rgba(44, 44, 44, 0.15)';
            header.style.backgroundColor = 'rgba(250, 248, 244, 0.98)';
        } else {
            header.classList.remove('scrolled');
            header.style.boxShadow = '0 2px 10px rgba(44, 44, 44, 0.08)';
            header.style.backgroundColor = 'rgba(250, 248, 244, 0.95)';
        }

        lastScroll = currentScroll;
        ticking = false;
    }

    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(updateHeader);
            ticking = true;
        }
    });

    /* ============================================
       EFFET PARALLAX POUR LE HERO
       ============================================ */
    const heroImage = document.querySelector('.hero__image');
    if (heroImage) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const heroSection = document.querySelector('.hero');
            if (heroSection) {
                const heroHeight = heroSection.offsetHeight;
                if (scrolled < heroHeight) {
                    const parallaxSpeed = 0.5;
                    heroImage.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
                }
            }
        });
    }

    /* ============================================
       SLIDER TÉMOIGNAGES
       ============================================ */
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Masquer toutes les cartes
        testimonialCards.forEach(card => {
            card.classList.remove('active');
        });

        // Afficher la carte active
        if (testimonialCards[index]) {
            testimonialCards[index].classList.add('active');
        }

        // Mettre à jour les dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });

        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % testimonialCards.length;
        showSlide(next);
    }

    function startSlider() {
        // Changer de slide toutes les 5 secondes
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopSlider() {
        clearInterval(slideInterval);
    }

    // Gérer les clics sur les dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            stopSlider();
            showSlide(index);
            startSlider();
        });
    });

    // Démarrer le slider automatique
    if (testimonialCards.length > 0) {
        startSlider();

        // Pause au survol (optionnel)
        const sliderContainer = document.querySelector('.testimonials__slider');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', stopSlider);
            sliderContainer.addEventListener('mouseleave', startSlider);
        }
    }

    /* ============================================
       AMÉLIORATION UX - Lazy loading des images
       ============================================ */
    if ('loading' in HTMLImageElement.prototype) {
        // Le navigateur supporte le lazy loading natif
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.src;
        });
    } else {
        // Fallback pour les navigateurs plus anciens
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }

    /* ============================================
       ANIMATION DES CARTES AU SURVOL
       ============================================ */
    const cards = document.querySelectorAll('.prestation-card, .tarif-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    /* ============================================
       ANIMATION DES IMAGES DE GALERIE
       ============================================ */
    const galleryItems = document.querySelectorAll('.gallery__item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1.15)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });
    });

    /* ============================================
       INITIALISATION
       ============================================ */
    // S'assurer que le header est correctement positionné au chargement
    window.addEventListener('load', function() {
        // Afficher les éléments du hero immédiatement avec animation en cascade
        const heroElements = document.querySelectorAll('.hero .fade-in');
        heroElements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('visible');
            }, index * 150 + 100); // Délai progressif pour effet cascade
        });

        // Initialiser le header
        updateHeader();
    });

    // Animation au chargement de la page
    document.addEventListener('DOMContentLoaded', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });

    console.log('L\'atelierMD_ - Site chargé avec succès ✨');

})();

