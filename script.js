// CPMK-5: Array of Objects (10 Berita dengan Topik Berbeda)
let databaseBerita = [
    { id: 1, kategori: "Teknologi", judul: "Chip Otak 2026", gambar: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400", desc: "Integrasi AI langsung ke saraf manusia mulai diuji coba secara medis." },
    { id: 2, kategori: "Kesehatan", judul: "Vaksin Kanker Universal", gambar: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=400", desc: "Laboratorium global umumkan terobosan pencegahan mutasi sel kanker." },
    { id: 3, kategori: "Makanan", judul: "Daging Cetak 3D", gambar: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400", desc: "Restoran mewah mulai sajikan daging tanpa sembelihan hasil bioteknologi." },
    { id: 4, kategori: "Politik", judul: "Pemilu Digital IKN", gambar: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=400", desc: "Ibu Kota Baru akan menjadi pilot project pemungutan suara berbasis blockchain." },
    { id: 5, kategori: "Kriminalitas", judul: "Cyber-Crime Global", gambar: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400", desc: "Pencurian identitas digital meningkat, interpol perkuat keamanan siber." },
    { id: 6, kategori: "Olahraga", judul: "Olimpiade Virtual 2026", gambar: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400", desc: "E-sports resmi masuk dalam kategori medali utama di ajang internasional." },
    { id: 7, kategori: "Ekonomi", judul: "Mata Uang Tunggal ASEAN", gambar: "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?w=400", desc: "Rencana peluncuran mata uang digital bersama negara Asia Tenggara." },
    { id: 9, kategori: "Internasional", judul: "Koloni Mars Pertama", gambar: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=400", desc: "Space-X umumkan pengiriman gelombang pertama manusia ke planet merah." },
    { id: 10, kategori: "Bisnis", judul: "Kerja 4 Hari Seminggu", gambar: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400", desc: "Riset membuktikan produktivitas naik tajam dengan sistem kerja baru." }
];

const container = document.getElementById('news-container');
const form = document.getElementById('articleForm');

// Fungsi Render Berita
function renderNews() {
    container.innerHTML = "";
    databaseBerita.forEach(news => {
        const card = document.createElement('div');
        card.className = 'news-card';
        card.innerHTML = `
            <img src="${news.gambar}" alt="news">
            <div class="card-body">
                <span class="category-badge">${news.kategori}</span>
                <h3>${news.judul}</h3>
                <p>${news.desc}</p>
            </div>
            <button class="btn-delete" onclick="hapusBerita(${news.id})">Hapus</button>
        `;
        container.appendChild(card);
    });
}

// CPMK-5: Hapus item tanpa reload
function hapusBerita(id) {
    databaseBerita = databaseBerita.filter(n => n.id !== id);
    renderNews();
}

// CPMK-4: Validasi JavaScript
form.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;

    const author = document.getElementById('author');
    const email = document.getElementById('email');
    const donation = document.getElementById('donation');

    // Validasi Nama
    if(author.value.trim() === "") {
        document.getElementById('err-author').innerText = "Nama tidak boleh kosong!";
        valid = false;
    } else { document.getElementById('err-author').innerText = ""; }

    // Validasi Email
    if(!email.value.includes("@")) {
        document.getElementById('err-email').innerText = "Format email tidak valid!";
        valid = false;
    } else { document.getElementById('err-email').innerText = ""; }

    // Validasi Angka Positif
    if(donation.value <= 1000) {
        document.getElementById('err-donation').innerText = "Minimal donasi Rp 1.000 (Positif)!";
        valid = false;
    } else { document.getElementById('err-donation').innerText = ""; }

    if(valid) {
        // Tambah secara dinamis (CPMK-5)
        const baru = {
            id: Date.now(),
            kategori: document.getElementById('category').value,
            judul: `Karya: ${author.value}`,
            gambar: "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=400",
            desc: "Kontribusi artikel baru dari pengguna setia GlobalVarta."
        };
        databaseBerita.unshift(baru);
        renderNews();
        form.reset();
        alert("Artikel berhasil dikirim!");
    }
});

// Load awal
renderNews();