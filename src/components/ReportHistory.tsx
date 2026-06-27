/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Project, Report, User } from '../types';
import { 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  UserSquare2, 
  ChevronRight, 
  X, 
  Download, 
  Info,
  Check,
  AlertTriangle,
  Grid,
  List,
  Compass,
  FileCheck
} from 'lucide-react';

interface ReportHistoryProps {
  reports: Report[];
  projects: Project[];
  currentUser: User;
  onValidateReport: (reportId: string, status: 'Disetujui' | 'Ditolak', feedback: string) => void;
}

export default function ReportHistory({ 
  reports, 
  projects, 
  currentUser, 
  onValidateReport 
}: ReportHistoryProps) {
  
  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState('all');
  const [selectedKategori, setSelectedKategori] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [activeReport, setActiveReport] = useState<Report | null>(null);
  
  // Validation actions states
  const [feedbackText, setFeedbackText] = useState('');
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccessMessage, setDownloadSuccessMessage] = useState('');

  // View style
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // 1. Filtering Logic
  const filteredReports = reports.filter((rep) => {
    // Search match
    const matchesSearch = 
      rep.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rep.deskripsi.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rep.pengirim.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rep.lokasiDetail.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Project Match
    const matchesProj = selectedProjectId === 'all' || rep.projectId === selectedProjectId;
    
    // Status Match
    const matchesStatus = selectedStatus === 'all' || rep.status === selectedStatus;

    // Category Match
    let matchesCategory = true;
    if (selectedKategori !== 'all') {
      const parentProj = projects.find(p => p.id === rep.projectId);
      matchesCategory = parentProj ? parentProj.kategori === selectedKategori : false;
    }

    return matchesSearch && matchesProj && matchesStatus && matchesCategory;
  });

  // Handle Approval Action
  const handleApprove = (id: string) => {
    onValidateReport(id, 'Disetujui', 'Dokumentasi terverifikasi lengkap dan progres sinkron.');
    // If active report is open, update its state
    if (activeReport && activeReport.id === id) {
      setActiveReport({
        ...activeReport,
        status: 'Disetujui',
        catatanManager: 'Dokumentasi terverifikasi lengkap dan progres sinkron.'
      });
    }
  };

  // Handle Reject workflow expansion
  const triggerRejectInput = (id: string) => {
    setRejectingId(id);
    setFeedbackText('');
  };

  const handleRejectSubmit = (id: string) => {
    if (!feedbackText.trim()) {
      alert('Tulis alasan penolakan/revisi terlebih dahulu agar tim lapangan dapat memperbaikinya.');
      return;
    }
    onValidateReport(id, 'Ditolak', feedbackText);
    setRejectingId(null);
    setFeedbackText('');
    
    if (activeReport && activeReport.id === id) {
      setActiveReport({
        ...activeReport,
        status: 'Ditolak',
        catatanManager: feedbackText
      });
    }
  };

  // Simulated PDF Downloader
  const handleDownloadPDF = (rep: Report) => {
    setDownloading(true);
    setDownloadSuccessMessage('');
    setTimeout(() => {
      setDownloading(false);
      setDownloadSuccessMessage(`Dokumen fisik "${rep.projectName} - STA ${rep.lokasiDetail}" berhasil digenerate sebagai PDF.`);
      setTimeout(() => setDownloadSuccessMessage(''), 4000);
    }, 1200);
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Disetujui':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'Ditolak':
        return 'bg-rose-50 text-rose-800 border-rose-200';
      default:
        return 'bg-amber-50 text-amber-800 border-amber-200 animate-pulse';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Disetujui':
        return <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />;
      case 'Ditolak':
        return <XCircle className="h-4.5 w-4.5 text-rose-600" />;
      default:
        return <Clock className="h-4.5 w-4.5 text-amber-600" />;
    }
  };

  return (
    <div className="space-y-6">

      {/* Header and overview */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
        <div>
          <h2 className="text-xl font-black text-purple-950 flex items-center space-x-2">
            <FileCheck className="h-5 w-5 text-purple-700 font-bold" />
            <span>{currentUser.role === 'manager' ? 'Arsip Keputusan & Histori Tinjauan PM' : 'Katalog Histori & Validasi Dokumen Proyek'}</span>
          </h2>
          <p className="text-xs text-purple-800 font-bold mt-1">
            {currentUser.role === 'manager' 
              ? 'Daftar rincian disposisi laporan dari tim lapangan yang telah Anda terima. Anda dapat mengunduh dokumen bukti fisik ini sebagai PDF sebagai bagian dari tanggung jawab sertifikasi progres.'
              : 'Arsip seluruh laporan lapangan yang terkirim. Klik salah satu kartu untuk mengunduh laporan PDF atau menganalisa koordinat GPS.'
            }
          </p>
        </div>

        {/* View Mode toggler */}
        <div className="flex bg-purple-100/60 border border-purple-200 rounded-xl p-1 self-start shadow-3xs">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${viewMode === 'grid' ? 'bg-purple-900 text-white shadow-2xs font-bold' : 'text-purple-700 hover:text-purple-950'}`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${viewMode === 'list' ? 'bg-purple-900 text-white shadow-2xs font-bold' : 'text-purple-700 hover:text-purple-950'}`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Dynamic Feedback Toast Alert */}
      {downloadSuccessMessage && (
        <div className="bg-purple-50 border border-purple-200 text-purple-855 p-3.5 rounded-xl text-xs flex items-center space-x-2 shadow-xs animate-in slide-in-from-top-4 duration-150">
          <span className="bg-purple-900 text-white p-1 rounded-full"><Check className="w-3.5 h-3.5" /></span>
          <p className="font-semibold">{downloadSuccessMessage}</p>
        </div>
      )}

      {/* Filter Toolbar Panel */}
      <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200 shadow-2xs space-y-3">
        <p className="text-[10px] font-black text-purple-800 uppercase tracking-widest">Instrumen Penyaringan Data</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-2.5 h-4.5 w-4.5 text-purple-600" />
            <input
              type="text"
              placeholder="Cari deskripsi, lokasi, staf..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs rounded-xl border border-purple-250 pl-10 pr-3.5 py-2.5 bg-purple-100/40 text-purple-950 font-bold placeholder-purple-800/60 focus:border-purple-600 focus:ring-1 focus:ring-purple-600"
            />
          </div>

          {/* Project Box Filter */}
          <select
            value={selectedProjectId}
            onChange={(e) => setSelectedProjectId(e.target.value)}
            className="text-xs rounded-xl border border-purple-250 px-3 py-2.5 bg-purple-100/40 text-purple-950 font-bold"
          >
            <option value="all">Semua Paket Pekerjaan</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.nama}</option>
            ))}
          </select>

          {/* Category Filter */}
          <select
            value={selectedKategori}
            onChange={(e) => setSelectedKategori(e.target.value)}
            className="text-xs rounded-xl border border-purple-250 px-3 py-2.5 bg-purple-100/40 text-purple-950 font-bold"
          >
            <option value="all">Semua Bidang Kategori</option>
            <option value="Jalan">Bidang Keasfalan (Jalan)</option>
            <option value="Jembatan">Struktur Beton (Jembatan)</option>
            <option value="Fasilitas Umum">Pedestrian & RTH (Fasum)</option>
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="text-xs rounded-xl border border-purple-250 px-3 py-2.5 bg-purple-100/40 text-purple-950 font-black"
          >
            <option value="all">Semua Status Validasi</option>
            <option value="Menunggu Validasi">Menunggu Validasi</option>
            <option value="Disetujui">Laporan Disetujui</option>
            <option value="Ditolak">Mengulang / Ditolak</option>
          </select>

        </div>
      </div>

      {/* Grid or List View of Reports */}
      {filteredReports.length > 0 ? (
        <div className={viewMode === 'grid' 
          ? "grid grid-cols-1 md:grid-cols-2 gap-6" 
          : "space-y-4"
        }>
          {filteredReports.map((rep) => {
            const hasVerificationPrivilege = (currentUser.role === 'manager' || currentUser.role === 'admin') && rep.status === 'Menunggu Validasi';
            
            return (
              <div 
                key={rep.id} 
                className={`bg-purple-50 rounded-2xl border border-purple-200 shadow-2xs hover:shadow-xs hover:border-purple-400 transition-colors flex flex-col justify-between overflow-hidden ${
                  viewMode === 'list' ? 'sm:flex-row sm:h-fit' : ''
                }`}
              >
                {/* Photo Header Section */}
                <div className={`relative bg-purple-100 flex-shrink-0 ${
                  viewMode === 'list' ? 'w-full sm:w-60 w-full' : 'aspect-video w-full'
                }`}>
                  <img
                    src={rep.foto}
                    alt={rep.projectName}
                    className="w-full h-full object-cover cursor-pointer hover:scale-101 transition-transform"
                    referrerPolicy="no-referrer"
                    onClick={() => setActiveReport(rep)}
                  />
                  
                  {/* Category overlay */}
                  <div className="absolute top-3 left-3 flex flex-col space-y-1.5 items-start">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold shadow-sm bg-purple-950/75 text-white backdrop-blur-md border border-purple-500/30">
                      {projects.find(p => p.id === rep.projectId)?.kategori || 'Infrastruktur'}
                    </span>
                  </div>

                  {/* Status overlay */}
                  <div className="absolute bottom-3 left-3">
                    <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold border shadow-xs text-white bg-purple-950/85 backdrop-blur-md border-purple-700/50`}>
                      <span className={`w-2 h-2 rounded-full ${
                        rep.status === 'Disetujui' ? 'bg-emerald-400' :
                        rep.status === 'Ditolak' ? 'bg-rose-400 animate-pulse' :
                        'bg-amber-400 animate-pulse'
                      }`}></span>
                      <span>{rep.status}</span>
                    </span>
                  </div>

                  {/* Interactive Expand Overlay button */}
                  <button
                    onClick={() => setActiveReport(rep)}
                    className="absolute bottom-3 right-3 bg-purple-900 border border-purple-950 hover:bg-purple-950 text-white p-2 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center space-x-1 cursor-pointer"
                  >
                    <span>Analisa Detail</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Body Content Section */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <h4 className="font-extrabold text-purple-950 text-xs sm:text-sm line-clamp-1 hover:text-purple-700 cursor-pointer" onClick={() => setActiveReport(rep)}>
                        {rep.projectName}
                      </h4>
                      <p className="font-mono text-[9px] text-purple-700 font-bold shrink-0 mt-0.5">{rep.tanggal}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-purple-800 font-bold mb-2">
                      <span className="flex items-center space-x-1 font-mono">
                        <MapPin className="w-3.5 h-3.5 text-purple-600 font-bold" />
                        <span>STA {rep.lokasiDetail}</span>
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-300"></span>
                      <span className="flex items-center space-x-1 font-mono">
                        <Compass className="w-3.5 h-3.5 text-purple-600 font-bold" />
                        <span>GPS: {rep.koordinat}</span>
                      </span>
                    </div>

                    <p className="text-purple-900 font-medium text-xs leading-relaxed line-clamp-3 mb-2">
                      {rep.deskripsi}
                    </p>

                    <div className="bg-purple-100/40 p-2.5 rounded-xl text-[11px] grid grid-cols-2 gap-2 border border-purple-150">
                      <div>
                        <span className="text-purple-700 text-[10px] block font-bold">Staf Teknisi Lapangan</span>
                        <p className="font-black text-purple-950">{rep.pengirim}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-purple-700 text-[10px] block font-bold">Target Progres Laporan</span>
                        <p className="font-black text-purple-900">{rep.progressUpdate}% Pencapaian</p>
                      </div>
                    </div>

                    {/* Manager comment speech bubble if present */}
                    {rep.catatanManager && (
                      <div className="mt-3.5 bg-purple-150/40 border-l-4 border-purple-700 p-2.5 rounded-r-xl rounded-bl-xl text-[11px] text-purple-905 border border-y-purple-200 border-r-purple-200">
                        <p className="font-bold text-[9px] text-purple-800 mb-0.5 uppercase tracking-wider">Catatan Pengawas / PM:</p>
                        <p className="italic leading-normal font-semibold font-bold">"{rep.catatanManager}"</p>
                      </div>
                    )}
                  </div>

                  {/* Manager Action Inputs Panel */}
                  {hasVerificationPrivilege && (
                    <div className="pt-3 border-t border-purple-200 flex flex-col space-y-2.5">
                      <p className="text-[10px] font-bold text-amber-700 uppercase tracking-widest flex items-center space-x-1 animate-pulse">
                        <Info className="w-3.5 h-3.5" />
                        <span>Persetujuan Butuh Verifikasi Anda selaku PM</span>
                      </p>

                      {rejectingId === rep.id ? (
                        <div className="space-y-2 p-2 bg-rose-50/50 rounded-xl border border-rose-100 animate-in slide-in-from-bottom-2 duration-150">
                          <label className="block text-[10px] font-bold text-rose-700 mb-1">Catatan Evaluasi / K3 Mandatori</label>
                          <textarea
                            value={feedbackText}
                            onChange={(e) => setFeedbackText(e.target.value)}
                            placeholder="Tulis alasan teknis penolakan / syarat pengulangan uji berkas lapangan..."
                            className="w-full text-xs p-2 rounded-lg border border-rose-200 bg-white"
                            rows={2}
                          />
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => setRejectingId(null)}
                              className="px-2 w-16 py-1 bg-white border border-gray-250 rounded-lg text-[10px] font-bold text-gray-600 cursor-pointer"
                            >
                              Batal
                            </button>
                            <button
                              onClick={() => handleRejectSubmit(rep.id)}
                              className="px-2 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[10px] font-bold cursor-pointer"
                            >
                              Kirim Penolakan
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => triggerRejectInput(rep.id)}
                            className="py-2 border border-rose-200 text-rose-700 hover:bg-rose-50/70 font-bold rounded-xl text-[11px] transition-all flex items-center justify-center space-x-1 cursor-pointer"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Tolak & Revisi</span>
                          </button>
                          <button
                            onClick={() => handleApprove(rep.id)}
                            className="py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-[11px] hover:shadow-sm transition-all flex items-center justify-center space-x-1 cursor-pointer border border-emerald-700"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Setujui Progres</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-purple-50 p-12 rounded-2xl border border-purple-200 text-center shadow-2xs max-w-md mx-auto">
          <Info className="w-12 h-12 text-purple-400 mx-auto mb-3 font-bold" />
          <h4 className="font-extrabold text-purple-950 text-sm">Tidak Ada Dokumen Cocok</h4>
          <p className="text-xs text-purple-800 font-bold mt-2 leading-relaxed">
            Tidak ditemukan laporan lapangan yang sesuai dengan kata kunci pencarian atau filter penyaringan aktif Anda. Silakan setel ulang instrumen filter.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedProjectId('all');
              setSelectedKategori('all');
              setSelectedStatus('all');
            }}
            className="mt-4 px-3.5 py-1.5 bg-purple-200 text-purple-950 hover:bg-purple-300 border border-purple-300 rounded-lg text-xs font-black transition-all cursor-pointer"
          >
            Reset Semua Filter
          </button>
        </div>
      )}

      {/* Lightbox Modal Detail View */}
      {activeReport && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-purple-50 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-purple-250 animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-purple-200 flex justify-between items-center bg-purple-100">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-purple-800 uppercase font-black">
                  Kertas Kendali Lapangan Digital
                </span>
                <h3 className="font-black text-purple-950 text-sm sm:text-base pr-4 line-clamp-1">
                  {activeReport.projectName}
                </h3>
              </div>
              <button
                onClick={() => setActiveReport(null)}
                className="bg-purple-200 hover:bg-purple-300 text-purple-950 p-2 rounded-full transition-all cursor-pointer border border-purple-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 space-y-5">
              
              {/* Image & Status layout */}
              <div className="flex flex-col sm:flex-row gap-4 items-start pb-4 border-b border-purple-200">
                <img
                  src={activeReport.foto}
                  alt={activeReport.projectName}
                  className="w-full sm:w-56 aspect-[4/3] rounded-2xl object-cover bg-purple-100 shadow-2xs border border-purple-300"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 space-y-2.5 w-full">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-purple-800 font-bold">Status Validasi Dokumen:</span>
                    <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getStatusStyle(activeReport.status)}`}>
                      {getStatusIcon(activeReport.status)}
                      <span className="ml-1">{activeReport.status}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-purple-100/50 p-2.5 rounded-xl border border-purple-200/50">
                      <span className="text-purple-700 block text-[10px] font-bold">Staf Pengirim</span>
                      <strong className="text-purple-950 block text-[11px] font-extrabold">{activeReport.pengirim}</strong>
                    </div>
                    <div className="bg-purple-100/50 p-2.5 rounded-xl border border-purple-200/50">
                      <span className="text-purple-700 block text-[10px] font-bold">Meningkatkan Progres Ke</span>
                      <strong className="text-purple-900 block text-xs font-black">{activeReport.progressUpdate}%</strong>
                    </div>
                  </div>

                  {/* Geolocation metadata */}
                  <div className="bg-purple-200/30 p-3 rounded-xl border border-purple-250 text-purple-950 text-xs font-semibold space-y-1">
                    <p className="flex items-center space-x-1 font-black text-[11px] text-purple-900 border-b border-purple-200 pb-1">
                      <Compass className="w-3.5 h-3.5 text-purple-700 font-bold" />
                      <span>Sistem Geospatial Audit</span>
                    </p>
                    <p className="font-mono text-[10px] text-purple-855">
                      Latitude, Longitude: <strong>{activeReport.koordinat}</strong>
                    </p>
                    <p className="font-mono text-[10px] text-purple-855">
                      Stasiun Pekerjaan: <strong>STA {activeReport.lokasiDetail}</strong>
                    </p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <p className="text-xs font-black text-purple-900">Laporan Kronologi Fisik Lapangan</p>
                <div className="bg-purple-100/30 border border-purple-200 p-3.5 rounded-xl text-xs text-purple-950 leading-relaxed font-bold">
                  {activeReport.deskripsi}
                </div>
              </div>

              {/* Feedback Manager info if logged */}
              {activeReport.catatanManager && (
                <div className="bg-purple-100 p-3.5 rounded-xl border border-purple-250 text-xs">
                  <p className="font-black text-purple-900 flex items-center space-x-1.5 mb-1.5">
                    <CheckCircle2 className="w-4 h-4 text-purple-700 font-bold" />
                    <span>Catatan Validasi & Verifikasi Project Manager</span>
                  </p>
                  <p className="leading-relaxed text-purple-950 font-extrabold italic">
                    "{activeReport.catatanManager}"
                  </p>
                  {activeReport.updatedAt && (
                    <p className="text-[10px] text-purple-650 mt-1.5 font-mono text-right font-bold">Direview pada: {activeReport.updatedAt}</p>
                  )}
                </div>
              )}

              {/* Dynamic Map Mockup Illustration for aesthetic reasons */}
              <div className="rounded-2xl border border-purple-200 bg-purple-100/50 p-3 flex flex-col items-center justify-center text-center">
                <p className="text-[10px] font-black text-purple-900 uppercase tracking-widest mb-1.5">Satelit Map Ground Positioning</p>
                <div className="w-full h-24 bg-purple-100 border border-purple-300 rounded-xl relative overflow-hidden flex items-center justify-center">
                  {/* Mock map layout using styled divs and spans */}
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#581c87_1px,transparent_1px)] [background-size:16px_16px]"></div>
                  {/* Mock roads and coordinates line grid */}
                  <div className="absolute w-full h-[2px] bg-purple-300/40 top-[40%] text-[8px] flex items-center pl-4 text-purple-900 font-bold font-mono">
                    Jalan Lingkar Trans
                  </div>
                  <div className="absolute h-full w-[2px] bg-purple-300/30 left-[60%] text-[8px]"></div>
                  
                  {/* Pin centered */}
                  <div className="relative z-10 bg-purple-800 text-white p-1 rounded-full shadow-md animate-bounce border border-purple-950">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="absolute bottom-1 right-2 font-mono text-[9px] text-purple-700 font-bold">
                    Sistem Koordinat Satelit UTM Zone 49S
                  </span>
                </div>
              </div>

            </div>

            {/* Modal Footer Controls */}
            <div className="p-4 bg-purple-100 border-t border-purple-200 flex flex-wrap gap-2 justify-between items-center rounded-b-3xl">
              <span className="text-[10px] font-mono text-purple-800 font-bold">Laporan ID: {activeReport.id}</span>
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={() => handleDownloadPDF(activeReport)}
                  disabled={downloading}
                  className="px-4 py-2 bg-purple-900 hover:bg-purple-950 disabled:bg-purple-900/60 text-white rounded-xl text-xs font-bold transition-all shadow-2xs flex items-center space-x-1.5 cursor-pointer border border-purple-950"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{downloading ? 'Mengunduh...' : 'Unduh Dokumen PDF'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveReport(null)}
                  className="px-4 py-2 bg-purple-200 hover:bg-purple-300 text-purple-950 font-bold rounded-xl text-xs transition-all cursor-pointer border border-purple-300"
                >
                  Tutup
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
