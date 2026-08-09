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

    // --- 2. KURSOR KUSTOM ---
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

    // --- 3. LOGIKA SCROLL: PROGRESS BAR & NAVBAR FLOATING ---
    const floatingNav = document.getElementById('floatingNav');
    const scrollProgressBar = document.getElementById('scrollProgress');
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
    });

    // --- 4. SCROLL TO TOP FOOTER ---
    const backToTopBtn = document.getElementById('backToTop');
    if(backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- 5. LOGIKA PENYUNTIKAN DATA PROJECT (TEMPLATE INJECTOR) ---
    
    // Ambil Parameter '?id=' dari URL address bar
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = urlParams.get('id');

    // Cari data di dalam Array projectsData (pastikan nama variabel sama dengan di projects-data.js)
    const project = typeof projectsData !== 'undefined' ? projectsData.find(p => p.id === projectId) : null;

    // Ambil wadah pembungkus di HTML
    const contentEl = document.getElementById('dynamic-content');
    const fallbackEl = document.getElementById('fallback-content');

    if (project) {
        // Tampilkan HTML konten dan sembunyikan 404 Not Found
        if (contentEl) contentEl.style.display = 'block';
        if (fallbackEl) fallbackEl.style.display = 'none';

        // Update Title Browser tab
        document.title = `${project.title} - Fatih Portfolio`;

        // Menyuntikkan elemen Teks biasa
        const elementsToInject = ['title', 'category', 'year', 'role', 'summary', 'problem', 'process', 'result'];
        elementsToInject.forEach(key => {
            const el = document.getElementById(`pd-${key}`);
            if (el && project[key]) el.textContent = project[key];
        });
        
        // Menyuntikkan Gambar Cover Utama
        const coverImg = document.getElementById('pd-cover');
        if (coverImg && project.coverImage) {
            coverImg.src = project.coverImage;
            coverImg.alt = project.title;
        }

        // Menyuntikkan Kumpulan Tag
        const tagsContainer = document.getElementById('pd-tags');
        if (tagsContainer && project.tags) {
            tagsContainer.innerHTML = project.tags.map(tag => `<span class="tag-pill">${tag}</span>`).join('');
        }

        // Mengatur Tombol "View Live"
        const liveBtn = document.getElementById('pd-live-btn');
        if (liveBtn) {
            if (project.liveLink && project.liveLink !== "" && project.liveLink !== "#") {
                liveBtn.href = project.liveLink;
                liveBtn.style.display = 'inline-flex'; // Munculkan tombol jika ada link
            } else {
                liveBtn.style.display = 'none'; // Sembunyikan tombol jika link kosong
            }
        }

        // Mengatur Tombol "Repository"
        const repoBtn = document.getElementById('pd-repo-btn');
        if (repoBtn) {
            if (project.repoLink && project.repoLink !== "" && project.repoLink !== "#") {
                repoBtn.href = project.repoLink;
                repoBtn.style.display = 'inline-flex';
            } else {
                repoBtn.style.display = 'none';
            }
        }

        // Render Galeri Dinamis (Bawah)
        const gallerySection = document.getElementById('pd-gallery-section');
        const galleryGrid = document.getElementById('pd-gallery');
        
        if (gallerySection && galleryGrid) {
            // Cek apakah array gallery memiliki isi gambar
            if (project.gallery && project.gallery.length > 0) {
                galleryGrid.innerHTML = project.gallery.map(imgSrc => `
                    <div class="gallery-item">
                        <img src="${imgSrc}" alt="Project View" loading="lazy">
                    </div>
                `).join('');
                gallerySection.style.display = 'block'; // Tampilkan bagian galeri
            } else {
                gallerySection.style.display = 'none'; // Hilangkan keseluruhan area galeri jika kosong
            }
        }

    } else {
        // JIKA ID TIDAK DITEMUKAN ATAU KOSONG (Kondisi Error)
        if (contentEl) contentEl.style.display = 'none';
        if (fallbackEl) fallbackEl.style.display = 'flex'; // Munculkan peringatan 404
    }

        // Deteksi klik pada setiap kartu
    const allCards = document.querySelectorAll('.cert-card');
    allCards.forEach(card => {
        card.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            openModal(id);
        });

        // Efek kursor jadi OPEN saat hover kartu
        card.addEventListener('mouseenter', () => {
            if (cursorLabelEl) cursorLabelEl.textContent = 'OPEN';
            if (customCursorEl) customCursorEl.classList.add('is-hovering-btn');
        });
        card.addEventListener('mouseleave', () => {
            if (cursorLabelEl) cursorLabelEl.textContent = 'You';
            if (customCursorEl) customCursorEl.classList.remove('is-hovering-btn');
        });
    });

});