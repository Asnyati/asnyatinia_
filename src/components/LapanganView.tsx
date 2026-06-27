/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Project, Report, User } from '../types';
import ReportForm from './ReportForm';
import { 
  ClipboardList, 
  History, 
  HardHat, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  MapPin, 
  FileText,
  Calendar,
  AlertCircle
} from 'lucide-react';

interface LapanganViewProps {
  projects: Project[];
  reports: Report[];
  currentUser: User;
  onAddReport: (newReport: Report) => void;
}

export default function LapanganView({ 
  projects, 
  reports, 
  currentUser, 
  onAddReport 
}: LapanganViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'lapor' | 'histori'>('lapor');
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  // Filter reports submitted only by this field user
  const myReports = useMemo(() => {
    return reports.filter(r => 
      r.pengirim === currentUser.nama
    );
  }, [reports, currentUser]);

  // General counters
  const counters = useMemo(() => {
    const approved = myReports.filter(r => r.status === 'Disetujui').length;
    const pending = myReports.filter(r => r.status === 'Menunggu Validasi').length;
    const rejected = myReports.filter(r => r.status === 'Ditolak').length;
    return { approved, pending, rejected, total: myReports.length };
  }, [myReports]);

  return (
    <div className="space-y-6">
      
      {/* Page Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 to-indigo-800 p-6 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="bg-white/15 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-widest uppercase font-bold text-purple-200">
              WORKSPACE TEKNISI LAPANGAN
            </span>
            <h1 className="text-xl sm:text-2xl font-black mt-1">
              Sistem Pelaporan Bukti Fisik Lapangan (SIPORA)
            </h1>
            <p className="text-xs text-purple-200/90 mt-1 max-w-2xl leading-relaxed">
              Selamat datang, <strong className="font-bold underline text-white">{currentUser.nama}</strong>. Hubungkan dokumentasimu langsung dengan pangkalan data pusda bina marga.
            </p>
          </div>
          <div className="bg-white/10 text-white p-3 rounded-2xl border border-white/15 flex items-center space-x-3 self-start sm:self-center shrink-0">
            <HardHat className="h-6 w-6 text-purple-300" />
            <div className="text-xs">
              <span className="text-[9px] font-bold text-purple-300 tracking-wider block uppercaseLeading-none">STAF TEKNIS</span>
              <p className="font-extrabold leading-tight">{currentUser.spesialisasi || 'Ahli Konstruksi'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Metrics of My Reports */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200 shadow-2xs">
          <span className="text-purple-750 block text-[10px] uppercase font-bold tracking-wider">Total Laporan Anda</span>
          <div className="flex items-baseline space-x-2 mt-1">
            <span className="text-2xl font-black text-purple-950">{counters.total}</span>
            <span className="text-[10px] text-purple-750 font-medium">berkas</span>
          </div>
        </div>

        <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200 shadow-2xs border-l-4 border-l-purple-500">
          <span className="text-purple-600 block text-[10px] uppercase font-bold tracking-wider">Menunggu Tinjauan</span>
          <div className="flex items-baseline space-x-2 mt-1">
            <span className="text-2xl font-black text-purple-600">{counters.pending}</span>
            <span className="text-[10px] text-purple-500 font-medium font-mono">pending</span>
          </div>
        </div>

        <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200 shadow-2xs border-l-4 border-l-emerald-500">
          <span className="text-emerald-600 block text-[10px] uppercase font-bold tracking-wider">Telah Disetujui</span>
          <div className="flex items-baseline space-x-2 mt-1">
            <span className="text-2xl font-black text-emerald-600">{counters.approved}</span>
            <span className="text-[10px] text-emerald-700 font-medium">valid</span>
          </div>
        </div>

        <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200 shadow-2xs border-l-4 border-l-red-500">
          <span className="text-red-600 block text-[10px] uppercase font-bold tracking-wider">Perlu Upaya Revisi</span>
          <div className="flex items-baseline space-x-2 mt-1">
            <span className="text-2xl font-black text-red-600">{counters.rejected}</span>
            <span className="text-[10px] text-red-750 font-medium font-mono">revisi</span>
          </div>
        </div>

      </div>

      {/* Role-isolated Tab Navigation */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => {
            setActiveSubTab('lapor');
            setSelectedReport(null);
          }}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center space-x-2 ${
            activeSubTab === 'lapor' 
              ? 'border-purple-600 text-purple-700 font-extrabold' 
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          <span>Kirim Laporan Lapangan Baru</span>
        </button>

        <button
          onClick={() => {
            setActiveSubTab('histori');
            setSelectedReport(null);
          }}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center space-x-2 ${
            activeSubTab === 'histori' 
              ? 'border-purple-600 text-purple-700 font-extrabold' 
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          <History className="w-4 h-4" />
          <span>Arsip & Catatan Validasi Saya ({myReports.length})</span>
        </button>
      </div>

      {/* Sub Tabs Display Content */}
      <div className="grid grid-cols-1">
        
        {activeSubTab === 'lapor' && (
          <div className="bg-purple-50 p-1.5 rounded-2xl border border-purple-200 shadow-2xs">
            <ReportForm
              projects={projects}
              currentUser={currentUser}
              onAddReport={(report) => {
                onAddReport(report);
                // Switch tab and preview after sending
                setActiveSubTab('histori');
              }}
              onSetTab={() => {}}
            />
          </div>
        )}

        {activeSubTab === 'histori' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* List sidebar */}
            <div className={`space-y-3.5 ${selectedReport ? 'lg:col-span-6' : 'lg:col-span-12'}`}>
              <div className="flex justify-between items-center mb-1">
                <h3 className="text-xs font-extrabold text-purple-700 uppercase tracking-widest font-mono">
                  Daftar Pengiriman Berkas Anda
                </h3>
                <span className="text-[10px] bg-purple-150 text-purple-900 px-2.5 py-0.5 rounded-full font-mono font-bold border border-purple-200">
                  {myReports.length} Terdaftar
                </span>
              </div>

              {myReports.length === 0 ? (
                <div className="bg-purple-50 p-12 text-center rounded-2xl border border-purple-200">
                  <FileText className="w-12 h-12 text-purple-355 mx-auto mb-3" />
                  <p className="text-xs font-bold text-purple-950">Belum ada laporan terkirim</p>
                  <p className="text-[11px] text-purple-700 mt-1 font-medium">
                    Silakan isi dan kirimkan laporan perdana Anda pada tab "Kirim Laporan Lapangan Baru".
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4.5 max-h-[620px] overflow-y-auto pr-1">
                  {myReports.map((item) => {
                    const statusConfig = {
                      'Menunggu Validasi': { color: 'text-purple-700 bg-purple-55 border-purple-250', icon: Clock, label: 'Menunggu Validasi' },
                      'Disetujui': { color: 'text-emerald-700 bg-emerald-50 border-emerald-200', icon: CheckCircle2, label: 'Disetujui' },
                      'Ditolak': { color: 'text-red-700 bg-red-50 border-red-200', icon: XCircle, label: 'Perlu Revisi' }
                    }[item.status];

                    const IconStatus = statusConfig.icon;

                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedReport(item)}
                        className={`bg-purple-50 p-4.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 hover:scale-[1.01] ${
                          selectedReport?.id === item.id 
                            ? 'border-purple-600 shadow-md ring-1 ring-purple-600 bg-purple-100/40' 
                            : 'border-purple-200 hover:border-purple-400 shadow-2xs hover:shadow-xs'
                        }`}
                      >
                        <img
                          src={item.foto}
                          alt={item.projectName}
                          className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl border border-purple-200 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[9px] font-mono text-purple-750 font-bold">{item.tanggal}</span>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border flex items-center space-x-1 ${statusConfig.color}`}>
                              <IconStatus className="w-2.5 h-2.5" />
                              <span>{statusConfig.label}</span>
                            </span>
                          </div>
                          <h4 className="font-extrabold text-purple-950 text-xs sm:text-sm truncate mt-1">
                            {item.projectName}
                          </h4>
                          <p className="text-[11px] text-purple-900/90 line-clamp-2 mt-1 leading-relaxed font-medium">
                            {item.deskripsi}
                          </p>
                          <div className="flex items-center justify-between text-[10px] text-purple-700 font-bold font-mono mt-2 border-t border-purple-100 pt-1.5">
                            <span>GPS: {item.koordinat}</span>
                            <span className="text-purple-900 font-extrabold bg-purple-100 px-1.5 py-0.2 rounded">Progress: {item.progressUpdate}%</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Preview detail Panel */}
            {selectedReport && (
              <div className="lg:col-span-6 bg-purple-50 p-5 rounded-3xl border border-purple-200 shadow-xs space-y-5 animate-slide-in">
                <div className="flex justify-between items-center border-b border-purple-150 pb-3">
                  <div>
                    <span className="text-[9px] font-mono text-purple-900 bg-purple-150 px-2.5 py-0.5 rounded-md font-extrabold uppercase tracking-wider border border-purple-200">
                      DETAIL PENGAJUAN {selectedReport.id}
                    </span>
                    <h3 className="font-black text-purple-950 text-base mt-2 line-clamp-1">{selectedReport.projectName}</h3>
                  </div>
                  <button 
                    onClick={() => setSelectedReport(null)}
                    className="p-1 px-3 text-xs bg-purple-150 hover:bg-purple-200 text-purple-800 hover:text-purple-950 rounded-xl font-bold font-mono transition-all border border-purple-200"
                  >
                    Tutup ×
                  </button>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-purple-200 h-52 sm:h-64">
                  <img
                    src={selectedReport.foto}
                    alt={selectedReport.projectName}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-3 left-3 bg-black/70 px-3 py-2 rounded-xl text-white text-[10px] font-mono space-y-0.5 backdrop-blur-xs">
                    <p className="flex items-center space-x-1"><MapPin className="w-3 h-3 text-red-400" /> <span>KORD: {selectedReport.koordinat}</span></p>
                  </div>
                  <div className="absolute top-3 right-3 bg-purple-600 font-extrabold text-white px-2.5 py-1 text-xs rounded-xl shadow-md">
                    Target Progres: {selectedReport.progressUpdate}%
                  </div>
                </div>
                {/* Status Callout Card */}
                <div>
                  <h4 className="text-xs font-bold text-purple-700 uppercase tracking-widest mb-1.5 font-mono">Status & Tinjauan Validasi</h4>
                  
                  {selectedReport.status === 'Menunggu Validasi' && (
                    <div className="bg-purple-100/50 border border-purple-200 p-3.5 rounded-2xl flex items-start space-x-3">
                      <Clock className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <strong className="text-purple-800 font-bold block">Dokumentasi Menunggu Tinjauan PM</strong>
                        <p className="text-purple-700/95 mt-0.5 leading-relaxed font-medium">
                          Laporan Anda telah terdaftar pada sistem. Project Manager akan segera melakukan validasi fisik kurva S berdasarkannya foto koordinat ini.
                        </p>
                      </div>
                    </div>
                  )}

                  {selectedReport.status === 'Disetujui' && (
                    <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-2xl flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <strong className="text-emerald-800 font-bold block">Valid & Disinkronkan dengan S-Curve</strong>
                        <p className="text-emerald-700 mt-0.5 leading-relaxed font-semibold">
                          Hebat! Dokumen disetujui oleh manager. Persentase kemajuan fisik proyek ini telah ditingkatkan ke level <strong className="font-bold underline">{selectedReport.progressUpdate}%</strong> secara sah.
                        </p>
                        {selectedReport.catatanManager && (
                          <div className="bg-purple-100/60 p-2.5 rounded-xl border border-purple-200 text-[11px] text-purple-950 mt-2">
                            <span className="font-bold block text-[9px] uppercase tracking-wider text-purple-800">Ulasan Manager:</span>
                            <p className="italic font-bold text-purple-900">"{selectedReport.catatanManager}"</p>
                          </div>
                        )}
                        {selectedReport.updatedAt && (
                          <span className="text-[9px] text-emerald-600 block text-right mt-1.5 font-mono">Disetujui pada: {selectedReport.updatedAt}</span>
                        )}
                      </div>
                    </div>
                  )}

                  {selectedReport.status === 'Ditolak' && (
                    <div className="bg-red-50 border border-red-200 p-3.5 rounded-2xl flex items-start space-x-3">
                      <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <strong className="text-red-800 font-bold block">Perlu Revisi & Pengiriman Ulang</strong>
                        <p className="text-red-700 mt-0.5 leading-relaxed font-semibold">
                          Manager menolak dokumen laporan ini. Silakan perbaiki dengan mengirimkan laporan/foto konstruksi jalan yang baru.
                        </p>
                        {selectedReport.catatanManager && (
                          <div className="bg-purple-100/80 p-2.5 rounded-xl border border-purple-200 text-[11px] text-purple-950 mt-2">
                            <span className="font-bold block text-[9px] uppercase tracking-wider text-purple-800">Catatan Perbaikan PM:</span>
                            <p className="italic font-bold text-purple-900">"{selectedReport.catatanManager}"</p>
                          </div>
                        )}
                        {selectedReport.updatedAt && (
                          <span className="text-[9px] text-red-650 block text-right mt-2 font-mono">Ditinjau pada: {selectedReport.updatedAt}</span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Deskripsi Laporan Selengkapnya */}
                <div className="bg-purple-100/40 p-4 rounded-2xl space-y-2.5 border border-purple-200">
                  <div>
                    <span className="text-[10px] text-purple-700 block font-mono font-bold">Uraian Pekerjaan Teknis Lapangan</span>
                    <p className="text-xs text-purple-950 font-semibold leading-relaxed mt-0.5">{selectedReport.deskripsi}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-t border-purple-150 pt-2.5 mt-2.5 text-[11px] font-medium text-purple-800">
                    <div>
                      <span>Kode Unik Dokumen:</span>
                      <strong className="block text-purple-950 font-mono mt-0.5">{selectedReport.id}</strong>
                    </div>
                    <div>
                      <span>Tanggal Kiriman:</span>
                      <strong className="block text-purple-950 font-mono mt-0.5">{selectedReport.tanggal}</strong>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

      </div>

    </div>
  );
}
