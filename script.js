// ============================================
// BEM UNBI - Company Profile Website
// Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // ---------- INIT FUNCTION ----------
    const init = () => {
        initNavbar();
        initMobileMenu();
        initScrollAnimations();
        initTabs();
        initGaleriFilter();
        initGallery();
        initGaleriImageFallback();
        initLightbox();
        initForm();
        initBackToTop();
        initCountUp();
        initSmoothScroll();
        initActiveNavOnScroll();
        initKementerianAccordion();
        initKementerianFilter();
        initKabinetStats();
        initPhotoFallback();
        initMemberInteraction();
        initMemberSearch();
        initKegiatanImageFallback();
        initKegiatanStats();
        initKegiatanInteraction();
        initUpcomingCountdown();
    };

    // ---------- NAVBAR SCROLL EFFECT ----------
    const initNavbar = () => {
        const navbar = document.getElementById('navbar');
        let lastScroll = 0;
        let ticking = false;

        const handleScroll = () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(handleScroll);
                ticking = true;
            }
        });
    };

    // ---------- MOBILE MENU ----------
    const initMobileMenu = () => {
        const toggle = document.getElementById('navToggle');
        const menu = document.getElementById('navMenu');
        const links = menu.querySelectorAll('.nav-link');
        let isOpen = false;

        const openMenu = () => {
            isOpen = true;
            toggle.classList.add('active');
            menu.classList.add('active');
            document.body.style.overflow = 'hidden';
        };

        const closeMenu = () => {
            isOpen = false;
            toggle.classList.remove('active');
            menu.classList.remove('active');
            document.body.style.overflow = '';
        };

        toggle.addEventListener('click', () => {
            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        links.forEach(link => {
            link.addEventListener('click', () => {
                closeMenu();
            });
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (isOpen && !menu.contains(e.target) && !toggle.contains(e.target)) {
                closeMenu();
            }
        });

        // Close on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isOpen) {
                closeMenu();
            }
        });
    };

    // ---------- SCROLL ANIMATIONS ----------
    const initScrollAnimations = () => {
        const elements = document.querySelectorAll('.animate-on-scroll');

        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -80px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger animation for sibling elements
                    const parent = entry.target.parentElement;
                    const siblings = parent.querySelectorAll('.animate-on-scroll');
                    let delay = 0;

                    siblings.forEach((sibling, i) => {
                        if (sibling === entry.target) {
                            delay = i * 100;
                        }
                    });

                    setTimeout(() => {
                        entry.target.classList.add('animated');
                    }, Math.min(delay, 400));

                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        elements.forEach(el => observer.observe(el));
    };

    // ---------- TABS (Kegiatan) ----------
    const initTabs = () => {
        const tabBtns = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.dataset.tab;

                // Remove active from all
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));

                // Add active to clicked
                btn.classList.add('active');
                const targetContent = document.getElementById(`tab-${targetTab}`);
                if (targetContent) {
                    targetContent.classList.add('active');

                    // Re-trigger animations for newly visible content
                    const animElements = targetContent.querySelectorAll('.animate-on-scroll');
                    animElements.forEach((el, i) => {
                        el.classList.remove('animated');
                        setTimeout(() => {
                            el.classList.add('animated');
                        }, i * 100);
                    });
                }
            });
        });
    };

    // ---------- KEGIATAN IMAGE FALLBACK ----------
    const initKegiatanImageFallback = () => {
        const kegiatanImages = document.querySelectorAll('.kegiatan-img, .timeline-img');

        kegiatanImages.forEach(img => {
            // Handle error
            img.addEventListener('error', function () {
                this.classList.add('img-error');
            });

            // Check if already failed
            if (img.complete && img.naturalHeight === 0) {
                img.classList.add('img-error');
            }

            // Add loaded class for smooth transition
            img.addEventListener('load', function () {
                this.classList.add('img-loaded');
                this.classList.remove('img-error');
            });
        });
    };

    // ---------- KEGIATAN STATS COUNT UP ----------
    const initKegiatanStats = () => {
        const statNumbers = document.querySelectorAll('.keg-stat-number');
        let counted = false;

        const countUp = (el) => {
            const target = parseInt(el.dataset.target);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCount = () => {
                current += step;
                if (current < target) {
                    el.textContent = Math.ceil(current);
                    requestAnimationFrame(updateCount);
                } else {
                    // Format number
                    if (target >= 1000) {
                        el.textContent = target.toLocaleString('id-ID') + '+';
                    } else {
                        el.textContent = target + '+';
                    }
                }
            };

            updateCount();
        };

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counted) {
                    counted = true;
                    statNumbers.forEach((num, index) => {
                        setTimeout(() => {
                            countUp(num);
                        }, index * 250);
                    });
                    observer.disconnect();
                }
            });
        }, observerOptions);

        const statsSection = document.querySelector('.kegiatan-stats');
        if (statsSection) {
            observer.observe(statsSection);
        }
    };

    // ---------- KEGIATAN CARD INTERACTION ----------
    const initKegiatanInteraction = () => {
        const cards = document.querySelectorAll('.kegiatan-card');

        cards.forEach(card => {
            // Tilt effect on desktop
            card.addEventListener('mousemove', (e) => {
                if (window.innerWidth <= 768) return;

                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const tiltX = (y - centerY) / centerY * -2;
                const tiltY = (x - centerX) / centerX * 2;

                card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });

        // Timeline hover effect
        const timelineItems = document.querySelectorAll('.timeline-content');

        timelineItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                const img = item.querySelector('.timeline-img');
                if (img) {
                    img.style.transform = 'scale(1.08)';
                }
            });

            item.addEventListener('mouseleave', () => {
                const img = item.querySelector('.timeline-img');
                if (img) {
                    img.style.transform = '';
                }
            });
        });
    };

    // ---------- COUNTDOWN TIMER FOR UPCOMING ----------
    const initUpcomingCountdown = () => {
        const timelineItems = document.querySelectorAll('.timeline-item');

        timelineItems.forEach(item => {
            const dateText = item.querySelector('.timeline-date');
            if (!dateText) return;

            const dateStr = dateText.textContent.trim();
            // Parse Indonesian date format "20 April 2025"
            const months = {
                'Januari': 0, 'Februari': 1, 'Maret': 2, 'April': 3,
                'Mei': 4, 'Juni': 5, 'Juli': 6, 'Agustus': 7,
                'September': 8, 'Oktober': 9, 'November': 10, 'Desember': 11
            };

            const parts = dateStr.split(' ');
            if (parts.length !== 3) return;

            const day = parseInt(parts[0]);
            const month = months[parts[1]];
            const year = parseInt(parts[2]);

            if (isNaN(day) || month === undefined || isNaN(year)) return;

            const eventDate = new Date(year, month, day);
            const now = new Date();
            const diff = eventDate - now;

            if (diff > 0) {
                const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

                // Create countdown badge
                const countdownBadge = document.createElement('div');
                countdownBadge.className = 'countdown-badge';
                countdownBadge.innerHTML = `
                    <span class="countdown-number">${days}</span>
                    <span class="countdown-label">hari lagi</span>
                `;

                const textSection = item.querySelector('.timeline-text');
                if (textSection) {
                    const metaSection = textSection.querySelector('.timeline-meta');
                    if (metaSection) {
                        textSection.insertBefore(countdownBadge, metaSection);
                    }
                }
            }
        });
    };

    // ---------- GALERI FILTER ----------
    const initGaleriFilter = () => {
        const filterBtns = document.querySelectorAll('.galeri-filter-btn');
        const galeriItems = document.querySelectorAll('.galeri-item');
        const galeriCounter = document.getElementById('galeriCount');

        if (!filterBtns.length || !galeriItems.length) return;

        const updateCounter = () => {
            const visibleItems = document.querySelectorAll('.galeri-item:not(.galeri-hidden)');
            if (galeriCounter) {
                galeriCounter.textContent = visibleItems.length;
            }
        };

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.galeriFilter;

                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter items
                galeriItems.forEach((item, index) => {
                    const category = item.dataset.category;

                    if (filter === 'all' || category === filter) {
                        item.classList.remove('galeri-hidden');
                        item.classList.remove('galeri-animate');

                        setTimeout(() => {
                            item.classList.add('galeri-animate');
                        }, index * 60);
                    } else {
                        item.classList.add('galeri-hidden');
                        item.classList.remove('galeri-animate');
                    }
                });

                // Update counter
                setTimeout(updateCounter, 100);
            });
        });
    };

    // ---------- GALERI HOVER EFFECT ----------
    const initGallery = () => {
        const items = document.querySelectorAll('.galeri-item');

        items.forEach(item => {
            item.addEventListener('mouseenter', () => {
                items.forEach(other => {
                    if (other !== item && !other.classList.contains('galeri-hidden')) {
                        other.style.opacity = '0.5';
                        other.style.filter = 'grayscale(40%)';
                    }
                });
            });

            item.addEventListener('mouseleave', () => {
                items.forEach(other => {
                    other.style.opacity = '1';
                    other.style.filter = 'none';
                });
            });
        });
    };

    // ---------- GALERI IMAGE FALLBACK ----------
    const initGaleriImageFallback = () => {
        const images = document.querySelectorAll('.galeri-img');

        images.forEach(img => {
            img.addEventListener('error', function () {
                // Create fallback element
                const fallback = document.createElement('div');
                fallback.className = 'galeri-img-fallback';

                // Get caption for fallback text
                const parent = this.closest('.galeri-item');
                const caption = parent ? parent.dataset.caption : 'Foto';
                const shortCaption = caption.length > 30 ? caption.substring(0, 30) + '...' : caption;

                fallback.innerHTML = `
                    <span>📸</span>
                    <p>${shortCaption}</p>
                `;

                this.parentNode.replaceChild(fallback, this);
            });

            // Check if already failed
            if (img.complete && img.naturalHeight === 0) {
                img.dispatchEvent(new Event('error'));
            }
        });
    };

    // ---------- LIGHTBOX ENHANCED ----------
    const initLightbox = () => {
        const lightbox = document.getElementById('lightbox');
        const lightboxClose = document.getElementById('lightboxClose');
        const lightboxImage = document.getElementById('lightboxImage');
        const lightboxCaption = document.getElementById('lightboxCaption');
        const lightboxCounter = document.getElementById('lightboxCounter');
        const lightboxPrev = document.getElementById('lightboxPrev');
        const lightboxNext = document.getElementById('lightboxNext');

        let currentIndex = 0;
        let galeriItems = [];
        let touchStartX = 0;
        let touchEndX = 0;

        // Get visible gallery items
        const getVisibleItems = () => {
            return Array.from(document.querySelectorAll('.galeri-item:not(.galeri-hidden)'));
        };

        const openLightbox = (index) => {
            galeriItems = getVisibleItems();
            currentIndex = index;
            updateLightboxContent();
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        };

        const closeLightbox = () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
            lightboxImage.src = '';
        };

        const updateLightboxContent = () => {
            const item = galeriItems[currentIndex];
            if (!item) return;

            const img = item.querySelector('.galeri-img');
            const caption = item.dataset.caption || '';

            // Loading state
            lightboxImage.classList.add('loading');

            if (img) {
                lightboxImage.src = img.src;
                lightboxImage.alt = img.alt;

                lightboxImage.onload = () => {
                    lightboxImage.classList.remove('loading');
                };

                lightboxImage.onerror = () => {
                    lightboxImage.classList.remove('loading');
                    lightboxImage.src = '';
                    lightboxImage.alt = 'Gambar tidak tersedia';
                };
            } else {
                // Fallback image
                lightboxImage.src = '';
                lightboxImage.classList.remove('loading');
            }

            lightboxCaption.textContent = caption;
            lightboxCounter.textContent = `${currentIndex + 1} / ${galeriItems.length}`;

            // Update nav visibility
            lightboxPrev.style.opacity = currentIndex === 0 ? '0.3' : '1';
            lightboxPrev.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
            lightboxNext.style.opacity = currentIndex === galeriItems.length - 1 ? '0.3' : '1';
            lightboxNext.style.pointerEvents = currentIndex === galeriItems.length - 1 ? 'none' : 'auto';
        };

        const goToPrev = () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateLightboxContent();
            }
        };

        const goToNext = () => {
            if (currentIndex < galeriItems.length - 1) {
                currentIndex++;
                updateLightboxContent();
            }
        };

        // Click events on gallery items
        const bindGaleriClicks = () => {
            const items = document.querySelectorAll('.galeri-item');
            items.forEach(item => {
                item.addEventListener('click', () => {
                    const visibleItems = getVisibleItems();
                    const index = visibleItems.indexOf(item);
                    if (index !== -1) {
                        openLightbox(index);
                    }
                });
            });
        };

        bindGaleriClicks();

        // Close events
        lightboxClose.addEventListener('click', closeLightbox);

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target === lightbox.querySelector('.lightbox-content')) {
                closeLightbox();
            }
        });

        // Navigation events
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            goToPrev();
        });

        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            goToNext();
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;

            switch (e.key) {
                case 'Escape':
                    closeLightbox();
                    break;
                case 'ArrowLeft':
                    goToPrev();
                    break;
                case 'ArrowRight':
                    goToNext();
                    break;
            }
        });

        // Touch/Swipe support for mobile
        lightbox.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        lightbox.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        const handleSwipe = () => {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) < swipeThreshold) return;

            if (diff > 0) {
                // Swipe left = next
                goToNext();
            } else {
                // Swipe right = prev
                goToPrev();
            }
        };

        // Preload adjacent images
        const preloadAdjacentImages = () => {
            const prevIndex = currentIndex - 1;
            const nextIndex = currentIndex + 1;

            [prevIndex, nextIndex].forEach(idx => {
                if (idx >= 0 && idx < galeriItems.length) {
                    const item = galeriItems[idx];
                    const img = item.querySelector('.galeri-img');
                    if (img && img.src) {
                        const preload = new Image();
                        preload.src = img.src;
                    }
                }
            });
        };

        // Override updateLightboxContent to include preload
        const originalUpdate = updateLightboxContent;
        const enhancedUpdate = () => {
            originalUpdate();
            preloadAdjacentImages();
        };
    };

    // ---------- ASPIRASI FORM ----------
    const initForm = () => {
        const form = document.getElementById('aspirasiForm');
        const formSuccess = document.getElementById('formSuccess');
        const resetBtn = document.getElementById('resetForm');

        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple validation
            const pesan = form.querySelector('#pesan');
            const fakultas = form.querySelector('#fakultas');
            const kategori = form.querySelector('#kategori');

            if (!pesan.value.trim()) {
                shakeElement(pesan);
                pesan.focus();
                return;
            }

            if (!fakultas.value) {
                shakeElement(fakultas);
                fakultas.focus();
                return;
            }

            if (!kategori.value) {
                shakeElement(kategori);
                kategori.focus();
                return;
            }

            // Simulate submission
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Mengirim...</span>';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            setTimeout(() => {
                form.style.display = 'none';
                formSuccess.classList.add('show');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }, 1500);
        });

        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                form.reset();
                form.style.display = 'block';
                formSuccess.classList.remove('show');
            });
        }

        // Add focus effects
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });
            input.addEventListener('blur', () => {
                input.parentElement.classList.remove('focused');
            });
        });
    };

    const shakeElement = (el) => {
        el.style.borderColor = '#ef4444';
        el.style.animation = 'shake 0.5s ease';
        el.addEventListener('animationend', () => {
            el.style.animation = '';
        }, { once: true });
        el.addEventListener('input', () => {
            el.style.borderColor = '';
        }, { once: true });
    };

    // Add shake keyframes dynamically
    const shakeStyle = document.createElement('style');
    shakeStyle.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20% { transform: translateX(-8px); }
            40% { transform: translateX(8px); }
            60% { transform: translateX(-4px); }
            80% { transform: translateX(4px); }
        }
    `;
    document.head.appendChild(shakeStyle);

    // ---------- BACK TO TOP ----------
    const initBackToTop = () => {
        const btn = document.getElementById('backToTop');
        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    if (window.pageYOffset > 600) {
                        btn.classList.add('visible');
                    } else {
                        btn.classList.remove('visible');
                    }
                    ticking = false;
                });
                ticking = true;
            }
        });

        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    };

    // ---------- COUNT UP ANIMATION (lanjutan) ----------
    const initCountUp = () => {
        const statNumbers = document.querySelectorAll('.stat-number');
        let counted = false;

        const countUp = (el) => {
            const target = parseInt(el.dataset.target);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCount = () => {
                current += step;
                if (current < target) {
                    el.textContent = Math.ceil(current);
                    requestAnimationFrame(updateCount);
                } else {
                    el.textContent = target + '+';
                }
            };

            updateCount();
        };

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counted) {
                    counted = true;
                    statNumbers.forEach((num, index) => {
                        setTimeout(() => {
                            countUp(num);
                        }, index * 200);
                    });
                    observer.disconnect();
                }
            });
        }, observerOptions);

        statNumbers.forEach(num => observer.observe(num));
    };

    // ---------- SMOOTH SCROLL ----------
    const initSmoothScroll = () => {
        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;

                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    const navbarHeight = document.getElementById('navbar').offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    };

    // ---------- ACTIVE NAV ON SCROLL ----------
    const initActiveNavOnScroll = () => {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        let ticking = false;

        const updateActiveNav = () => {
            const scrollPos = window.pageYOffset + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });

            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(updateActiveNav);
                ticking = true;
            }
        });
    };

    // ---------- PARALLAX SHAPES ----------
    const initParallax = () => {
        const shapes = document.querySelectorAll('.shape');

        window.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth - 0.5;
            const mouseY = e.clientY / window.innerHeight - 0.5;

            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 8;
                const x = mouseX * speed;
                const y = mouseY * speed;

                shape.style.transform = `translate(${x}px, ${y}px)`;
            });
        });
    };

    // Only init parallax on desktop
    if (window.innerWidth > 768) {
        initParallax();
    }

    // ---------- TYPING EFFECT FOR HERO (Optional Enhancement) ----------
    const initTypingEffect = () => {
        const heroTitle = document.querySelector('.hero-title');
        if (!heroTitle) return;

        const goldSpans = heroTitle.querySelectorAll('.text-gold');
        goldSpans.forEach(span => {
            span.style.opacity = '0';
            span.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            span.style.transform = 'translateY(10px)';
        });

        setTimeout(() => {
            goldSpans.forEach((span, index) => {
                setTimeout(() => {
                    span.style.opacity = '1';
                    span.style.transform = 'translateY(0)';
                }, index * 300);
            });
        }, 800);
    };

    initTypingEffect();

    // ---------- EASTER EGG: Konami Code ----------
    const initEasterEgg = () => {
        const konamiCode = [
            'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
            'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
            'KeyB', 'KeyA'
        ];
        let konamiIndex = 0;

        document.addEventListener('keydown', (e) => {
            if (e.code === konamiCode[konamiIndex]) {
                konamiIndex++;
                if (konamiIndex === konamiCode.length) {
                    activateEasterEgg();
                    konamiIndex = 0;
                }
            } else {
                konamiIndex = 0;
            }
        });

        const activateEasterEgg = () => {
            const colors = ['#ecce26', '#01092e', '#ffffff', '#f5e06a'];
            for (let i = 0; i < 50; i++) {
                createConfetti(colors[Math.floor(Math.random() * colors.length)]);
            }
        };

        const createConfetti = (color) => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                top: -10px;
                left: ${Math.random() * 100}vw;
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                background: ${color};
                border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
                pointer-events: none;
                z-index: 9999;
                animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
            `;
            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 5000);
        };

        // Add confetti animation
        const confettiStyle = document.createElement('style');
        confettiStyle.textContent = `
            @keyframes confettiFall {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(100vh) rotate(${Math.random() * 720}deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(confettiStyle);
    };

    initEasterEgg();

    // ---------- PERFORMANCE: Lazy load sections ----------
    const initLazyLoad = () => {
        const heavySections = document.querySelectorAll('.galeri-grid, .departemen-grid');

        const lazyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('loaded');
                    lazyObserver.unobserve(entry.target);
                }
            });
        }, {
            rootMargin: '200px'
        });

        heavySections.forEach(section => lazyObserver.observe(section));
    };

    initLazyLoad();

    // ---------- ACCESSIBILITY: Focus trap for mobile menu ----------
    const initAccessibility = () => {
        const menu = document.getElementById('navMenu');
        const toggle = document.getElementById('navToggle');

        const focusableElements = menu.querySelectorAll(
            'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];

        menu.addEventListener('keydown', (e) => {
            if (e.key !== 'Tab') return;

            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        });
    };

    initAccessibility();

    // ---------- RESIZE HANDLER ----------
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Reset mobile menu on resize to desktop
            if (window.innerWidth > 768) {
                const menu = document.getElementById('navMenu');
                const toggle = document.getElementById('navToggle');
                menu.classList.remove('active');
                toggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        }, 250);
    });

    // ---------- INITIALIZE EVERYTHING ----------
    init();

    // Log for developers
    console.log(
        '%c🎓 BEM UNBI Website %c Kabinet Harmoni Karya 2024/2025 ',
        'background: #01092e; color: #ecce26; padding: 8px 12px; border-radius: 4px 0 0 4px; font-weight: bold;',
        'background: #ecce26; color: #01092e; padding: 8px 12px; border-radius: 0 4px 4px 0; font-weight: bold;'
    );
    console.log('💡 Hint: Try the Konami Code! ↑↑↓↓←→←→BA');

});

// ---------- KEMENTERIAN ACCORDION ----------
const initKementerianAccordion = () => {
    const cards = document.querySelectorAll('.kementerian-card');

    cards.forEach(card => {
        const header = card.querySelector('.kementerian-header');
        const body = card.querySelector('.kementerian-body');
        const toggle = card.querySelector('.kementerian-toggle');

        if (!header || !body) return;

        header.addEventListener('click', () => {
            const isOpen = card.classList.contains('open');

            // Optional: tutup semua dulu (accordion mode)
            // Hapus baris ini jika ingin bisa buka banyak sekaligus
            cards.forEach(otherCard => {
                if (otherCard !== card && otherCard.classList.contains('open')) {
                    otherCard.classList.remove('open');
                }
            });

            // Toggle current card
            if (isOpen) {
                card.classList.remove('open');
            } else {
                card.classList.add('open');

                // Scroll ke card yang dibuka
                setTimeout(() => {
                    const navbarHeight = document.getElementById('navbar').offsetHeight;
                    const cardTop = card.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
                    window.scrollTo({
                        top: cardTop,
                        behavior: 'smooth'
                    });
                }, 300);
            }
        });

        // Keyboard accessibility
        header.setAttribute('tabindex', '0');
        header.setAttribute('role', 'button');
        header.setAttribute('aria-expanded', 'false');

        header.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                header.click();
            }
        });

        // Update aria-expanded
        const observer = new MutationObserver(() => {
            header.setAttribute('aria-expanded', card.classList.contains('open'));
        });
        observer.observe(card, { attributes: true, attributeFilter: ['class'] });
    });
};

// ---------- KEMENTERIAN FILTER ----------
const initKementerianFilter = () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const kementerianCards = document.querySelectorAll('.kementerian-card');

    if (!filterBtns.length || !kementerianCards.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;

            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter cards
            kementerianCards.forEach((card, index) => {
                const kementerian = card.dataset.kementerian;

                // Close all cards first
                card.classList.remove('open');

                if (filter === 'all' || kementerian === filter) {
                    card.classList.remove('hidden');
                    card.classList.remove('filter-animate');

                    // Stagger animation
                    setTimeout(() => {
                        card.classList.add('filter-animate');
                    }, index * 80);
                } else {
                    card.classList.add('hidden');
                    card.classList.remove('filter-animate');
                }
            });

            // If single filter, auto-open the card
            if (filter !== 'all') {
                setTimeout(() => {
                    const visibleCards = document.querySelectorAll('.kementerian-card:not(.hidden)');
                    if (visibleCards.length === 1) {
                        visibleCards[0].classList.add('open');
                    }
                }, 400);
            }
        });
    });
};

// ---------- KABINET STATS COUNT UP ----------
const initKabinetStats = () => {
    const statNumbers = document.querySelectorAll('.kab-stat-number');
    let counted = false;

    const countUp = (el) => {
        const target = parseInt(el.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCount = () => {
            current += step;
            if (current < target) {
                el.textContent = Math.ceil(current);
                requestAnimationFrame(updateCount);
            } else {
                el.textContent = target + '+';
            }
        };

        updateCount();
    };

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counted) {
                counted = true;
                statNumbers.forEach((num, index) => {
                    setTimeout(() => {
                        countUp(num);
                    }, index * 200);
                });
                observer.disconnect();
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.kabinet-stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
};

// ---------- MEMBER PHOTO FALLBACK ----------
const initPhotoFallback = () => {
    const photos = document.querySelectorAll('.member-photo img, .pimpinan-img, .sekben-img');

    photos.forEach(img => {
        img.addEventListener('error', function () {
            this.style.display = 'none';
        });

        // Check if already failed
        if (img.complete && img.naturalHeight === 0) {
            img.style.display = 'none';
        }
    });
};

// ---------- MEMBER CARD HOVER SOUND (Optional) ----------
const initMemberInteraction = () => {
    const memberCards = document.querySelectorAll('.member-card');

    memberCards.forEach(card => {
        // Tilt effect on hover
        card.addEventListener('mousemove', (e) => {
            if (window.innerWidth <= 768) return;

            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const tiltX = (y - centerY) / centerY * -3;
            const tiltY = (x - centerX) / centerX * 3;

            card.style.transform = `perspective(500px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-3px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
};

