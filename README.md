# Library System with Geolocation (UCP 1)

**Nama**: [Duta Brahmana Nusantara]
**NIM**: [20230140191]
**Mata Kuliah**: Pengembangan Aplikasi Web

## Deskripsi
Aplikasi backend sederhana untuk manajemen perpustakaan yang memiliki fitur peminjaman berbasis lokasi. Aplikasi ini dibangun menggunakan Node.js, Express.js, dan Sequelize (MySQL).

## Struktur Project
-   **backend/**: Berisi source code server (Node.js, Express, Models).
-   **frontend/**: Berisi tampilan web sederhana (index.html).

## Cara Menjalankan Aplikasi

### 1. Persiapan Database
-   Pastikan **XAMPP** (MySQL) sudah berjalan.
-   Cek config di `backend/src/config/database.js`.

### 2. Install dan Run
Buka terminal, lalu masuk ke folder backend:
```bash
cd backend
npm install
npm run dev
```
Server berjalan di `http://localhost:3000`.

## Cara Menggunakan
Buka browser dan akses `http://localhost:3000` untuk melihat tampilan frontend sederhana.

Untuk testing API lengkap (Admin/User), gunakan Postman sesuai dokumentasi sebelumnya.

## Fitur & Validasi
-   **Validasi Input**:
    -   Register: Username & Password wajib diisi.
    -   Tambah Buku: `Title` dan `Author` tidak boleh kosong, `Stock` tidak boleh negatif.
    -   Pinjam Buku: Wajib menyertakan Koordinat (`latitude`, `longitude`).
-   **Role Based Access**:
    -   Admin: CRUD Buku, Lihat semua peminjam.
    -   User: Pinjam Buku, Lihat riwayat sendiri.

## Lampiran Screenshot (Bukti Praktikum)

### 1. Test Endpoint API (Postman)
**a. Register**
![Register API](SS/Register.png)

**b. Public Data (GET /books)**
![Get Public Books](SS/EnpointPublic.png)
![Detail Buku](SS/DetailBuku.png)

**c. User Peminjaman (POST /borrow)**
![Pinjam Buku API](SS/PinjamBukuUser.png)

**d. Admin Manage Buku**
*(Tambah, Edit, Hapus)*
![Tambah Buku API](SS/TambahBuku.png)
![Edit Buku API](SS/EditAdmin.png)
![Hapus Buku API](SS/HapusBuku.png)

### 2. Tampilan Web

**a. Halaman Login & Registrasi**
![Halaman Login](SS/HalamanLogin.png)

**b. Halaman Dashboard**
*(Dashboard User vs Admin)*
![Dashboard User](SS/DashboardUser.png)
![Dashboard Admin](SS/HalamanDahboardAdmin.png)

**c. Halaman Digital Library (User)**
*(Daftar Buku & Form Peminjaman dengan Peta)*
![Daftar Buku User](SS/DaftarBukuUser.png)
![Modal Pinjam + Peta](SS/PinjamBukuUserWeb.png)
![Riwayat Peminjaman](SS/RiwayatPeminjamanUser.png)

**d. Halaman Admin Kelola Buku**
*(CRUD Features)*
![List Buku Admin](SS/HalamanCRUDBukuAdmin.png)
![Tambah Buku Modal](SS/TambahBukuWeb.png)
![Edit Buku Modal](SS/EditBukuAdmin.png)
![Hapus Buku Confirm](SS/HapusBukuWeb.png)

**e. Admin: Daftar Peminjam**
![Admin Lihat Peminjam](SS/DaftarUserYgMeminjamBuku.png)

### 3. Struktur Database
**a. Tabel Users**
![Tabel Users](SS/TabelUsers.png)

**b. Tabel Books**
![Tabel Books](SS/TabelBooks.png)

**c. Tabel BorrowLogs (Riwayat)**
![Tabel BorrowLogs](SS/TabelBorrowLog.png)
