document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. GENERATOR BINTANG MALAM HARIAN (NIGHT SKY) ---
    const starsContainer = document.getElementById('stars-container');
    if (starsContainer) {
        const numStars = 150; 
        
        for (let i = 0; i < numStars; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const size = Math.random() * 1.5 + 1; 
            const duration = Math.random() * 3 + 2; 
            const delay = Math.random() * 5; 
            
            star.style.left = `${x}vw`;
            star.style.top = `${y}vh`;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.animationDuration = `${duration}s`;
            star.style.animationDelay = `${delay}s`;
            
            if (y > 70) {
                star.style.opacity = Math.random() * 0.4; 
            }
            
            starsContainer.appendChild(star);
        }
    }

    // --- 2. GENERATOR PENGGARIS & JAM HEADER ---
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

    // --- 3. CUSTOM FIGMA CURSOR ---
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

    // --- 4. LOGIKA SCROLL: PROGRESS BAR & NAVBAR ---
    const floatingNav = document.getElementById('floatingNav');
    const scrollProgressBar = document.getElementById('scrollProgress');
    let lastScrollTop = 0; 

    window.addEventListener('scroll', () => {
        let currentScroll = window.scrollY;
        
        // Hide/Show Floating Nav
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

        // Update Scroll Progress
        if (scrollProgressBar) {
            let scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            let scrollPercentage = (currentScroll / scrollHeight) * 100;
            scrollProgressBar.style.width = scrollPercentage + '%';
        }
    });

    // --- 5. FITUR SCROLL TO TOP FOOTER ---
    const backToTopBtn = document.getElementById('backToTop');
    if(backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- 6. EFEK GELOMBANG (WAVY) PADA EMAIL FOOTER ---
    const wavyEmailLink = document.getElementById('wavyEmail');
    if (wavyEmailLink) {
        const emailText = "awasadafatih8@gmail.com";
        wavyEmailLink.innerHTML = emailText.split('').map(char => {
            return `<span>${char}</span>`;
        }).join('');

        const spans = wavyEmailLink.querySelectorAll('span');
        
        wavyEmailLink.addEventListener('mouseenter', () => {
            spans.forEach((span, index) => {
                span.style.animation = `waveEffect 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards`;
                span.style.animationDelay = `${index * 0.03}s`;
            });
        });

        wavyEmailLink.addEventListener('mouseleave', () => {
            spans.forEach(span => {
                span.style.animation = 'none';
            });
        });
    }
});