const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
const PORT = 3000;

app.get('/api/profil', (req, res) => {
  res.json({
    prodi: "Teknologi Rekayasa Komputer Jaringan (TRKJ)",
    fakultas: "Teknik",
    visi: "Menjadi program studi vokasi yang unggul dalam bidang jaringan komputer dan teknologi informasi.",
    misi: [
      "Menyelenggarakan pendidikan vokasi berbasis praktik",
      "Mengembangkan riset terapan di bidang jaringan komputer",
      "Menjalin kemitraan dengan industri"
    ],
    akreditasi: "Baik Sekali",
    ketua_prodi: "Dr. Andi Pratama, M.Kom"
  });
});

app.get('/api/dosen', (req, res) => {
  res.json([
    { nama: "Dr. Andi Pratama, M.Kom", bidang: "Jaringan Komputer", email: "andi.pratama@kampus.ac.id" },
    { nama: "Siti Nurhaliza, M.T.", bidang: "Keamanan Jaringan", email: "siti.nurhaliza@kampus.ac.id" },
    { nama: "Budi Santoso, M.Kom", bidang: "Pemrograman Web", email: "budi.santoso@kampus.ac.id" },
    { nama: "Dewi Lestari, M.T.", bidang: "Basis Data", email: "dewi.lestari@kampus.ac.id" }
  ]);
});

app.get('/api/berita', (req, res) => {
  res.json([
    { judul: "Prodi TRKJ Raih Akreditasi Baik Sekali", tanggal: "2026-11-20", isi: "Prodi TRKJ berhasil meraih akreditasi Baik Sekali dari BAN-PT." },
    { judul: "Mahasiswa TRKJ Juara Lomba Jaringan Nasional", tanggal: "2026-11-15", isi: "Tim mahasiswa TRKJ meraih juara 1 lomba Cisco Networking Competition." },
    { judul: "Kuliah Tamu: Keamanan Siber di Era AI", tanggal: "2026-11-10", isi: "Prodi TRKJ mengadakan kuliah tamu tentang keamanan siber." }
  ]);
});

app.get('/api/karir', (req, res) => {
  res.json([
    { posisi: "Network Engineer", perusahaan: "PT Telkom Indonesia", lokasi: "Jakarta", batas_waktu: "2026-12-31" },
    { posisi: "IT Support", perusahaan: "PT Sorong Digital", lokasi: "Sorong, Papua Barat", batas_waktu: "2026-12-20" },
    { posisi: "Web Developer", perusahaan: "PT Nusantara Tech", lokasi: "Remote", batas_waktu: "2027-01-15" }
  ]);
});

app.get('/api/pedoman', (req, res) => {
  res.json([
    { judul: "Pedoman Penulisan Tugas Akhir 2026", isi: "Aturan penulisan, format laporan, dan tata cara bimbingan.", link_unduh: "https://kampus.ac.id/pedoman-ta-2026.pdf" },
    { judul: "Pedoman Seminar Proposal", isi: "Tata cara pelaksanaan seminar proposal.", link_unduh: "https://kampus.ac.id/pedoman-seminar.pdf" }
  ]);
});

app.get('/api/yudisium', (req, res) => {
  res.json({
    tanggal: "2026-12-18",
    tempat: "Aula Utama Kampus",
    syarat: ["Sudah lulus semua mata kuliah", "Sudah mengumpulkan Tugas Akhir", "Bebas administrasi keuangan", "Mengisi tracer study"],
    keterangan: "Peserta wajib hadir 30 menit sebelum acara dimulai."
  });
});

app.get('/', (req, res) => {
  res.json({ pesan: "Backend TRKJ berjalan! Coba buka /api/profil" });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});