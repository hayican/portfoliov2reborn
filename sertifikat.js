document.addEventListener("DOMContentLoaded", () => {
    
    // 1. DATA SERTIFIKAT LU (Silakan ganti teks dan link gambarnya)
    const certificates = [
        {
            id: 1,
            title: "ELEVAITE AI - PREPATION COURSE FOR AZURE AI-900",
            issuer: "MICROSOFT LEARNING",
            year: "2025",
            image: "assets/sertifikat/ELEVAITE.webp"
        },
        {
            id: 2,
            title: "FICPACT - Web Development",
            issuer: "UNIKA SOEGIJAPRANATA",
            year: "2024",
            image: "assets/sertifikat/FICTPACTCUP.webp"
        },
        {
            id: 3,
            title: "WCC - Web Development",
            issuer: "UNISNU JEPARA",
            year: "2024",
            image: "assets/sertifikat/WCC.webp"
        },
        {
            id: 4,
            title: "MAGE 12 APPDEV - Finalist",
            issuer: "INSTITUT TEKNOLOGI SEPULUH NOPEMBER",
            year: "2026",
            image: "assets/sertifikat/MAGE12APPDEV.webp"
        },

    ];

    // 2. RENDER DATA KE DALAM GRID
    const gridContainer = document.getElementById('certGridContainer');
    
    if (gridContainer) {
        certificates.forEach(cert => {
            const card = document.createElement('div');
            card.className = 'cert-card';
            card.setAttribute('data-id', cert.id); 
            
            card.innerHTML = `
                <div class="cert-image-wrapper">
                    <span class="cert-year-badge">${cert.year}</span>
                    <img src="${cert.image}" alt="${cert.title}" loading="lazy" decoding="async">
                </div>
                <div class="cert-info">
                    <div>
                        <h3 class="cert-title">${cert.title}</h3>
                        <span class="cert-issuer">${cert.issuer}</span>
                    </div>
                    <div class="view-cert-btn">View Certificate</div>
                </div>
            `;
            
            gridContainer.appendChild(card);
        });
    }

    // 3. LOGIKA POP-UP MODAL (GAMBAR SAJA)
    const modalOverlay = document.getElementById('certModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalImg = document.getElementById('m-img');
    
    const customCursorEl = document.getElementById('customCursor');
    const cursorLabelEl = document.getElementById('cursorLabel');

    // Fungsi Buka Modal
    const openModal = (id) => {
        const cert = certificates.find(c => c.id === parseInt(id));
        if (!cert) return;

        // Suntikkan hanya gambar ke dalam modal
        modalImg.src = cert.image;
        modalImg.alt = cert.title;

        // Munculkan Modal
        modalOverlay.classList.add('active');
        
        // Kembalikan kursor ke normal jika tadi sedang hover
        if(customCursorEl) customCursorEl.classList.remove('is-hovering-btn');
        if(cursorLabelEl) cursorLabelEl.textContent = 'You';
    };

    // Fungsi Tutup Modal
    const closeModal = () => {
        modalOverlay.classList.remove('active');
        // Kosongkan src hanya jika modal benar-benar masih tertutup.
        setTimeout(() => {
            if (!modalOverlay.classList.contains('active')) {
                modalImg.src = "";
            }
        }, 400);
    };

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

    // Deteksi klik pada tombol close X
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }

    // Deteksi klik di luar gambar untuk menutup (di area hitam blur)
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay || e.target.classList.contains('modal-body') || e.target.classList.contains('modal-content')) {
                closeModal();
            }
        });
    }
});