/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  nama: string;
  kategori: 'Jalan' | 'Jembatan' | 'Fasilitas Umum';
  lokasi: string;
  koordinat: string;
  progress: number;
  targetProgress: number;
  tanggalMulai: string;
  estimasiSelesai: string;
  deskripsi: string;
  budgetMock: string;
}

export interface Report {
  id: string;
  projectId: string;
  projectName: string;
  tanggal: string;
  pengirim: string;
  lokasiDetail: string;
  koordinat: string;
  progressUpdate: number; // Persentase progres pada laporan ini (0-100)
  deskripsi: string;
  foto: string; // URL foto/gambar bukti lapangan
  status: 'Menunggu Validasi' | 'Disetujui' | 'Ditolak';
  catatanManager?: string;
  updatedAt?: string;
}

export interface User {
  id: string;
  nama: string;
  email: string;
  role: 'tim_lapangan' | 'manager' | 'admin';
  avatar: string;
  spesialisasi?: string;
}
