document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. INISIALISASI BINTANG MALAM & KURSOR ---
    const starsContainer = document.getElementById('stars-container');
    if (starsContainer) {
        for (let i = 0; i < 150; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = `${Math.random() * 100}vw`;
            star.style.top = `${Math.random() * 100}vh`;
            star.style.width = `${Math.random() * 1.5 + 1}px`;
            star.style.height = star.style.width;
            star.style.animationDuration = `${Math.random() * 3 + 2}s`;
            star.style.animationDelay = `${Math.random() * 5}s`;
            if (parseFloat(star.style.top) > 70) star.style.opacity = Math.random() * 0.4; 
            starsContainer.appendChild(star);
        }
    }

    const customCursor = document.getElementById('customCursor');
    if (customCursor) {
        document.addEventListener('mousemove', (e) => {
            customCursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        });
    }

    // --- 2. LOGIKA RENDER DATA DETAIL PROJECT ---
    
    // Ambil Parameter '?id=' dari URL
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = urlParams.get('id');

    // Cari data di Array PROJECTS_DATA (berasal dari projects-data.js)
    const projectData = PROJECTS_DATA.find(p => p.id === projectId);

    const contentArea = document.getElementById('project-content-area');
    const notFoundArea = document.getElementById('not-found-area');

    if (projectData) {
        // Tampilkan area konten, sembunyikan 404
        contentArea.style.display = 'block';
        notFoundArea.style.display = 'none';

        // Update Title Page Browser
        document.title = `${projectData.title} - Fatih Portfolio`;

        // Suntik Teks & Gambar
        document.getElementById('pd-title').textContent = projectData.title;
        document.getElementById('pd-category').textContent = projectData.category;
        document.getElementById('pd-year').textContent = projectData.year;
        document.getElementById('pd-role').textContent = projectData.role;
        document.getElementById('pd-summary').textContent = projectData.summary;
        document.getElementById('pd-problem').textContent = projectData.problem;
        document.getElementById('pd-process').textContent = projectData.process;
        document.getElementById('pd-result').textContent = projectData.result;
        
        const coverImg = document.getElementById('pd-cover');
        coverImg.src = projectData.cover;
        coverImg.alt = projectData.title;

        // Render Tags
        const tagsContainer = document.getElementById('pd-tags');
        tagsContainer.innerHTML = projectData.tags.map(tag => `<span class="tag-pill">${tag}</span>`).join('');

        // Render Links (Bila ada)
        const linksContainer = document.getElementById('pd-links');
        let linksHTML = '';
        if (projectData.liveLink) {
            linksHTML += `<a href="${projectData.liveLink}" target="_blank" class="btn-primary w-full">Visit Live Site <i class="ph-bold ph-arrow-up-right"></i></a>`;
        }
        if (projectData.repoLink) {
            linksHTML += `<a href="${projectData.repoLink}" target="_blank" class="btn-outline w-full" style="margin-top:12px">View Repository</a>`;
        }
        linksContainer.innerHTML = linksHTML;

        // Render Galeri
        const gallerySection = document.getElementById('pd-gallery-section');
        const galleryGrid = document.getElementById('pd-gallery');
        if (projectData.gallery && projectData.gallery.length > 0) {
            galleryGrid.innerHTML = projectData.gallery.map(imgSrc => `
                <div class="gallery-item">
                    <img src="${imgSrc}" alt="Gallery Image" loading="lazy">
                </div>
            `).join('');
            gallerySection.style.display = 'block';
        } else {
            gallerySection.style.display = 'none'; // Sembunyikan kalau tidak ada gambar
        }

    } else {
        // Jika ID tidak valid / tidak ada parameter
        contentArea.style.display = 'none';
        notFoundArea.style.display = 'flex';
    }
});