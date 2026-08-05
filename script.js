document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. GENERATOR PENGGARIS & JAM (Dari Tahap Sebelumnya) ---
    const rulerContainer = document.getElementById("ruler-container");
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

    const clockElement = document.getElementById("live-clock");
    setInterval(() => {
        const now = new Date();
        let hours = now.getHours();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        clockElement.textContent = `${hours.toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')} ${ampm}`;
    }, 1000);

    // --- 2. EFEK PARTIKEL TEKS (Canvas) ---
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    
    // Sesuaikan ukuran canvas dengan containernya
    canvas.width = 1000;
    canvas.height = 350;

    let particleArray = [];
    
    // Setup area sensitif kursor (radius magnet)
    let mouse = {
        x: null,
        y: null,
        radius: 80 // Semakin besar, semakin jauh jangkauan tolakan partikel
    }

    // Melacak posisi kursor HANYA saat berada di atas area canvas
    canvas.addEventListener('mousemove', function(event) {
        const rect = canvas.getBoundingClientRect();
        // Menghitung posisi kursor relatif terhadap canvas
        mouse.x = event.x - rect.left;
        mouse.y = event.y - rect.top;
    });

    // Mengembalikan partikel saat kursor keluar
    canvas.addEventListener('mouseleave', function() {
        mouse.x = undefined;
        mouse.y = undefined;
    });

    // Kelas Partikel
    class Particle {
        constructor(x, y, color) {
            this.x = x + (Math.random() * 20 - 10); // Posisi awal diacak sedikit agar efek 'merakit' terlihat saat diload
            this.y = y + (Math.random() * 20 - 10);
            this.baseX = x; // Titik asli kembalinya partikel
            this.baseY = y;
            this.size = 2.5; // Ukuran kotak butiran
            this.color = color;
            this.density = (Math.random() * 30) + 5; // Berat/kecepatan respons partikel
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.fillRect(this.x, this.y, this.size, this.size);
        }
        
        update() {
            // Logika tolak-menolak (magnet kutub sama)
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
                // Dorong partikel menjauh
                this.x -= directionX;
                this.y -= directionY;
            } else {
                // Efek pegas (spring) untuk kembali ke posisi asal
                if (this.x !== this.baseX) {
                    let dx = this.x - this.baseX;
                    this.x -= dx / 10;
                }
                if (this.y !== this.baseY) {
                    let dy = this.y - this.baseY;
                    this.y -= dy / 10;
                }
            }
        }
    }

    function initParticles() {
        particleArray = [];
        
        // 1. Tulis teks putih polos di canvas sementara
        ctx.fillStyle = 'white';
        ctx.font = '900 130px Inter, sans-serif'; 
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IMPOSSIBLE', canvas.width / 2, canvas.height / 2 - 60);
        ctx.fillText('TO IGNORE .', canvas.width / 2, canvas.height / 2 + 60);
        
        // 2. Pindai piksel layar (ambil datanya)
        const textCoordinates = ctx.getImageData(0, 0, canvas.width, canvas.height);
        
        // 3. Bersihkan canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 4. Ubah setiap piksel teks yang ditemukan menjadi objek Partikel
        // Angka 4 dan 4 pada perulangan di bawah mengatur kerapatan/jarak antar partikel
        for (let y = 0, y2 = textCoordinates.height; y < y2; y += 4) {
            for (let x = 0, x2 = textCoordinates.width; x < x2; x += 4) {
                // Cek opacity piksel (jika lebih besar dari 128 berarti itu bagian dari teks)
                if (textCoordinates.data[(y * 4 * textCoordinates.width) + (x * 4) + 3] > 128) {
                    
                    // Membuat pola warna selang-seling (Oranye & Biru Navy) menyerupai referensi
                    let color = (x + y) % 8 < 4 ? '#f2552c' : '#12151b';
                    
                    particleArray.push(new Particle(x, y, color));
                }
            }
        }
    }

    // Loop Animasi 60FPS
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
});