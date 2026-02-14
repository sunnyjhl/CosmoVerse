/* ============================================
   CosmoVerse - Main JavaScript
   Interactive Features & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initCursorGlow();
    initStarField();
    initShootingStars();
    initPageLoader();
    initScrollAnimations();
    initNavigation();
    initPlanetModals();
    initCountUpAnimations();
    initProgressBars();
    initCharts();
    initParallax();
});

/* ============================================
   Cursor Glow Effect
   ============================================ */
function initCursorGlow() {
    const cursorGlow = document.createElement('div');
    cursorGlow.className = 'cursor-glow';
    document.body.appendChild(cursorGlow);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        // Smooth follow effect
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;

        cursorGlow.style.left = cursorX + 'px';
        cursorGlow.style.top = cursorY + 'px';

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Dim cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursorGlow.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursorGlow.style.opacity = '0.4';
    });
}

/* ============================================
   Animated Star Field
   ============================================ */
function initStarField() {
    const starsContainer = document.createElement('div');
    starsContainer.className = 'stars-container';
    document.body.appendChild(starsContainer);

    const starCount = 200;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random position
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Random size
        const size = Math.random() * 2 + 1;
        
        // Random animation properties
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 5;
        const opacity = Math.random() * 0.8 + 0.2;
        
        // Random star type
        const type = Math.random();
        let starClass = 'star-field-1';
        if (type > 0.6) starClass = 'star-field-2';
        if (type > 0.9) starClass = 'star-field-3';

        star.style.cssText = `
            left: ${x}%;
            top: ${y}%;
            width: ${size}px;
            height: ${size}px;
            --duration: ${duration}s;
            --delay: ${delay}s;
            --opacity: ${opacity};
        `;
        star.classList.add(starClass);
        
        starsContainer.appendChild(star);
    }
}

/* ============================================
   Shooting Stars
   ============================================ */
function initShootingStars() {
    const starsContainer = document.querySelector('.stars-container');
    if (!starsContainer) return;

    const shootingStarCount = 5;

    for (let i = 0; i < shootingStarCount; i++) {
        createShootingStar(starsContainer, i * 3);
    }

    function createShootingStar(container, delay) {
        const star = document.createElement('div');
        star.className = 'shooting-star';
        
        const x = Math.random() * 80 + 10;
        const duration = Math.random() * 2 + 1.5;
        
        star.style.cssText = `
            top: ${x}%;
            --duration: ${duration}s;
            --delay: ${delay}s;
        `;
        
        container.appendChild(star);

        // Reset animation
        setInterval(() => {
            star.style.animation = 'none';
            star.offsetHeight; // Trigger reflow
            star.style.animation = `shooting ${duration}s ease-in-out infinite`;
        }, (duration + 2) * 1000);
    }
}

/* ============================================
   Page Loader
   ============================================ */
function initPageLoader() {
    const loader = document.querySelector('.page-loader');
    if (!loader) return;

    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 2000);
    });
}

/* ============================================
   Scroll Animations (Intersection Observer)
   ============================================ */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in');
    fadeElements.forEach(el => observer.observe(el));
}

/* ============================================
   Navigation
   ============================================ */
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Set active link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinksItems.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(10, 10, 15, 0.95)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
            } else {
                navbar.style.background = 'linear-gradient(180deg, rgba(10,10,15,0.95) 0%, transparent 100%)';
                navbar.style.boxShadow = 'none';
            }
        });
    }
}

/* ============================================
   Planet Modals
   ============================================ */