// ---------- SEARCH MEMBER (Bonus) ----------
const initMemberSearch = () => {
    // Create search bar dynamically
    const filterSection = document.querySelector('.kementerian-filter');
    if (!filterSection) return;

    const searchWrapper = document.createElement('div');
    searchWrapper.className = 'member-search-wrapper';
    searchWrapper.innerHTML = `
            <div class="member-search">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="8"/>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <input type="text" id="memberSearch" placeholder="Cari nama anggota..." class="member-search-input">
                <button class="search-clear" id="searchClear" style="display:none">&times;</button>
            </div>
            <p class="search-result" id="searchResult" style="display:none"></p>
        `;

    filterSection.appendChild(searchWrapper);

    const searchInput = document.getElementById('memberSearch');
    const searchClear = document.getElementById('searchClear');
    const searchResult = document.getElementById('searchResult');

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const allMembers = document.querySelectorAll('.member-card');
        const allKementerian = document.querySelectorAll('.kementerian-card');
        let matchCount = 0;

        // Show/hide clear button
        searchClear.style.display = query ? 'flex' : 'none';

        if (!query) {
            // Reset all
            allMembers.forEach(m => {
                m.style.display = '';
                m.style.order = '';
                m.classList.remove('search-highlight');
            });
            allKementerian.forEach(k => {
                k.classList.remove('hidden');
                k.classList.remove('open');
            });
            searchResult.style.display = 'none';

            // Reset filter buttons
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
            return;
        }

        allKementerian.forEach(kementerian => {
            const members = kementerian.querySelectorAll('.member-card');
            let hasMatch = false;

            members.forEach(member => {
                const name = member.querySelector('h4').textContent.toLowerCase();
                if (name.includes(query)) {
                    member.style.display = '';
                    member.classList.add('search-highlight');
                    hasMatch = true;
                    matchCount++;
                } else {
                    member.style.display = 'none';
                    member.classList.remove('search-highlight');
                }
            });

            if (hasMatch) {
                kementerian.classList.remove('hidden');
                kementerian.classList.add('open');
            } else {
                kementerian.classList.add('hidden');
                kementerian.classList.remove('open');
            }
        });

        // Update filter buttons
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));

        // Show result count
        searchResult.style.display = 'block';
        searchResult.textContent = matchCount > 0
            ? `Ditemukan ${matchCount} anggota`
            : 'Tidak ditemukan anggota dengan nama tersebut';
        searchResult.style.color = matchCount > 0 ? 'var(--gold-dark)' : '#ef4444';
    });

    searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input'));
        searchInput.focus();
    });
};

