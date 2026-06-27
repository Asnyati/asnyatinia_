/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Project, User } from '../types';
import { 
  Building2, 
  Plus, 
  Users, 
  MapPin, 
  Map, 
  Calendar, 
  ShieldCheck, 
  AlertCircle, 
  Edit2, 
  Check, 
  X,
  FolderKanban,
  FileCode,
  Sliders
} from 'lucide-react';

interface ProjectManagementProps {
  projects: Project[];
  users: User[];
  onAddProject: (newProj: Project) => void;
  onUpdateProjectTarget: (projId: string, newTarget: number, newProgress?: number) => void;
  currentUser: User;
}

export default function ProjectManagement({ 
  projects, 
  users, 
  onAddProject, 
  onUpdateProjectTarget,
  currentUser
}: ProjectManagementProps) {
  
  // New Project Form State
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState<'Jalan' | 'Jembatan' | 'Fasilitas Umum'>('Jalan');
  const [lokasi, setLokasi] = useState('');
  const [koordinat, setKoordinat] = useState('');
  const [progress, setProgress] = useState(0);
  const [targetProgress, setTargetProgress] = useState(10);
  const [tanggalMulai, setTanggalMulai] = useState('');
  const [estimasiSelesai, setEstimasiSelesai] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [budgetMock, setBudgetMock] = useState('');

  // Editing Project State
  const [editingProjId, setEditingProjId] = useState<string | null>(null);
  const [editingTarget, setEditingTarget] = useState<number>(0);
  const [editingProgress, setEditingProgress] = useState<number>(0);

  // Form notifications
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Simulated Audit Log List
  const [auditLogs, setAuditLogs] = useState<string[]>([
    'SYSTEM: Database terpusat SIPORA berhasil dimuat.',
    'SECURITY: Sesi login staf teknis Ahmad Faisal diaktifkan pada UTM 49S.',
    'AUDIT: Pengecekan pilar jembatan utama Sentolo terverifikasi PM.',
  ]);

  const pushAuditLog = (msg: string) => {
    const time = new Date().toLocaleTimeString();
    setAuditLogs(prev => [`[${time}] ${msg}`, ...prev]);
  };

  // Submit Project Form
  const handleSubmitProject = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (currentUser.role !== 'admin' && currentUser.role !== 'manager') {
      setErrorMsg('Hak Akses ditolak: Hanya Administrator atau Project Manager yang diizinkan mendaftarkan paket proyek baru.');
      return;
    }

    if (!nama.trim() || !lokasi.trim() || !koordinat.trim() || !deskripsi.trim() || !budgetMock.trim()) {
      setErrorMsg('Semua kolom form paket pekerjaan proyek wajib diisi secara valid.');
      return;
    }

    const newProj: Project = {
      id: `proj-custom-${Date.now()}`,
      nama,
      kategori,
      lokasi,
      koordinat,
      progress: Number(progress),
      targetProgress: Number(targetProgress),
      tanggalMulai: tanggalMulai || '22 Juni 2026',
      estimasiSelesai: estimasiSelesai || '15 Des 2026',
      deskripsi,
      budgetMock: budgetMock.startsWith('Rp') ? budgetMock : `Rp ${budgetMock}`
    };

    onAddProject(newProj);
    pushAuditLog(`PROYEK BARU: Paket Pekerjaan "${nama}" berhasil didaftarkan.`);
    
    setSuccessMsg(`Proyek "${nama}" sukses terdaftar secara terpusat.`);
    
    // Reset Form
    setNama('');
    setLokasi('');
    setKoordinat('');
    setProgress(0);
    setTargetProgress(10);
    setTanggalMulai('');
    setEstimasiSelesai('');
    setDeskripsi('');
    setBudgetMock('');

    setTimeout(() => setSuccessMsg(''), 4000);
  };

  // Save changes on editing project plan target
  const handleSaveEditTarget = (projId: string) => {
    onUpdateProjectTarget(projId, editingTarget, editingProgress);
    pushAuditLog(`UPDATE TARGET: Parameter target rencana proyek ID ${projId} diubah.`);
    setEditingProjId(null);
  };

  const startEditing = (proj: Project) => {
    setEditingProjId(proj.id);
    setEditingTarget(proj.targetProgress);
    setEditingProgress(proj.progress);
  };

  return (
    <div className="space-y-6">
      
      {/* Informative Admin block */}
      <div>
        <h2 className="text-xl font-black text-purple-950 flex items-center space-x-2">
          <FolderKanban className="h-5 w-5 text-purple-700 font-bold" />
          <span>Manajemen Target Proyek & Administrasi Staf</span>
        </h2>
        <p className="text-xs text-purple-800 font-bold mt-1">
          Konsol khusus Administrator dan Project Manager untuk mengontrol kurva rencana (target S-curve), mendaftarkan paket jalan-jembatan baru, serta memantau integrasi aktivitas operator lapangan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Left Hand: Creation Form (takes 3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* New Project Spawn Pane */}
          <div className="bg-purple-100/40 p-5 rounded-3xl border border-purple-200 shadow-2xs">
            <h3 className="text-sm font-black text-purple-950 border-b border-purple-200 pb-3 mb-4 flex items-center space-x-2 animate-pulse">
              <Plus className="w-4 h-4 text-purple-700 font-bold" />
              <span>Daftarkan Paket Pekerjaan Baru</span>
            </h3>

            {currentUser.role !== 'admin' && currentUser.role !== 'manager' ? (
              <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-xl text-xs flex items-start space-x-2">
                <AlertCircle className="w-4.5 h-4.5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="font-semibold leading-relaxed">
                  Perhatian: Peran aktif Anda ({currentUser.nama}) adalah <strong>"Tim Lapangan"</strong>. Anda hanya memiliki izin membaca data. Untuk mendaftarkan paket pekerjaan atau mengubah target, silakan klik tombol profil di pojok kanan atas navbar dan switch ke peran <strong>"Project Manager"</strong> atau <strong>"Admin"</strong>.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitProject} className="space-y-4 text-xs">
                
                {/* Project name */}
                <div>
                  <label className="block text-xs font-bold text-purple-900 mb-1">Nama Paket Konstruksi</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Pembangunan Jembatan Sei Carang Kepri"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    className="w-full text-xs rounded-xl border border-purple-250 px-3 py-2.5 bg-white text-purple-950 font-bold placeholder-purple-450"
                  />
                </div>

                {/* Category & Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-purple-900 mb-1">Bidang Jenis Pekerjaan</label>
                    <select
                      value={kategori}
                      onChange={(e) => setKategori(e.target.value as any)}
                      className="w-full text-xs rounded-xl border border-purple-250 px-3 py-2.5 bg-white text-purple-950 font-bold"
                    >
                      <option value="Jalan">Bidang Keasfalan (Jalan)</option>
                      <option value="Jembatan">Struktur Beton (Jembatan)</option>
                      <option value="Fasilitas Umum">Pedestrian & RTH (Fasum)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-purple-900 mb-1">Rencana Plafon Anggaran</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Rp 12.4 Miliar"
                      value={budgetMock}
                      onChange={(e) => setBudgetMock(e.target.value)}
                      className="w-full text-xs rounded-xl border border-purple-250 px-3 py-2.5 bg-white text-purple-950 font-bold font-mono"
                    />
                  </div>
                </div>

                {/* Location & gps */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-purple-900 mb-1">Kabupaten, Provinsi (Lokasi)</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Bintan, Kepulauan Riau"
                      value={lokasi}
                      onChange={(e) => setLokasi(e.target.value)}
                      className="w-full text-xs rounded-xl border border-purple-250 px-3 py-2.5 bg-white text-purple-950 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-purple-900 mb-1">Titik Baselineordinat GPS</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: 1.0543, 104.4533"
                      value={koordinat}
                      onChange={(e) => setKoordinat(e.target.value)}
                      className="w-full text-xs rounded-xl border border-purple-250 px-3 py-2.5 bg-white text-purple-950 font-bold font-mono"
                    />
                  </div>
                </div>

                {/* Milestones state progression targets */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-purple-900 mb-1">Progres Mulai Saat Ini ({progress}%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={progress}
                      onChange={(e) => setProgress(parseInt(e.target.value) || 0)}
                      className="w-full text-xs rounded-xl border border-purple-250 px-3 py-2.5 bg-white text-purple-950 font-bold font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-purple-900 mb-1">Target Kurva Rencana Rencana ({targetProgress}%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={targetProgress}
                      onChange={(e) => setTargetProgress(parseInt(e.target.value) || 0)}
                      className="w-full text-xs rounded-xl border border-purple-250 px-3 py-2.5 bg-white text-purple-950 font-bold font-mono"
                    />
                  </div>
                </div>

                {/* Execution Timeline dates */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-purple-900 mb-1">Tanggal Keberangkatan / Mulai Kerja</label>
                    <input
                      type="text"
                      placeholder="Contoh: 10 Mei 2026"
                      value={tanggalMulai}
                      onChange={(e) => setTanggalMulai(e.target.value)}
                      className="w-full text-xs rounded-xl border border-purple-250 px-3 py-2.5 bg-white text-purple-950 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-purple-900 mb-1">Target Tanggal Selesai</label>
                    <input
                      type="text"
                      placeholder="Contoh: 15 Desember 2026"
                      value={estimasiSelesai}
                      onChange={(e) => setEstimasiSelesai(e.target.value)}
                      className="w-full text-xs rounded-xl border border-purple-250 px-3 py-2.5 bg-white text-purple-950 font-bold"
                    />
                  </div>
                </div>

                {/* Description brief info */}
                <div>
                  <label className="block text-xs font-bold text-purple-900 mb-1">Ulasan Pekerjaan Paket</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Terangkan secara detail target jangka panjang, jangkauan seksi wilayah kemajuan proyek ini..."
                    value={deskripsi}
                    onChange={(e) => setDeskripsi(e.target.value)}
                    className="w-full text-xs rounded-xl border border-purple-250 p-3 bg-white text-purple-950 font-bold placeholder-purple-450"
                  />
                </div>

                {/* Notifications feedback */}
                {errorMsg && <p className="text-rose-700 font-bold">{errorMsg}</p>}
                {successMsg && <p className="text-emerald-700 font-bold">{successMsg}</p>}

                <button
                  type="submit"
                  className="w-full py-2.5 bg-purple-900 hover:bg-purple-950 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer transition-all border border-purple-950"
                >
                  Registrasi Proyek Baru
                </button>
              </form>
            )}
          </div>

          {/* Quick Config panel editor */}
          <div className="bg-purple-100/40 p-5 rounded-3xl border border-purple-200 shadow-2xs">
            <h3 className="text-sm font-black text-purple-950 border-b border-purple-200 pb-3 mb-4 flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-purple-700" />
              <span>Penyelarasan Target Rencana Proyek (S-Curve Curve)</span>
            </h3>
            <p className="text-xs text-purple-800 font-bold mb-3">
              Ubah nilai rencana teoritis (%) untuk mencerminkan penyesuaian adendum kontrak baru atau keterlambatan jadwal logistik material masif.
            </p>

            <div className="space-y-3.5">
              {projects.map((proj) => {
                const isEditing = editingProjId === proj.id;
                return (
                  <div key={proj.id} className="p-3.5 rounded-xl border border-purple-250 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-purple-50">
                    <div>
                      <span className="text-[10px] font-black text-purple-900 bg-purple-200 px-1.5 py-0.2 rounded font-mono uppercase border border-purple-300">{proj.kategori}</span>
                      <h4 className="font-extrabold text-purple-950 text-xs mt-1">{proj.nama}</h4>
                    </div>

                    {isEditing ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="w-24">
                          <span className="text-[9px] text-purple-800 font-bold block">Progres Aktual</span>
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={editingProgress}
                            onChange={(e) => setEditingProgress(parseInt(e.target.value) || 0)}
                            className="w-full text-xs px-2 py-1 rounded bg-white text-purple-950 font-bold border border-purple-300 font-mono"
                          />
                        </div>
                        <div className="w-24">
                          <span className="text-[9px] text-purple-800 font-bold block">Target Rencana</span>
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={editingTarget}
                            onChange={(e) => setEditingTarget(parseInt(e.target.value) || 0)}
                            className="w-full text-xs px-2 py-1 rounded bg-white text-purple-950 font-bold border border-purple-300 font-mono"
                          />
                        </div>
                        <div className="flex items-end self-end space-x-1 pl-1">
                          <button
                            onClick={() => handleSaveEditTarget(proj.id)}
                            className="p-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg cursor-pointer border border-emerald-700"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setEditingProjId(null)}
                            className="p-1.5 bg-white border border-purple-300 text-purple-950 rounded-lg cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-4">
                        <div className="text-right text-xs">
                          <span className="text-purple-700 text-[10px] block font-bold">Selisih Deviasi</span>
                          <strong className={`font-black ${proj.progress >= proj.targetProgress ? 'text-emerald-700' : 'text-rose-700'}`}>
                            {proj.progress - proj.targetProgress >= 0 ? '+' : ''}{proj.progress - proj.targetProgress}%
                          </strong>
                        </div>
                        {(currentUser.role === 'admin' || currentUser.role === 'manager') && (
                          <button
                            onClick={() => startEditing(proj)}
                            className="px-2.5 py-1.5 bg-purple-200 border border-purple-355 text-purple-950 hover:bg-purple-350 rounded-lg text-xs font-black cursor-pointer"
                          >
                            <Edit2 className="w-3 h-3 inline mr-1" />
                            <span>Atur</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Hand: Personnel & System logs (takes 2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Staf Registration Box */}
          <div className="bg-purple-100/40 p-5 rounded-3xl border border-purple-200 shadow-2xs">
            <h3 className="text-sm font-black text-purple-950 border-b border-purple-200 pb-3 mb-3 flex items-center space-x-2">
              <Users className="w-4 h-4 text-purple-700" />
              <span>Personil Teknisi Lapangan SIPORA</span>
            </h3>

            <div className="space-y-3.5">
              {users.map((usr) => (
                <div key={usr.id} className="flex items-center space-x-3 p-1">
                  <img
                    src={usr.avatar}
                    alt={usr.nama}
                    className="w-10 h-10 rounded-full object-cover ring-1 ring-purple-350"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0 text-xs">
                    <p className="font-extrabold text-purple-950 truncate leading-tight">{usr.nama}</p>
                    <p className="text-[10px] text-purple-800 font-bold truncate mt-0.5">{usr.email}</p>
                    <span className="text-[9px] font-black text-purple-950 bg-purple-200 px-1.5 py-0.2 rounded font-mono mt-1 inline-block border border-purple-300">
                      {usr.spesialisasi || usr.role.toUpperCase()}
                    </span>
                  </div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" title="Sesi Aktif Satelit"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Retro Audit Log Terminal block */}
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-900 shadow-md">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2.5 mb-3">
              <h3 className="text-xs font-bold text-slate-200 flex items-center space-x-2">
                <FileCode className="w-4 h-4 text-purple-400 animate-pulse" />
                <span>Console Log Monitoring Lapangan</span>
              </h3>
              <span className="text-[8px] bg-slate-900 text-purple-400 font-mono px-1.5 py-0.5 rounded border border-slate-800">TELEMETRY</span>
            </div>
            
            <div className="h-48 overflow-y-auto space-y-1.5 font-mono text-[9px] text-purple-400/90 leading-tight">
              {auditLogs.map((log, index) => (
                <div key={index} className="flex space-x-1">
                  <span className="text-slate-650 inline-block">›</span>
                  <p className="flex-1 truncate grayscale-[25%]" title={log}>{log}</p>
                </div>
              ))}
              <div className="text-slate-600 text-[8px]">... listening for incoming satellite report updates from field units</div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