function initPlanetModals() {
    const modalOverlay = document.querySelector('.modal-overlay');
    if (!modalOverlay) return;

    const planetCards = document.querySelectorAll('.planet-card');
    const modalClose = document.querySelector('.modal-close');
    const modalContent = document.querySelector('.modal-content');

    // Planet data
    const planetData = {
        mercury: {
            name: 'Mercury',
            type: 'Terrestrial Planet',
            diameter: '4,879 km',
            distance: '77 million km',
            orbitalPeriod: '88 days',
            moons: '0',
            description: 'Mercury is the smallest planet in our solar system and closest to the Sun. Despite its proximity to the Sun, it is not the hottest planet. Its surface is covered with craters, similar to Earth\'s Moon.'
        },
        venus: {
            name: 'Venus',
            type: 'Terrestrial Planet',
            diameter: '12,104 km',
            distance: '41 million km',
            orbitalPeriod: '225 days',
            moons: '0',
            description: 'Venus is the second planet from the Sun and is Earth\'s closest neighbor. It has a thick, toxic atmosphere filled with carbon dioxide and is covered with sulfuric acid clouds.'
        },
        earth: {
            name: 'Earth',
            type: 'Terrestrial Planet',
            diameter: '12,742 km',
            distance: '149.6 million km',
            orbitalPeriod: '365.25 days',
            moons: '1',
            description: 'Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 71% of Earth\'s surface is covered with water.'
        },
        mars: {
            name: 'Mars',
            type: 'Terrestrial Planet',
            diameter: '6,779 km',
            distance: '225 million km',
            orbitalPeriod: '687 days',
            moons: '2',
            description: 'Mars is the fourth planet from the Sun and is often called the "Red Planet" due to iron oxide on its surface. It has the largest volcano and canyon in the solar system.'
        },
        jupiter: {
            name: 'Jupiter',
            type: 'Gas Giant',
            diameter: '139,820 km',
            distance: '778 million km',
            orbitalPeriod: '12 years',
            moons: '95',
            description: 'Jupiter is the largest planet in our solar system and is a gas giant. Its Great Red Spot is a storm that has been raging for over 400 years.'
        },
        saturn: {
            name: 'Saturn',
            type: 'Gas Giant',
            diameter: '116,460 km',
            distance: '1.4 billion km',
            orbitalPeriod: '29 years',
            moons: '146',
            description: 'Saturn is famous for its beautiful ring system, which is made of ice and rock. It is the second-largest planet in our solar system.'
        },
        uranus: {
            name: 'Uranus',
            type: 'Ice Giant',
            diameter: '50,724 km',
            distance: '2.9 billion km',
            orbitalPeriod: '84 years',
            moons: '28',
            description: 'Uranus is an ice giant with a unique characteristic - it rotates on its side. It has a blue-green color due to methane in its atmosphere.'
        },
        neptune: {
            name: 'Neptune',
            type: 'Ice Giant',
            diameter: '49,244 km',
            distance: '4.5 billion km',
            orbitalPeriod: '165 years',
            moons: '16',
            description: 'Neptune is the farthest planet from the Sun and is known for its deep blue color. It has the strongest winds in the solar system, reaching speeds of 2,100 km/h.'
        }
    };

    // Open modal on planet card click
    planetCards.forEach(card => {
        card.addEventListener('click', () => {
            const planetType = card.dataset.planet;
            const data = planetData[planetType];
            
            if (data) {
                // Update modal content
                document.querySelector('.modal-content h2').textContent = data.name;
                document.querySelector('.modal-planet-visual').className = `modal-planet-visual planet-${planetType}`;
                
                const infoItems = document.querySelectorAll('.modal-info-item strong');
                infoItems[0].textContent = data.type;
                infoItems[1].textContent = data.diameter;
                infoItems[2].textContent = data.distance;
                infoItems[3].textContent = data.orbitalPeriod;
                infoItems[4].textContent = data.moons;
                
                document.querySelector('.modal-description').textContent = data.description;
                
                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/* ============================================
   Count Up Animations
   ============================================ */
function initCountUpAnimations() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseInt(element.dataset.target);
                const suffix = element.dataset.suffix || '';
                const duration = 2000;
                
                animateValue(element, 0, target, duration, suffix);
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => observer.observe(stat));

    function animateValue(element, start, end, duration, suffix) {
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            
            const current = Math.floor(start + (end - start) * easeOutQuart);
            element.textContent = current.toLocaleString() + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }
}

/* ============================================
   Progress Bars
   ============================================ */
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    if (progressBars.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetWidth = bar.dataset.width;
                
                setTimeout(() => {
                    bar.style.width = targetWidth;
                }, 300);
                
                observer.unobserve(bar);
            }
        });
    }, observerOptions);

    progressBars.forEach(bar => observer.observe(bar));
}

