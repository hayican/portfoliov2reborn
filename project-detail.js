document.addEventListener("DOMContentLoaded", () => {
    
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
                        <img src="${imgSrc}" alt="Project View" loading="lazy" decoding="async">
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

});