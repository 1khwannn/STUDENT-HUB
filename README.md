# STUDENTHUB — School Administration System

Project React Native + Expo Router dengan JavaScript untuk demonstrasi aplikasi manajemen data siswa pada Android, iOS, dan Web.

## Fitur yang tersedia

- Login berdasarkan role: Administrator, Guru, dan Siswa.
- Dashboard dengan ringkasan data siswa dan jumlah kelas.
- Manajemen data siswa: lihat, cari, filter kelas, tambah, edit, dan hapus.
- Validasi kolom wajib, format NIS, dan keunikan NIS.
- Konfirmasi sebelum menghapus data.
- Profil akun dan logout.
- Penyimpanan lokal persisten melalui AsyncStorage.
- Tampilan responsif dengan tema putih-biru.

## Kebutuhan

- Node.js **22.13 atau lebih baru**.
- npm.
- Expo Go yang kompatibel untuk pengujian Android/iOS, atau browser untuk Web.

## Menjalankan project

```bash
cd STUDENTHUB
npm install
npx expo install --fix
npx expo-doctor
npx expo start
```

- Tekan `w` pada Terminal Expo untuk membuka versi Web.
- Scan QR code dengan Expo Go untuk pengujian pada ponsel.
- Tekan `a` jika Android emulator sudah disiapkan.
- Tekan `i` jika iOS Simulator tersedia pada Mac dengan Xcode.

## Akun demonstrasi

| Role | Username | Password |
|---|---|---|
| Administrator | `admin` | `admin123` |
| Guru | `guru` | `guru123` |
| Siswa | `siswa` | `siswa123` |

Pada halaman login, setiap akun juga dapat dipilih melalui bagian **Akun Demonstrasi**.

## Data contoh

Data awal siswa akan dimuat saat aplikasi pertama kali dijalankan. Perubahan data disimpan secara lokal pada perangkat/browser yang sama. Data awal hanya contoh dan dapat diedit atau dihapus melalui akun administrator.

## Build APK Android dengan EAS

Install EAS CLI dan login ke akun Expo:

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

Profile `preview` pada `eas.json` menghasilkan APK untuk distribusi internal. Build iOS memerlukan akun dan konfigurasi Apple yang sesuai.

## Struktur ringkas

```text
STUDENTHUB/
├── src/
│   ├── app/
│   │   ├── (tabs)/
│   │   │   ├── _layout.js
│   │   │   ├── index.js
│   │   │   ├── students.js
│   │   │   └── profile.js
│   │   ├── _layout.js
│   │   ├── index.js
│   │   ├── login.js
│   │   └── student-form.js
│   ├── contexts/
│   ├── data/
│   └── theme/
├── app.json
├── eas.json
└── package.json
```

## Catatan teknis dan keamanan

Project ini menggunakan akun demo lokal untuk kebutuhan pengembangan dan presentasi. Password demo tersimpan pada source code dan bukan autentikasi produksi. AsyncStorage merupakan penyimpanan key-value lokal yang tidak terenkripsi. Jangan masukkan data pribadi siswa yang sebenarnya ke build demo ini. Untuk pemakaian sekolah multi-pengguna, hubungkan aplikasi dengan backend/database terpusat, hash password di server, validasi otorisasi di server, dan mekanisme sinkronisasi.

Aplikasi ini memenuhi alur inti tugas manajemen data siswa. Modul seperti absensi, manajemen guru penuh, pengumuman, laporan PDF, dan backup cloud belum diimplementasikan pada paket ini.