// ========== PROFILE MODAL (KABINET) ==========
(() => {
  const modal = document.getElementById("profileModal");
  if (!modal) return;

  const modalImg = document.getElementById("profileModalImg");
  const modalRole = document.getElementById("profileModalRole");
  const modalName = document.getElementById("profileModalName");
  const modalNim = document.getElementById("profileModalNim");
  const modalProdi = document.getElementById("profileModalProdi");
  const modalQuote = document.getElementById("profileModalQuote");

  let lastFocusedEl = null;

  // Set tabindex/role biar semua card bisa diakses keyboard tanpa edit HTML satu-satu
  const cards = document.querySelectorAll(
    ".kabinet .pimpinan-card, .kabinet .sekben-card, .kabinet .member-card"
  );

  cards.forEach((card) => {
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    // Optional: label aksesibilitas
    const nameEl = card.querySelector("h3, h4");
    if (nameEl) card.setAttribute("aria-label", `Lihat profil ${nameEl.textContent.trim()}`);
  });

  function openModal(data) {
    lastFocusedEl = document.activeElement;

    modalImg.src = data.imgSrc || "";
    modalImg.alt = data.imgAlt || data.name || "Foto profil";

    modalRole.textContent = data.role || "";
    modalName.textContent = data.name || "";

    modalNim.textContent = data.nim || "-";
    modalProdi.textContent = data.prodi || "-";

    if (data.quote) {
      modalQuote.style.display = "block";
      modalQuote.textContent = data.quote;
    } else {
      modalQuote.style.display = "none";
      modalQuote.textContent = "";
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");

    // fokus ke tombol close agar accessible
    const closeBtn = modal.querySelector("[data-profile-close]");
    closeBtn?.focus();
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastFocusedEl) lastFocusedEl.focus();
  }

  function extractProfileData(card) {
    const imgEl = card.querySelector("img");
    const nameEl = card.querySelector("h3, h4");

    // Role: pimpinan-role / sekben-role / member-badge
    const roleEl =
      card.querySelector(".pimpinan-role") ||
      card.querySelector(".sekben-role") ||
      card.querySelector(".member-badge");

    // NIM & Prodi: beda struktur tiap card, kita coba ambil yang paling umum
    const nimEl =
      card.querySelector(".pimpinan-details .detail-item:nth-child(1) span") ||
      card.querySelector(".sekben-details .detail-chip:nth-child(1)") ||
      card.querySelector(".member-details .member-detail-row:nth-child(1) span");

    const prodiEl =
      card.querySelector(".pimpinan-details .detail-item:nth-child(2) span") ||
      card.querySelector(".sekben-details .detail-chip:nth-child(2)") ||
      card.querySelector(".member-details .member-detail-row:nth-child(2) span");

    // Quote hanya ada di pimpinan (blockquote)
    const quoteEl = card.querySelector("blockquote");

    return {
      imgSrc: imgEl?.getAttribute("src") || "",
      imgAlt: imgEl?.getAttribute("alt") || "",
      name: nameEl?.textContent.trim() || "",
      role: roleEl?.textContent.trim() || "",
      nim: nimEl?.textContent.trim() || "",
      prodi: prodiEl?.textContent.trim() || "",
      quote: quoteEl?.textContent.replace(/(^"|"$)/g, "").trim() || ""
    };
  }

  // Click handler (event delegation) khusus area kabinet
  const kabinetSection = document.getElementById("kabinet");
  kabinetSection?.addEventListener("click", (e) => {
    // Jangan trigger kalau klik tombol toggle kementerian (accordion)
    if (e.target.closest(".kementerian-toggle")) return;

    const card = e.target.closest(".pimpinan-card, .sekben-card, .member-card");
    if (!card) return;

    const data = extractProfileData(card);
    openModal(data);
  });

  // Keyboard open (Enter / Space)
  kabinetSection?.addEventListener("keydown", (e) => {
    const isEnter = e.key === "Enter";
    const isSpace = e.key === " ";
    if (!isEnter && !isSpace) return;

    const card = e.target.closest(".pimpinan-card, .sekben-card, .member-card");
    if (!card) return;

    e.preventDefault();
    const data = extractProfileData(card);
    openModal(data);
  });

  // Close modal (overlay / tombol close)
  modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-profile-close]")) closeModal();
  });

  // Close modal (ESC)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
})();