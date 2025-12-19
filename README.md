# VENDOR-A 

# Deskripsi Sistem

Sistem Vendor A dibuat untuk menyediakan data produk warung tradisional. Semua data dikirim dalam format string karena menggunakan sistem lama. Server berjalan dengan Express.js dan menyediakan endpoint API.

# Cara Menjalankan Server

Pastikan Node.js terinstall
Install dependencies: npm install express cors
Jalankan server: node server.js
Server akan berjalan di port 3000 (default) atau port yang ditentukan di environment variable PORT

# Struktur Data

Data produk menggunakan format JSON dengan 4 field:
kd_produk: Kode produk (string)
nm_brg: Nama barang (string)
hrg: Harga barang (string)
ket_stok: Status stok (string: "ada" atau "habis")

# Endpoint Tersedia

GET / - Halaman utama server
Response: "Server Vendor A (Warung Legacy) Siap!"
GET /api/warung - Data produk lengkap
Response: Array JSON dengan 5 produk
Format: Sesuai struktur data di atas

# Karakteristik Data

Semua field bertipe string, termasuk harga numerik
Status stok hanya ada 2 nilai: "ada" atau "habis"
Total 5 produk yang disediakan
Kode produk dimulai dengan "A" (A001 sampai A005)

# Contoh Response

![screenshoot](rakha.png)