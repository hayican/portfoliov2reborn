document.addEventListener("DOMContentLoaded", () => {
    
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
            ctx.fillText('WHERE IDEA', canvas.width / 2, canvas.height / 2 - 70);
            ctx.fillText('TAKE SHAPE    ', canvas.width / 2, canvas.height / 2 + 70);
            
            const textCoordinates = ctx.getImageData(0, 0, canvas.width, canvas.height);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            for (let y = 0, y2 = textCoordinates.height; y < y2; y += 4) {
                for (let x = 0, x2 = textCoordinates.width; x < x2; x += 4) {
                    if (textCoordinates.data[(y * 4 * textCoordinates.width) + (x * 4) + 3] > 128) {
                        let color = (x + y) % 8 < 4 ? '#f2552c' : '#12151b';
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

    // --- 9. FETCH REAL GITHUB ACTIVITY STACK (filtered ke N bulan terakhir) ---
async function loadGithubContributions(monthsToShow = 4) {
    const username = 'hayican';
    const container = document.getElementById('githubGraphWide');
    const monthsLabelContainer = document.querySelector('.github-months');

    try {
        const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`);
        if (!res.ok) throw new Error('Gagal fetch data GitHub');

        const data = await res.json();
        const allContributions = data.contributions; // full ~1 tahun data

        // Tentukan tanggal cutoff (N bulan ke belakang dari hari ini)
        const today = new Date();
        const cutoffDate = new Date();
        cutoffDate.setMonth(today.getMonth() - monthsToShow);

        // Filter cuma data dalam rentang N bulan terakhir
        const contributions = allContributions.filter(day => new Date(day.date) >= cutoffDate);

        // Total kontribusi dalam rentang yang ditampilkan
        const totalContributions = contributions.reduce((sum, day) => sum + day.count, 0);

        // Hitung longest streak (dalam rentang yang ditampilkan)
        let longestStreak = 0;
        let currentStreak = 0;
        contributions.forEach(day => {
            if (day.count > 0) {
                currentStreak++;
                longestStreak = Math.max(longestStreak, currentStreak);
            } else {
                currentStreak = 0;
            }
        });

        // Render grid kotak-kotak
        container.innerHTML = '';
        contributions.forEach(day => {
            const cell = document.createElement('div');
            cell.className = 'gh-cell';
            cell.setAttribute('data-level', day.level);
            cell.title = `${day.count} contributions — ${day.date}`;
            container.appendChild(cell);
        });

        // Update label bulan secara DINAMIS (ganti label statis di HTML)
        if (monthsLabelContainer) {
            const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
            const seenMonths = [];
            contributions.forEach(day => {
                const label = monthNames[new Date(day.date).getMonth()];
                if (!seenMonths.includes(label)) seenMonths.push(label);
            });
            monthsLabelContainer.innerHTML = seenMonths.map(m => `<span>${m}</span>`).join('');
        }

        // Update teks statistik
        document.querySelector('.github-stats-group').innerHTML = `
            <span class="github-stats">${totalContributions}+ contributions</span>
            <span class="github-stats">Longest streak: ${longestStreak} days</span>
        `;

    } catch (err) {
        console.error('Error loading GitHub contributions:', err);
        container.innerHTML = '<p style="color:#8C8C86; font-size:12px;">Gagal memuat data GitHub.</p>';
    }
}

    // --- 11. LOGIKA USELESS BUTTON EASTER EGG ---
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
});