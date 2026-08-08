// projects-data.js
// Berisi semua data proyek. File ini di-load sebelum logic template.

const PROJECTS_DATA = [
    {
        id: "oriena-web",
        title: "ORIENA WEB",
        category: "E-Commerce / Custom Bakery",
        tags: ["React", "Webflow", "UI/UX"],
        cover: "assets/orienaweb.jpg", // Path ke gambar cover
        year: "2023",
        role: "Front-End Developer & UI Designer",
        summary: "Oriena Web adalah platform e-commerce kustom untuk artisan bakery. Menawarkan pengalaman berbelanja kue dan hampers yang mulus, interaktif, dan premium.",
        problem: "Klien sebelumnya menggunakan platform standar yang kaku dan tidak bisa menonjolkan visual produk kue mereka yang premium. Proses checkout juga membingungkan pelanggan.",
        process: "Saya memulai dengan merombak total wireframe di Figma, berfokus pada fotografi produk. Kemudian saya mengembangkan front-end menggunakan React dengan animasi Webflow untuk transisi yang elegan.",
        result: "Website berhasil meningkatkan waktu retensi pelanggan sebesar 45% dan konversi pemesanan hampers naik 30% di bulan pertama peluncuran.",
        gallery: [
            "assets/orienaweb.jpg", 
            "assets/orienaweb.jpg" // Ganti dengan screenshot asli nanti
        ],
        liveLink: "https://oriena.com", // Hapus baris ini jika tidak ada link live
        repoLink: "https://github.com/hayican/oriena"
    },
    {
        id: "harmonic-discovery",
        title: "HARMONIC",
        category: "SaaS Platform",
        tags: ["VC S21", "UI/UX", "Next.js"],
        cover: "assets/gambar-project-2.png",
        year: "2021",
        role: "Product Designer",
        summary: "Platform penemuan startup dan investasi berbasis data untuk modal ventura.",
        problem: "Terlalu banyak data yang berserakan membuat investor kesulitan menemukan metrik utama startup.",
        process: "Membuat dashboard dashboard bento-grid yang memusatkan informasi kunci dalam satu pandangan.",
        result: "Diadopsi oleh 15+ perusahaan modal ventura teratas di Silicon Valley.",
        gallery: [], // Kosongkan array jika tidak ada galeri
        liveLink: "https://harmonic.ai",
        repoLink: "" // Kosongkan string jika tidak ada repo
    }
    // Tambahkan project lainnya di sini dengan format yang sama...
];