/* ============================================
   Charts (Chart.js)
   ============================================ */
function initCharts() {
    const chartContainers = document.querySelectorAll('.chart-container');
    if (chartContainers.length === 0) return;

    // Check if Chart.js is loaded
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js not loaded');
        return;
    }

    chartContainers.forEach(container => {
        const canvas = document.createElement('canvas');
        container.appendChild(canvas);
        
        const chartType = container.dataset.chart || 'bar';
        
        if (chartType === 'planetComposition') {
            new Chart(canvas, {
                type: 'doughnut',
                data: {
                    labels: ['Hydrogen', 'Helium', 'Other'],
                    datasets: [{
                        data: [75, 23, 2],
                        backgroundColor: [
                            'rgba(0, 212, 255, 0.8)',
                            'rgba(123, 44, 191, 0.8)',
                            'rgba(255, 107, 107, 0.8)'
                        ],
                        borderColor: 'rgba(255, 255, 255, 0.1)',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: '#ffffff',
                                font: {
                                    family: "'Exo 2', sans-serif"
                                }
                            }
                        }
                    }
                }
            });
        }
        
        if (chartType === 'missionTimeline') {
            new Chart(canvas, {
                type: 'line',
                data: {
                    labels: ['1960s', '1970s', '1980s', '1990s', '2000s', '2010s', '2020s'],
                    datasets: [{
                        label: 'Space Missions',
                        data: [12, 25, 18, 32, 45, 38, 52],
                        borderColor: 'rgba(0, 212, 255, 1)',
                        backgroundColor: 'rgba(0, 212, 255, 0.1)',
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: {
                                color: '#ffffff',
                                font: {
                                    family: "'Exo 2', sans-serif"
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            ticks: { color: '#a0a0a0' },
                            grid: { color: 'rgba(255, 255, 255, 0.1)' }
                        },
                        y: {
                            ticks: { color: '#a0a0a0' },
                            grid: { color: 'rgba(255, 255, 255, 0.1)' }
                        }
                    }
                }
            });
        }
        
        if (chartType === 'explorationProgress') {
            new Chart(canvas, {
                type: 'bar',
                data: {
                    labels: ['Moon', 'Mars', 'Asteroids', 'Outer Planets', 'Beyond'],
                    datasets: [{
                        label: 'Exploration Progress (%)',
                        data: [100, 45, 30, 25, 5],
                        backgroundColor: [
                            'rgba(0, 212, 255, 0.8)',
                            'rgba(255, 107, 107, 0.8)',
                            'rgba(123, 44, 191, 0.8)',
                            'rgba(255, 206, 86, 0.8)',
                            'rgba(75, 192, 192, 0.8)'
                        ],
                        borderRadius: 10
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: {
                                color: '#ffffff',
                                font: {
                                    family: "'Exo 2', sans-serif"
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            ticks: { color: '#a0a0a0' },
                            grid: { display: false }
                        },
                        y: {
                            ticks: { color: '#a0a0a0' },
                            grid: { color: 'rgba(255, 255, 255, 0.1)' },
                            max: 100
                        }
                    }
                }
            });
        }
    });
}

/* ============================================
   Parallax Effect
   ============================================ */
function initParallax() {
    const parallaxSections = document.querySelectorAll('.parallax-section');
    if (parallaxSections.length === 0) return;

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        parallaxSections.forEach(section => {
            const speed = section.dataset.speed || 0.5;
            const bg = section.querySelector('.parallax-bg');
            
            if (bg) {
                const yPos = -(scrollY * speed);
                bg.style.transform = `translateY(${yPos}px)`;
            }
        });
    });
}

/* ============================================
   Smooth Page Transition
   ============================================ */
window.addEventListener('beforeunload', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
});

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease';
});
