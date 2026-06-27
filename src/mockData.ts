/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Report, User } from './types';

export const INITIAL_USERS: User[] = [
  {
    id: 'user-1',
    nama: 'Budi Santoso',
    email: 'budi.lapangan@proyek.go.id',
    role: 'tim_lapangan',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    spesialisasi: 'Teknisi Jalan & Jembatan'
  },
  {
    id: 'user-2',
    nama: 'Ahmad Faisal',
    email: 'ahmad.lapangan@proyek.go.id',
    role: 'tim_lapangan',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    spesialisasi: 'Supervisor Lapangan & K3'
  },
  {
    id: 'user-3',
    nama: 'Hendry Kurniawan, S.T.',
    email: 'hendry.manager@proyek.go.id',
    role: 'manager',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    spesialisasi: 'Senior Project Manager'
  },
  {
    id: 'user-4',
    nama: 'Aditya Pratama',
    email: 'aditya.admin@proyek.go.id',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    spesialisasi: 'Administrator Sistem Pusat'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    nama: 'Pembangunan Flyover Dirgantara Kulon Progo',
    kategori: 'Jembatan',
    lokasi: 'Sentolo, Kulon Progo, DI Yogyakarta',
    koordinat: '-7.8214, 110.2215',
    progress: 68,
    targetProgress: 75,
    tanggalMulai: '15 Januari 2026',
    estimasiSelesai: '30 Oktober 2026',
    budgetMock: 'Rp 48.5 Miliar',
    deskripsi: 'Proyek konstruksi jembatan layang (flyover) struktur beton bertulang sepanjang 420 meter guna mengurai kepadatan jalur logistik nasional dan meminimalkan resiko perlintasan sebidang kereta api.'
  },
  {
    id: 'proj-2',
    nama: 'Pelebaran & Preservasi Jalan Lingkar Selatan Cianjur',
    kategori: 'Jalan',
    lokasi: 'Cianjur Kota - Cilaku, Jawa Barat',
    koordinat: '-6.8219, 107.1422',
    progress: 82,
    targetProgress: 80,
    tanggalMulai: '10 Februari 2026',
    estimasiSelesai: '25 Agustus 2026',
    budgetMock: 'Rp 22.8 Miliar',
    deskripsi: 'Pekerjaan pelebaran jalan dari semula 7 meter menjadi 11 meter termasuk pengaspalan ulang (overlay) berspesifikasi AC-WC demi memperlancar akses distribusi hasil tani Jawa Barat.'
  },
  {
    id: 'proj-3',
    nama: 'Revitalisasi Pedestrian Terpadu & RTH alun-alun Kudus',
    kategori: 'Fasilitas Umum',
    lokasi: 'Kudus Kota, Jawa Tengah',
    koordinat: '-6.8048, 110.8404',
    progress: 45,
    targetProgress: 55,
    tanggalMulai: '05 April 2026',
    estimasiSelesai: '15 Desember 2026',
    budgetMock: 'Rp 14.3 Miliar',
    deskripsi: 'Penataan pedestrian ramah disabilitas (pemasangan guiding block), pemasangan jaringan utilitas bawah tanah (duct flow), serta revitalisasi area terbuka hijau sekitar alun-alun.'
  },
  {
    id: 'proj-4',
    nama: 'Pembangunan Jembatan Gantung Wisata Teluk Tomini',
    kategori: 'Jembatan',
    lokasi: 'Parigi Moutong, Sulawesi Tengah',
    koordinat: '-0.8354, 120.1928',
    progress: 30,
    targetProgress: 35,
    tanggalMulai: '01 Maret 2026',
    estimasiSelesai: '20 Desember 2026',
    budgetMock: 'Rp 8.9 Miliar',
    deskripsi: 'Pembangunan jembatan gantung pedestrian sepanjang 150 meter di kawasan teluk wisata bahari untuk mempermudah konektivitas antarpulau kecil bagi warga lokal dan wisatawan.'
  }
];

