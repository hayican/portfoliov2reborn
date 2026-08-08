document.addEventListener("DOMContentLoaded", () => {

    // --- 0. GENERATOR BINTANG MALAM HARIAN (NIGHT SKY) ---
    const starsContainer = document.getElementById('stars-container');
    if (starsContainer) {
        const numStars = 150; // Total titik bintang yang akan disebar di layar
        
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

    const clockElement = document.getElementById("live-clock");
    const footerClockElement = document.getElementById("footer-clock");

    if (clockElement || footerClockElement) {
        setInterval(() => {
            const now = new Date();
            let hours = now.getHours();
            const ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12 || 12;
            const timeString = `${hours.toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
            
            if(clockElement) clockElement.textContent = `${timeString} ${ampm}`;
            
            if(footerClockElement) footerClockElement.textContent = `${hours.toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} IST`;
        }, 1000);
    }

    // --- 2. EFEK PARTIKEL TEKS (Canvas) ---
    const canvas = document.getElementById('particleCanvas');
    if (canvas) { 
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        canvas.width = 1000;
        canvas.height = 350;
        let particleArray = [];
        let mouse = { x: null, y: null, radius: 80 }

        canvas.addEventListener('mousemove', function(event) {
            const rect = canvas.getBoundingClientRect();
            mouse.x = event.x - rect.left;
            mouse.y = event.y - rect.top;
        });

        canvas.addEventListener('mouseleave', function() {
            mouse.x = undefined;
            mouse.y = undefined;
        });

        class Particle {
            constructor(x, y, color) {
                this.x = x + (Math.random() * 20 - 10);
                this.y = y + (Math.random() * 20 - 10);
                this.baseX = x;
                this.baseY = y;
                this.size = 2.5;
                this.color = color;
                this.density = (Math.random() * 30) + 5;
            }
            draw() {
                ctx.fillStyle = this.color;
                ctx.fillRect(this.x, this.y, this.size, this.size);
            }
            update() {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                let forceDirectionX = dx / distance;
                let forceDirectionY = dy / distance;
                let maxDistance = mouse.radius;
                let force = (maxDistance - distance) / maxDistance;
                let directionX = forceDirectionX * force * this.density;
                let directionY = forceDirectionY * force * this.density;
                
                if (distance < mouse.radius) {
                    this.x -= directionX;
                    this.y -= directionY;
                } else {
                    if (this.x !== this.baseX) { this.x -= (this.x - this.baseX) / 10; }
                    if (this.y !== this.baseY) { this.y -= (this.y - this.baseY) / 10; }
                }
            }
        }

        function initParticles() {
            particleArray = [];
            ctx.fillStyle = 'white';
            ctx.font = '900 135px Inter, sans-serif'; 
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            // Menggambar teks FATIH PORTFOLIO
            ctx.fillText('WHERE IDEAS', canvas.width / 2, canvas.height / 2 - 70);
            ctx.fillText('TAKE SHAPE', canvas.width / 2, canvas.height / 2 + 70);
            
            const textCoordinates = ctx.getImageData(0, 0, canvas.width, canvas.height);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            for (let y = 0, y2 = textCoordinates.height; y < y2; y += 4) {
                for (let x = 0, x2 = textCoordinates.width; x < x2; x += 4) {
                    if (textCoordinates.data[(y * 4 * textCoordinates.width) + (x * 4) + 3] > 128) {
                        let color = (x + y) % 8 < 4 ? '#f2552c' : '#F5EFE0';
                        particleArray.push(new Particle(x, y, color));
                    }
                }
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particleArray.length; i++) {
                particleArray[i].draw();
                particleArray[i].update();
            }
            requestAnimationFrame(animate);
        }
        initParticles();
        animate();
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
            const emailAddress = 'hello@ohhmydesign.com';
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

    // --- 5. FITUR SCROLL TO TOP FOOTER ---
    const backToTopBtn = document.getElementById('backToTop');
    if(backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- 6. CUSTOM FIGMA CURSOR ---
    const customCursor = document.getElementById('customCursor');
    if (customCursor) {
        document.addEventListener('mousemove', (e) => {
            customCursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        });

        document.addEventListener('mouseleave', () => {
            customCursor.style.opacity = '0';
        });
        
        document.addEventListener('mouseenter', () => {
            customCursor.style.opacity = '1';
        });
    }

    // --- 7. LOGIKA SCROLL: PROGRESS BAR, NAVBAR, & ACTIVE MENU ---
    const floatingNav = document.getElementById('floatingNav');
    const scrollProgressBar = document.getElementById('scrollProgress');
    const sections = document.querySelectorAll('main, section'); 
    const navLinks = document.querySelectorAll('.main-nav a');
    
    let lastScrollTop = 0; 

    window.addEventListener('scroll', () => {
        let currentScroll = window.scrollY;
        
        if (floatingNav) {
            if (currentScroll > 100) {
                if (currentScroll > lastScrollTop) {
                    floatingNav.classList.remove('scrolling-up');
                    floatingNav.classList.add('scrolled'); 
                } else {
                    floatingNav.classList.remove('scrolled');
                    floatingNav.classList.add('scrolling-up'); 
                }
            } else {
                floatingNav.classList.remove('scrolled');
                floatingNav.classList.remove('scrolling-up');
            }
        }
        
        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; 

        if (scrollProgressBar) {
            let scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            let scrollPercentage = (currentScroll / scrollHeight) * 100;
            scrollProgressBar.style.width = scrollPercentage + '%';
        }

        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (currentScroll >= (sectionTop - sectionHeight / 3)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // --- 8. LOGIKA AUTO-CYCLING SKILL STACK ---
    const skillSlides = document.querySelectorAll('.skill-slide');
    const skillDots = document.querySelectorAll('.skill-progress-dots .dot');
    
    if (skillSlides.length > 0) {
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
            //     Tanpa ini, seluruh kotak akan geser dan tooltip jadi salah tanggal.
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
                    // PENTING: pakai data-tooltip, BUKAN title.
                    // CSS tooltip custom (style.css) dibaca lewat attr(data-tooltip).
                    // Kalau pakai title, yang muncul tooltip native browser yang
                    // posisinya nggak nyambung sama custom cursor di web ini.
                    cell.setAttribute('data-tooltip', `${day.count} contributions — ${day.date}`);
                } else {
                    // Kotak kosong (padding), tidak mewakili tanggal manapun
                    cell.className = 'gh-cell empty';
                    cell.style.visibility = 'hidden';
                }

                graphContainer.appendChild(cell);
            });

            // 9e. Render label bulan secara dinamis (menggantikan label statis lama)
            if (monthsContainer) {
                const monthNames = [
                    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
                ];
                const seenMonths = [];

                contributions.forEach((day) => {
                    const label = monthNames[new Date(day.date).getMonth()];
                    if (!seenMonths.includes(label)) seenMonths.push(label);
                });

                monthsContainer.innerHTML = seenMonths
                    .map((m) => `<span>${m}</span>`)
                    .join('');
            }

            // 9f. Hitung total kontribusi & longest streak
            const totalContributions = contributions.reduce(
                (sum, day) => sum + day.count, 0
            );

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
            graphContainer.innerHTML =
                '<p style="color:#8C8C86; font-size:12px;">Gagal memuat data GitHub.</p>';
        }
    }

    // Jangan lupa panggil fungsinya! Ini yang sebelumnya hilang,
    // makanya grafik tidak pernah ke-render/update.
    loadGithubContributions(4); // ganti jadi 3 kalau mau tampilin 3 bulan terakhir

    // --- 10. LOGIKA USELESS BUTTON EASTER EGG ---
    const pokeBtn = document.getElementById('pokeBtn');
    const uselessCard = document.getElementById('uselessCard');

    if (pokeBtn && uselessCard) {
        // Kumpulan emoji hewan random
        const emojis = ['🐶', '🐱', '🐹', '🐰', '🐼', '🐨', '🦊', '🐸', '🐷', '🐵'];
        
        pokeBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Mencegah reload kalau button ada di dalam form secara tak sengaja
            
            // 1. Eksekusi Animasi Getar (Shake) pada kartu
            uselessCard.classList.remove('card-shake');
            void uselessCard.offsetWidth; // Trik ajaib untuk me-reset animasi CSS agar bisa diputar ulang
            uselessCard.classList.add('card-shake');
            
            // 2. Buat elemen emoji baru
            const emojiEl = document.createElement('div');
            emojiEl.className = 'emoji-popup';
            
            // Pilih emoji secara acak
            const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
            emojiEl.textContent = randomEmoji;
            
            // 3. Tentukan posisi acak di dalam kotak (dengan aman agar tidak terpotong)
            // Range aman: X (10% - 80%), Y (10% - 60%)
            const randomX = Math.floor(Math.random() * 70) + 10;
            const randomY = Math.floor(Math.random() * 50) + 10;
            
            emojiEl.style.left = `${randomX}%`;
            emojiEl.style.top = `${randomY}%`;
            
            // 4. Suntikkan ke dalam kartu
            uselessCard.appendChild(emojiEl);
            
            // 5. Otomatis hapus emoji dari HTML setelah animasi selesai (0.4s masuk + 0.5s jeda + 1.2s keluar = ~2.1s)
            setTimeout(() => {
                if (uselessCard.contains(emojiEl)) {
                    emojiEl.remove();
                }
            }, 2100);
        });
    }

    // --- 13. INFINITE COVERFLOW CAROUSEL (DRAG & BUTTONS) ---
    const carouselArea = document.getElementById('carouselDragArea');
    const cards = document.querySelectorAll('.infinite-card');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progressIndicator = document.getElementById('progressIndicator');
    
    // Cursor elements
    const customCursorEl = document.getElementById('customCursor');
    const cursorLabelEl = document.getElementById('cursorLabel');

    if (carouselArea && cards.length > 0) {
        
        // Status State Carousel
        let currentIndex = 0; // Kartu mana yang sedang di tengah (0, 1, 2, 3)
        const totalCards = cards.length;
        let isDragging = false;
        let startPos = 0;
        let currentTranslate = 0;
        
        // Fungsi utama mengatur posisi setiap kartu (Infinite Illusion)
        const updateCarouselLayout = () => {
            cards.forEach((card, i) => {
                // Menentukan jarak index kartu ini dengan index yang sedang aktif di tengah
                // Kita gunakan rumus modulo agar indexnya "melingkar" (Infinite)
                let diff = (i - currentIndex) % totalCards;
                
                // Penyesuaian agar diff selalu berada di range yang tepat (misal: -1, 0, 1, 2)
                // Jika totalCards = 4, maka diff akan berkisar antara -1 (kiri) sampai 2 (tersembunyi)
                if (diff < -Math.floor(totalCards / 2)) diff += totalCards;
                if (diff > Math.floor(totalCards / 2)) diff -= totalCards;

                // Reset semua kelas
                card.classList.remove('center-card');
                
                // APLIKASIKAN GAYA BERDASARKAN POSISI (DIFF)
                if (diff === 0) {
                    // KARTU DI TENGAH (FOKUS)
                    // Skala penuh 100%, Opacity 100%, Posisi Z paling depan
                    card.style.transform = `translateX(0) scale(1) translateZ(0)`;
                    card.style.opacity = '1';
                    card.style.filter = 'blur(0px)';
                    card.style.zIndex = '10';
                    card.classList.add('center-card');
                } else if (diff === 1) {
                    // KARTU DI KANAN
                    // Geser ke kanan (misal 55%), mengecil (80%), sedikit pudar, ditarik ke belakang (Z)
                    card.style.transform = `translateX(55%) scale(0.8) translateZ(-100px)`;
                    card.style.opacity = '0.4';
                    card.style.filter = 'blur(2px)';
                    card.style.zIndex = '5';
                } else if (diff === -1) {
                    // KARTU DI KIRI
                    // Geser ke kiri (-55%), mengecil (80%), sedikit pudar, ditarik ke belakang (Z)
                    card.style.transform = `translateX(-55%) scale(0.8) translateZ(-100px)`;
                    card.style.opacity = '0.4';
                    card.style.filter = 'blur(2px)';
                    card.style.zIndex = '5';
                } else {
                    // KARTU LAINNYA (Tersembunyi di belakang kartu yang sedang aktif)
                    // Digeser sangat jauh ke belakang dan dihilangkan opacitynya
                    card.style.transform = `translateX(0) scale(0.5) translateZ(-300px)`;
                    card.style.opacity = '0';
                    card.style.filter = 'blur(10px)';
                    card.style.zIndex = '1';
                }
            });

            // Update Progress Bar
            // Jika currentIndex = 0 -> geser 0%
            // Jika currentIndex = 1 -> geser 100% (dari lebar dirinya sendiri), dst.
            if (progressIndicator) {
                progressIndicator.style.transform = `translateX(${currentIndex * 100}%)`;
            }
        };

        // Fungsi berpindah slide (Mendukung Infinite)
        const moveSlide = (direction) => {
            // Arah: 1 (Next/Kanan), -1 (Prev/Kiri)
            currentIndex = (currentIndex + direction + totalCards) % totalCards;
            updateCarouselLayout();
        };

        // Event Listener Tombol Navigasi
        if (nextBtn) nextBtn.addEventListener('click', () => moveSlide(1));
        if (prevBtn) prevBtn.addEventListener('click', () => moveSlide(-1));

        // INIT LAYOUT PERTAMA KALI
        updateCarouselLayout();

// ==========================================
        //  LOGIKA DRAG, SWIPE, & TOMBOL DETAIL
        // ==========================================
        
        // 1. Matikan perilaku native "Ghost Drag" dari HTML
        carouselArea.addEventListener('dragstart', (e) => e.preventDefault());

        const dragStart = (e) => {
            // Hanya responsif terhadap klik kiri mouse atau sentuhan jari
            if(e.type.includes('mouse') && e.button !== 0) return;
            
            isDragging = true;
            isMoved = false; // Reset status bergerak
            startPos = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
            
            if (customCursorEl && !customCursorEl.classList.contains('is-hovering-btn')) {
                customCursorEl.classList.add('is-dragging-active');
            }
        };

        const dragMove = (e) => {
            if (!isDragging) return;
            const currentPosition = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
            
            // Jika bergeser lebih dari 10px, ini fiks sebuah Drag/Swipe, BUKAN Klik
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

            // Pindah slide jika ditarik lebih dari 40px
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