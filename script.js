document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ==========================================================================
    // 00. OPENING SCREEN / PRELOADER LOGIC (short and failure-safe)
    // ==========================================================================
    const preloader = document.getElementById('preloader');
    const body = document.body;

    if (preloader) {
        let hasSeenPreloader = false;
        try {
            hasSeenPreloader = sessionStorage.getItem('hasSeenPreloader') === 'true';
        } catch (error) {
            // Storage can be blocked; the page must still open.
        }

        if (hasSeenPreloader || prefersReducedMotion) {
            preloader.remove();
            body.classList.remove('no-scroll');
        } else {
            body.classList.add('no-scroll');

            const progressBar = document.getElementById('progressBar');
            const progressCounter = document.getElementById('progressCounter');
            const preloaderContent = document.querySelector('.preloader-content');
            const letters = document.querySelectorAll('.preloader-title .letter');

            letters.forEach((letter, index) => {
                setTimeout(() => {
                    letter.classList.add('revealed');
                }, 100 + (index * 70));
            });

            let progress = 0;
            const interval = 20;
            const duration = 600;
            const step = 100 / (duration / interval);

            const finishPreloader = () => {
                preloader.classList.add('slide-up');
                body.classList.remove('no-scroll');
                try {
                    sessionStorage.setItem('hasSeenPreloader', 'true');
                } catch (error) {
                    // Ignore storage errors; the intro still finishes.
                }
                setTimeout(() => preloader.remove(), 800);
            };

            const progressInterval = setInterval(() => {
                progress += step;

                let visualProgress = progress + (Math.random() * 2);
                if (visualProgress >= 100) visualProgress = 100;

                progressBar.style.width = `${visualProgress}%`;
                progressCounter.textContent = `${Math.floor(visualProgress)}%`;

                if (progress >= 100) {
                    clearInterval(progressInterval);
                    progressBar.style.width = '100%';
                    progressCounter.textContent = '100%';

                    setTimeout(() => {
                        preloaderContent.style.opacity = '0';
                        setTimeout(finishPreloader, 200);
                    }, 150);
                }
            }, interval);

            // Emergency release: never leave the page scroll-locked.
            setTimeout(() => {
                clearInterval(progressInterval);
                if (document.body.contains(preloader)) {
                    preloader.remove();
                    body.classList.remove('no-scroll');
                }
            }, 3000);
        }
    }

    // --- 0. GENERATOR BINTANG MALAM HARIAN (NIGHT SKY) ---
    const starsContainer = document.getElementById('stars-container');
    if (starsContainer) {
        const numStars = 80; // Cukup padat, tapi jauh lebih ringan
        
        for (let i = 0; i < numStars; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            
            // Posisi acak (0% - 100% tinggi/lebar viewport)
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            
            // Ukuran bervariasi (1px sampai 2.5px) menciptakan ilusi kedalaman ruang
            const size = Math.random() * 1.5 + 1; 
            
            // Durasi kedap-kedip (2s - 5s) & Jeda acak agar tidak serentak
            const duration = Math.random() * 3 + 2; 
            const delay = Math.random() * 5; 
            
            star.style.left = `${x}vw`;
            star.style.top = `${y}vh`;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.animationDuration = `${duration}s`;
            star.style.animationDelay = `${delay}s`;
            
            // Bintang di bagian atas/tengah lebih terang, di ufuk bawah sedikit pudar atmosfer
            if (y > 70) {
                star.style.opacity = Math.random() * 0.4; // Redup
            }
            
            starsContainer.appendChild(star);
        }
    }
    
    // --- 1. GENERATOR PENGGARIS & JAM HEADER ---
    const rulerContainer = document.getElementById("ruler-container");
    if (rulerContainer) {
        for (let i = 1; i <= 25; i++) {
            const segment = document.createElement("div");
            segment.className = "ruler-segment";
            const number = document.createElement("span");
            number.className = "ruler-number";
            number.textContent = i * 100;
            const ticks = document.createElement("div");
            ticks.className = "ruler-ticks";
            segment.appendChild(number);
            segment.appendChild(ticks);
            rulerContainer.appendChild(segment);
        }
    }

    // --- 2. EFEK PARTIKEL TEKS (Responsive >= 1024px, berhenti saat tidak terlihat) ---
    const canvas = document.getElementById('particleCanvas');
    const fallbackText = document.getElementById('fallbackText');

    if (canvas && fallbackText) {
        const ctx = canvas.getContext('2d');
        const COLORS = ['#f2552c', '#F5EFE0'];
        const particles = [[], []]; // Dikelompokkan per warna agar fillStyle cukup sekali
        const mouse = { x: null, y: null, radius: 80 };
        let animationId = null;
        let isParticleActive = false;
        let isInView = true;

        canvas.style.display = 'none';

        const handleMouseMove = function(event) {
            const rect = canvas.getBoundingClientRect();
            const scaleX = canvas.width / rect.width;
            const scaleY = canvas.height / rect.height;
            mouse.x = (event.clientX - rect.left) * scaleX;
            mouse.y = (event.clientY - rect.top) * scaleY;
        };

        const handleMouseLeave = function() {
            mouse.x = null;
            mouse.y = null;
        };

        class Particle {
            constructor(x, y, colorIndex) {
                this.x = x + (Math.random() * 20 - 10);
                this.y = y + (Math.random() * 20 - 10);
                this.baseX = x;
                this.baseY = y;
                this.size = 2.5;
                this.colorIndex = colorIndex;
                this.density = (Math.random() * 30) + 5;
            }
            draw() {
                ctx.fillRect(this.x, this.y, this.size, this.size);
            }
            update() {
                if (mouse.x === null || mouse.y === null) {
                    this.springBack();
                    return;
                }

                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const distance = Math.hypot(dx, dy);
                if (distance === 0) return;

                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    this.x -= (dx / distance) * force * this.density;
                    this.y -= (dy / distance) * force * this.density;
                } else {
                    this.springBack();
                }
            }
            springBack() {
                if (this.x !== this.baseX) this.x -= (this.x - this.baseX) / 10;
                if (this.y !== this.baseY) this.y -= (this.y - this.baseY) / 10;
            }
        }

        function initParticles() {
            particles[0].length = 0;
            particles[1].length = 0;

            // Sampling di canvas terpisah supaya canvas animasi tetap digambar GPU.
            const sampler = document.createElement('canvas');
            sampler.width = canvas.width;
            sampler.height = canvas.height;
            const samplerCtx = sampler.getContext('2d', { willReadFrequently: true });
            samplerCtx.fillStyle = 'white';
            samplerCtx.font = '900 105px Inter, sans-serif';
            samplerCtx.textAlign = 'center';
            samplerCtx.textBaseline = 'middle';
            samplerCtx.fillText('WHERE IDEAS', sampler.width / 2, sampler.height / 2 - 70);
            samplerCtx.fillText('TAKE SHAPE', sampler.width / 2, sampler.height / 2 + 70);

            const data = samplerCtx.getImageData(0, 0, sampler.width, sampler.height).data;
            const step = 5;
            for (let y = 0; y < sampler.height; y += step) {
                for (let x = 0; x < sampler.width; x += step) {
                    if (data[(y * sampler.width + x) * 4 + 3] > 128) {
                        const colorIndex = (x + y) % 8 < 4 ? 0 : 1;
                        particles[colorIndex].push(new Particle(x, y, colorIndex));
                    }
                }
            }
        }

        function frame() {
            animationId = null;
            if (!isParticleActive || !isInView || document.hidden) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let c = 0; c < COLORS.length; c++) {
                ctx.fillStyle = COLORS[c];
                const list = particles[c];
                for (let i = 0; i < list.length; i++) {
                    list[i].draw();
                    list[i].update();
                }
            }
            animationId = requestAnimationFrame(frame);
        }

        function resumeParticles() {
            if (isParticleActive && isInView && !document.hidden && animationId === null) {
                animationId = requestAnimationFrame(frame);
            }
        }

        function pauseParticles() {
            if (animationId !== null) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
        }

        // Fungsi untuk MENYALAKAN partikel
        function startParticles() {
            if (prefersReducedMotion || isParticleActive) return;
            isParticleActive = true;

            canvas.style.display = 'block';
            fallbackText.style.display = 'none';

            canvas.width = 1000;
            canvas.height = 350;

            canvas.addEventListener('mousemove', handleMouseMove);
            canvas.addEventListener('mouseleave', handleMouseLeave);

            initParticles();
            resumeParticles();
        }

        // Fungsi untuk MEMATIKAN partikel total (Hemat CPU & Baterai)
        function stopParticles() {
            if (!isParticleActive) return;
            isParticleActive = false;
            pauseParticles();

            canvas.style.display = 'none';
            fallbackText.style.display = 'block';

            canvas.removeEventListener('mousemove', handleMouseMove);
            canvas.removeEventListener('mouseleave', handleMouseLeave);

            particles[0].length = 0;
            particles[1].length = 0;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }

        function checkBreakpoint() {
            if (window.innerWidth >= 1024) {
                startParticles();
            } else {
                stopParticles();
            }
        }

        new IntersectionObserver(([entry]) => {
            isInView = entry.isIntersecting;
            if (isInView) resumeParticles();
            else pauseParticles();
        }, { threshold: 0.01 }).observe(canvas);

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) pauseParticles();
            else resumeParticles();
        });

        checkBreakpoint();
        window.addEventListener('resize', checkBreakpoint);
    }

    // --- 3. ANIMASI ANGKA (COUNTER) PADA BENTO GRID METRICS ---
    const counters = document.querySelectorAll('.counter');
    if (counters.length > 0) {
        const speed = 200; 
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const updateCount = () => {
                        const target = +counter.getAttribute('data-target');
                        const count = +counter.innerText;
                        const isDecimal = counter.hasAttribute('data-decimal');
                        const inc = target / speed;

                        if (count < target) {
                            if(isDecimal) {
                                counter.innerText = (count + inc).toFixed(1);
                            } else {
                                counter.innerText = Math.ceil(count + inc);
                            }
                            setTimeout(updateCount, 15);
                        } else {
                            counter.innerText = isDecimal ? target.toFixed(1) : target;
                        }
                    };
                    updateCount();
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 }); 

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    // --- 4. FITUR COPY EMAIL PADA AREA CONTACT ---
    const copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const emailAddress = 'awasadafatih8@gmail.com';
            navigator.clipboard.writeText(emailAddress).then(() => {
                const originalText = copyBtn.innerText;
                copyBtn.innerText = 'copied!';
                copyBtn.classList.add('success');
                setTimeout(() => {
                    copyBtn.innerText = originalText;
                    copyBtn.classList.remove('success');
                }, 2000);
            }).catch(err => {
                console.error('Gagal menyalin text: ', err);
            });
        });
    }

    // --- FORM CONTACT SUBMIT (via Formspree, tanpa reload halaman) ---
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault(); // stop form redirect bawaan browser

        const submitBtn = document.getElementById('submitBtn');
        const statusEl = document.getElementById('formStatus');
        if (!submitBtn || !statusEl) return;

        const formData = new FormData(contactForm);

        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        try {
            const res = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' },
            });

            if (res.ok) {
                statusEl.textContent = '✅ Pesan terkirim! Saya akan balas secepatnya.';
                statusEl.className = 'form-status success';
                contactForm.reset();
            } else {
                throw new Error('Submit gagal');
            }
        } catch (err) {
            statusEl.textContent = '❌ Gagal mengirim, coba lagi atau email langsung ke awasadafatih8@gmail.com';
            statusEl.className = 'form-status error';
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send it <svg class="icon" aria-hidden="true" focusable="false"><use href="assets/icons.svg#i-arrow-up-right"></use></svg>';
        }
    });
}

    // --- 5. FITUR SCROLL TO TOP FOOTER ---
    const backToTopBtn = document.getElementById('backToTop');
    if(backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        });
    }

    // --- 6. CUSTOM FIGMA CURSOR (only when a real mouse is present) ---
    const customCursor = document.getElementById('customCursor');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (customCursor && finePointer) {
        document.documentElement.classList.add('has-custom-cursor');
        document.addEventListener('mousemove', (e) => {
            customCursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        });

        document.addEventListener('mouseleave', () => {
            customCursor.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            customCursor.style.opacity = '1';
        });
    } else if (customCursor) {
        customCursor.style.display = 'none';
    }

    // --- 7. LOGIKA SCROLL: PROGRESS BAR, NAVBAR, & ACTIVE MENU ---
    const floatingNav = document.getElementById('floatingNav');
    const scrollProgressBar = document.getElementById('scrollProgress');
    const sections = [...document.querySelectorAll('main, section')].filter(section => section.id);
    const navLinks = document.querySelectorAll('.main-nav a');

    let lastScrollTop = 0;
    let lastNavState = '';
    let lastActiveSectionId = '';
    let sectionOffsets = [];
    let maxScroll = 0;
    let scrollFrame = 0;

    // Read layout once; the scroll handler uses these cached numbers only.
    const measureScroll = () => {
        const scrollY = window.scrollY;
        sectionOffsets = sections.map(section => ({
            id: section.id,
            top: section.getBoundingClientRect().top + scrollY,
            height: section.offsetHeight
        }));
        maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    };

    const updateScrollUI = () => {
        scrollFrame = 0;
        const currentScroll = window.scrollY;

        if (floatingNav) {
            let nextState = '';
            if (currentScroll > 100) {
                if (currentScroll > lastScrollTop) nextState = 'scrolled';
                else if (currentScroll < lastScrollTop) nextState = 'scrolling-up';
                else nextState = lastNavState;
            }
            if (nextState !== lastNavState) {
                floatingNav.classList.remove('scrolled', 'scrolling-up');
                if (nextState) floatingNav.classList.add(nextState);
                lastNavState = nextState;
            }
        }

        lastScrollTop = Math.max(0, currentScroll);

        if (scrollProgressBar) {
            const percentage = maxScroll > 0
                ? Math.min(100, (currentScroll / maxScroll) * 100)
                : 0;
            scrollProgressBar.style.width = `${percentage}%`;
        }

        if (sections.length > 2) {
            let currentSectionId = '';
            for (const section of sectionOffsets) {
                if (currentScroll >= section.top - section.height / 3) {
                    currentSectionId = section.id;
                }
            }

            if (currentSectionId !== lastActiveSectionId) {
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('data-target') === currentSectionId);
                });
                lastActiveSectionId = currentSectionId;
            }
        }
    };

    const requestScrollUpdate = () => {
        if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollUI);
    };

    measureScroll();
    updateScrollUI();
    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    window.addEventListener('resize', () => {
        measureScroll();
        requestScrollUpdate();
    }, { passive: true });

    if ('ResizeObserver' in window) {
        new ResizeObserver(() => {
            measureScroll();
            requestScrollUpdate();
        }).observe(document.body);
    }

    // --- 8. LOGIKA AUTO-CYCLING SKILL STACK ---
    const skillSlides = document.querySelectorAll('.skill-slide');
    const skillDots = document.querySelectorAll('.skill-progress-dots .dot');
    
    if (skillSlides.length > 0 && !prefersReducedMotion) {
        let currentSkillIndex = 0;
        
        setInterval(() => {
            const currentSlide = skillSlides[currentSkillIndex];
            const currentDot = skillDots[currentSkillIndex];
            
            const nextSkillIndex = (currentSkillIndex + 1) % skillSlides.length;
            const nextSlide = skillSlides[nextSkillIndex];
            const nextDot = skillDots[nextSkillIndex];
            
            currentSlide.classList.remove('active');
            currentSlide.classList.add('exit');
            currentDot.classList.remove('active');
            
            nextSlide.classList.remove('exit');
            
            setTimeout(() => {
                nextSlide.classList.add('active');
                nextDot.classList.add('active');
            }, 50); 
            
            setTimeout(() => {
                currentSlide.classList.remove('exit');
            }, 400); 
            
            currentSkillIndex = nextSkillIndex;
            
        }, 3000); 
    }

    // --- 9. FETCH REAL GITHUB CONTRIBUTION ACTIVITY (N bulan terakhir) ---
    async function loadGithubContributions(monthsToShow = 4) {
        const username = 'hayican';
        const graphContainer = document.getElementById('githubGraphWide');
        const monthsContainer = document.getElementById('githubMonths');
        const statsContainer = document.querySelector('.github-stats-group');

        if (!graphContainer) return; // section GitHub tidak ada di halaman ini, skip

        try {
            // 9a. Ambil data 1 tahun terakhir dari API (gratis, tanpa token, CORS-friendly)
            const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`);
            if (!res.ok) throw new Error('Gagal fetch data GitHub');

            const json = await res.json();
            const allContributions = json.contributions;

            // 9b. Filter cuma N bulan terakhir dari hari ini
            const cutoffDate = new Date();
            cutoffDate.setMonth(cutoffDate.getMonth() - monthsToShow);
            const contributions = allContributions.filter(
                (day) => new Date(day.date) >= cutoffDate
            );
            if (contributions.length === 0) return;

            // 9c. Padding kotak kosong di awal, supaya hari pertama jatuh
            //     di baris weekday yang benar (0 = Minggu ... 6 = Sabtu).
            const firstWeekday = new Date(contributions[0].date).getDay();
            const paddedCells = Array(firstWeekday).fill(null).concat(contributions);
            const totalColumns = Math.ceil(paddedCells.length / 7);

            // 9d. Render grid kotak kontribusi
            graphContainer.innerHTML = '';
            graphContainer.style.gridTemplateColumns = `repeat(${totalColumns}, 1fr)`;

            paddedCells.forEach((day) => {
                const cell = document.createElement('div');

                if (day) {
                    cell.className = 'gh-cell';
                    cell.setAttribute('data-level', day.level);
                    cell.setAttribute('data-tooltip', `${day.count} contributions — ${day.date}`);
                } else {
                    cell.className = 'gh-cell empty';
                    cell.style.visibility = 'hidden';
                }

                graphContainer.appendChild(cell);
            });

            // 9e. Render label bulan secara dinamis
            if (monthsContainer) {
                const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                const seenMonths = [];

                contributions.forEach((day) => {
                    const label = monthNames[new Date(day.date).getMonth()];
                    if (!seenMonths.includes(label)) seenMonths.push(label);
                });

                monthsContainer.innerHTML = seenMonths.map((m) => `<span>${m}</span>`).join('');
            }

            // 9f. Hitung total kontribusi & longest streak
            const totalContributions = contributions.reduce((sum, day) => sum + day.count, 0);

            let longestStreak = 0;
            let currentStreak = 0;
            contributions.forEach((day) => {
                currentStreak = day.count > 0 ? currentStreak + 1 : 0;
                longestStreak = Math.max(longestStreak, currentStreak);
            });

            if (statsContainer) {
                statsContainer.innerHTML = `
                    <span class="github-stats">${totalContributions}+ contributions</span>
                    <span class="github-stats">Longest streak: ${longestStreak} days</span>
                `;
            }
        } catch (err) {
            console.error('Error loading GitHub contributions:', err);
            graphContainer.innerHTML = '<p style="color:#8C8C86; font-size:12px;">Gagal memuat data GitHub.</p>';
        }
    }

    loadGithubContributions(4);

    // --- 10. LOGIKA USELESS BUTTON EASTER EGG ---
    const pokeBtn = document.getElementById('pokeBtn');
    const uselessCard = document.getElementById('uselessCard');

    if (pokeBtn && uselessCard) {
        const emojis = ['🐶', '🐱', '🐹', '🐰', '🐼', '🐨', '🦊', '🐸', '🐷', '🐵'];
        
        pokeBtn.addEventListener('click', (e) => {
            e.preventDefault(); 
            
            uselessCard.classList.remove('card-shake');
            void uselessCard.offsetWidth; 
            uselessCard.classList.add('card-shake');
            
            const emojiEl = document.createElement('div');
            emojiEl.className = 'emoji-popup';
            
            const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
            emojiEl.textContent = randomEmoji;
            
            const randomX = Math.floor(Math.random() * 70) + 10;
            const randomY = Math.floor(Math.random() * 50) + 10;
            
            emojiEl.style.left = `${randomX}%`;
            emojiEl.style.top = `${randomY}%`;
            
            uselessCard.appendChild(emojiEl);
            
            setTimeout(() => {
                if (uselessCard.contains(emojiEl)) {
                    emojiEl.remove();
                }
            }, 2100);
        });
    }

    // --- 13. INFINITE COVERFLOW CAROUSEL (DRAG, BUTTONS & CLICK PREVENTION) ---
    const carouselArea = document.getElementById('carouselDragArea');
    const cards = document.querySelectorAll('.infinite-card');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progressIndicator = document.getElementById('progressIndicator');
    
    const customCursorEl = document.getElementById('customCursor');
    const cursorLabelEl = document.getElementById('cursorLabel');

    if (carouselArea && cards.length > 0) {
        
        let currentIndex = 0; 
        const totalCards = cards.length;
        
        // State Gestur
        let isDragging = false;
        let isMoved = false; 
        let startPos = 0;
        
        const updateCarouselLayout = () => {
            cards.forEach((card, i) => {
                let diff = (i - currentIndex) % totalCards;
                if (diff < -Math.floor(totalCards / 2)) diff += totalCards;
                if (diff > Math.floor(totalCards / 2)) diff -= totalCards;

                card.classList.remove('center-card');
                
                if (diff === 0) {
                    card.style.transform = `translateX(0) scale(1) translateZ(0)`;
                    card.style.opacity = '1';
                    card.style.filter = 'blur(0px)';
                    card.style.zIndex = '10';
                    card.classList.add('center-card');
                } else if (diff === 1) {
                    card.style.transform = `translateX(75%) scale(0.78) translateZ(-150px)`;
                    card.style.opacity = '0.35';
                    card.style.filter = 'blur(2px)';
                    card.style.zIndex = '5';
                } else if (diff === -1) {
                    card.style.transform = `translateX(-75%) scale(0.78) translateZ(-150px)`;
                    card.style.opacity = '0.35';
                    card.style.filter = 'blur(2px)';
                    card.style.zIndex = '5';
                } else {
                    card.style.transform = `translateX(0) scale(0.5) translateZ(-400px)`;
                    card.style.opacity = '0';
                    card.style.filter = 'blur(8px)';
                    card.style.zIndex = '1';
                }
            });

            if (progressIndicator) {
                progressIndicator.style.transform = `translateX(${currentIndex * 100}%)`;
            }
        };

        const moveSlide = (direction) => {
            currentIndex = (currentIndex + direction + totalCards) % totalCards;
            updateCarouselLayout();
        };

        if (nextBtn) nextBtn.addEventListener('click', () => moveSlide(1));
        if (prevBtn) prevBtn.addEventListener('click', () => moveSlide(-1));

        updateCarouselLayout();

        // ==========================================
        //  LOGIKA DRAG, SWIPE, & TOMBOL DETAIL
        // ==========================================
        
        // 1. Matikan perilaku native "Ghost Drag" dari HTML
        carouselArea.addEventListener('dragstart', (e) => e.preventDefault());

        const dragStart = (e) => {
            if(e.type.includes('mouse') && e.button !== 0) return;
            
            isDragging = true;
            isMoved = false; 
            startPos = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
            
            if (customCursorEl && !customCursorEl.classList.contains('is-hovering-btn')) {
                customCursorEl.classList.add('is-dragging-active');
            }
        };

        const dragMove = (e) => {
            if (!isDragging) return;
            const currentPosition = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
            
            if (Math.abs(currentPosition - startPos) > 10) {
                isMoved = true; 
            }
        };

        const dragEnd = (e) => {
            if (!isDragging) return;
            isDragging = false;
            
            if (customCursorEl) customCursorEl.classList.remove('is-dragging-active');

            const currentPosition = e.type.includes('mouse') ? e.pageX : (e.changedTouches ? e.changedTouches[0].clientX : startPos);
            const diff = currentPosition - startPos;

            if (diff < -40) {
                moveSlide(1);
            } else if (diff > 40) {
                moveSlide(-1);
            }
        };

        // Pasang Event Listeners (Mouse & Touch)
        carouselArea.addEventListener('mousedown', dragStart);
        carouselArea.addEventListener('mousemove', dragMove); 
        carouselArea.addEventListener('mouseup', dragEnd);
        carouselArea.addEventListener('mouseleave', () => {
            if(isDragging) dragEnd({type: 'mouseleave', pageX: startPos});
        });
        
        carouselArea.addEventListener('touchstart', dragStart, {passive: true});
        carouselArea.addEventListener('touchmove', dragMove, {passive: true});
        carouselArea.addEventListener('touchend', dragEnd);

        // ==========================================
        //  EFEK KURSOR DINAMIS & PENCEGAHAN KLIK
        // ==========================================
        
        // Kursor DRAG saat di area Carousel
        if (customCursorEl && cursorLabelEl) {
            carouselArea.addEventListener('mouseenter', () => {
                customCursorEl.classList.add('is-dragging');
                if(!customCursorEl.classList.contains('is-hovering-btn')) {
                    cursorLabelEl.textContent = '< DRAG >';
                }
            });
            carouselArea.addEventListener('mouseleave', () => {
                customCursorEl.classList.remove('is-dragging');
                customCursorEl.classList.remove('is-hovering-btn');
                cursorLabelEl.textContent = 'You';
            });
        }

        // Kursor "OPEN" saat sorot Tombol Detail
        const detailBtns = document.querySelectorAll('.project-detail-btn');
        detailBtns.forEach(btn => {
            
            btn.addEventListener('mouseenter', () => {
                if (cursorLabelEl) cursorLabelEl.textContent = 'OPEN';
                if (customCursorEl) customCursorEl.classList.add('is-hovering-btn');
            });
            
            btn.addEventListener('mouseleave', () => {
                if (cursorLabelEl) cursorLabelEl.textContent = '< DRAG >';
                if (customCursorEl) customCursorEl.classList.remove('is-hovering-btn');
            });

            // Cegah klik tombol terbuka jika pengguna sedang niat men-drag layar
            btn.addEventListener('click', (e) => {
                if (isMoved) {
                    e.preventDefault(); 
                }
            });
            
        });
    }
});