export const INITIAL_REPORTS: Report[] = [
  {
    id: 'rep-1',
    projectId: 'proj-1',
    projectName: 'Pembangunan Flyover Dirgantara Kulon Progo',
    tanggal: '2026-06-18',
    pengirim: 'Budi Santoso',
    lokasiDetail: 'Abutment A1 - Pier Head Utama',
    koordinat: '-7.82142, 110.22153',
    progressUpdate: 65,
    deskripsi: 'Selesai melaksanakan pengetesan keandalan beton (pile integrity test) pada pilar penyangga utama A1. Hasil uji menunjukkan kekuatan optimal K-400. Dilanjutkan pemasangan bekisting baja penopang girder bentang 1.',
    foto: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&auto=format&fit=crop&q=80',
    status: 'Disetujui',
    catatanManager: 'Hasil uji integrasi beton sdh diverifikasi tim lab. Pekerjaan bekisting pilar silakan dilanjutkan dengan K3 terakreditasi.',
    updatedAt: '2026-06-19 09:30'
  },
  {
    id: 'rep-2',
    projectId: 'proj-2',
    projectName: 'Pelebaran & Preservasi Jalan Lingkar Selatan Cianjur',
    tanggal: '2026-06-20',
    pengirim: 'Ahmad Faisal',
    lokasiDetail: 'STA 4+200 s/d STA 4+500 Utara',
    koordinat: '-6.82195, 107.14218',
    progressUpdate: 82,
    deskripsi: 'Pengamparan agregat lapis pondasi atas (LPA) Kelas A setebal 15cm telah rampung. Pagi ini dilanjutkan penyemprotan bahan pengikat aspal cair (Prime Coat) sebagai persiapan aspal AC-BC esok hari.',
    foto: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?w=800&auto=format&fit=crop&q=80',
    status: 'Disetujui',
    catatanManager: 'Terlihat rapi dan padat. Pastikan pembersihan sisa kerikil sebelum penyemprotan aspal cair agar lekat sempurna.',
    updatedAt: '2026-06-21 11:15'
  },
  {
    id: 'rep-3',
    projectId: 'proj-3',
    projectName: 'Revitalisasi Pedestrian Terpadu & RTH alun-alun Kudus',
    tanggal: '2026-06-21',
    pengirim: 'Budi Santoso',
    lokasiDetail: 'Koridor pedestrian sisi timur Alun-alun',
    koordinat: '-6.80482, 110.84039',
    progressUpdate: 45,
    deskripsi: 'Pemasangan ubin teraso difabel warna kuning terang (guiding block strip & dot) sepanjang 80 meter. Sambungan presisi dan rapi. Ada kendala sedikit pada saluran gorong-gorong utilitas di bawahnya yang memerlukan relokasi kabel fiber.',
    foto: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&auto=format&fit=crop&q=80',
    status: 'Disetujui',
    catatanManager: 'Bagus untuk guiding block. Koordinasikan dengan Dinas Kominfo terkait pemindahan kabel serat optik agar tidak mengganggu jadwal ubin.',
    updatedAt: '2026-06-22 14:00'
  },
  {
    id: 'rep-4',
    projectId: 'proj-4',
    projectName: 'Pembangunan Jembatan Gantung Wisata Teluk Tomini',
    tanggal: '2026-06-22',
    pengirim: 'Ahmad Faisal',
    lokasiDetail: 'Tebing Penyangga Selatan - Anchor Block',
    koordinat: '-0.83544, 120.19282',
    progressUpdate: 35, // Tim ingin update ke 35%
    deskripsi: 'Konstruksi blok angkur (anchor block) pengikat kabel jembatan sisi selatan. Pengecoran fondasi dalam (bored pile) sedalam 12 meter telah selesai 100%. Sedang melakukan penyusunan besi pengait kabel sling baja utama.',
    foto: 'https://images.unsplash.com/photo-1545628549-3bc6e01bc3b3?w=800&auto=format&fit=crop&q=80',
    status: 'Menunggu Validasi',
    catatanManager: ''
  }
];
