/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Project, Report, User } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { 
  ShieldCheck, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  FileCheck,
  FolderKanban,
  Check,
  XCircle,
  Download,
  MapPin,
  Search,
  Filter
} from 'lucide-react';
import ReportHistory from './ReportHistory';

interface ManagerViewProps {
  projects: Project[];
  reports: Report[];
  currentUser: User;
  onValidateReport: (reportId: string, status: 'Disetujui' | 'Ditolak', feedback: string) => void;
}

export default function ManagerView({ 
  projects, 
  reports, 
  currentUser, 
  onValidateReport 
}: ManagerViewProps) {
  // Local active tab within Manager suite
  const [managerTab, setManagerTab] = useState<'dashboard' | 'history'>('dashboard');
  
  // States for live verifikasi workflow
  const [selectedVerifyReport, setSelectedVerifyReport] = useState<Report | null>(null);
  const [managerFeedback, setManagerFeedback] = useState('');
  const [submittingVerification, setSubmittingVerification] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // 1. Core aggregates
  const totalProjects = projects.length;
  const pendingReports = useMemo(() => reports.filter(r => r.status === 'Menunggu Validasi'), [reports]);
  const approvedReportsCount = useMemo(() => reports.filter(r => r.status === 'Disetujui').length, [reports]);
  
  const avgProgress = useMemo(() => {
    return totalProjects > 0 
      ? Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / totalProjects) 
      : 0;
  }, [projects, totalProjects]);

  // prepare Chart S-Curve Data
  const chartScurveData = useMemo(() => {
    return projects.map(p => ({
      name: p.nama.length > 20 ? p.nama.substring(0, 18) + '...' : p.nama,
      'Progres Riil (%)': p.progress,
      'Target S-Curve (%)': p.targetProgress,
    }));
  }, [projects]);

  // prepare Category Chart Data
  const categoryChartData = useMemo(() => {
    const categories = ['Jalan', 'Jembatan', 'Fasilitas Umum'] as const;
    return categories.map(cat => {
      const count = projects.filter(p => p.kategori === cat).length;
      return { name: cat, value: count };
    }).filter(d => d.value > 0);
  }, [projects]);

  const PIE_COLORS: Record<string, string> = {
    'Jalan': '#7e22ce', // Purple 700
    'Jembatan': '#a855f7', // Purple 500
    'Fasilitas Umum': '#e9d5ff', // Purple 200
  };

  const handleVerifyAction = (status: 'Disetujui' | 'Ditolak') => {
    if (!selectedVerifyReport) return;
    if (!managerFeedback.trim()) {
      alert('Silakan tuliskan catatan ulasan pengawas (catatan verifikasi) untuk memberikan transparansi.');
      return;
    }

    setSubmittingVerification(true);
    setTimeout(() => {
      onValidateReport(selectedVerifyReport.id, status, managerFeedback);
      setToastMessage(`DOKUMEN VERIFIED: Laporan ${selectedVerifyReport.id} berhasil ditandai sebagai "${status}"`);
      setSelectedVerifyReport(null);
      setManagerFeedback('');
      setSubmittingVerification(false);
      
      // Clear toast
      setTimeout(() => setToastMessage(null), 4000);
    }, 600);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-purple-700 to-indigo-800 p-6 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-[-30%] right-[-10%] w-72 h-72 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="bg-white/15 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-widest uppercase font-bold text-purple-200">
              EXECUTIVE MANAGER PORTAL
            </span>
            <h1 className="text-xl sm:text-2xl font-black mt-1">
              Direktorat Validasi & Pengendalian Progres S-Curve (SIPORA)
            </h1>
            <p className="text-xs text-purple-200/90 mt-1 max-w-2xl leading-relaxed">
              Anda masuk sebagai <strong className="font-bold underline text-white">{currentUser.nama}</strong>. Otorisasi persetujuan kemajuan fisik konstruksi nasional berada langsung di bawah kendali Anda.
            </p>
          </div>
          <div className="bg-white/10 text-white p-3 rounded-2xl border border-white/15 flex items-center space-x-3 self-start sm:self-center shrink-0">
            <ShieldCheck className="h-6 w-6 text-purple-300" />
            <div className="text-xs">
              <span className="text-[9px] font-bold text-purple-300 tracking-wider block uppercase leading-none">ROLE OTORITARIAN</span>
              <p className="font-extrabold leading-tight">Project Manager (PM)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Internal Menu Toggles */}
      <div className="flex border-b border-purple-200">
        <button
          onClick={() => setManagerTab('dashboard')}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center space-x-2 ${
            managerTab === 'dashboard' 
              ? 'border-purple-600 text-purple-950 font-black' 
              : 'border-transparent text-purple-700/60 hover:text-purple-900'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>Dashboard Analisa & Penilaian Medis ({pendingReports.length} Antrean)</span>
        </button>

        <button
          onClick={() => setManagerTab('history')}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center space-x-2 ${
            managerTab === 'history' 
              ? 'border-purple-600 text-purple-950 font-black' 
              : 'border-transparent text-purple-700/60 hover:text-purple-900'
          }`}
        >
          <FileCheck className="w-4 h-4" />
          <span>Histori Keputusan Validasi PM ({reports.length})</span>
        </button>
      </div>

      {toastMessage && (
        <div className="bg-purple-50 border border-purple-200 text-purple-800 p-3.5 rounded-2xl text-xs flex items-center space-x-2 shadow-xs transition-all animate-bounce">
          <span className="bg-purple-600 text-white p-1 rounded-full"><Check className="w-3.5 h-3.5" /></span>
          <p className="font-bold">{toastMessage}</p>
        </div>
      )}

      {managerTab === 'dashboard' && (
        <div className="space-y-6">
          
          {/* Executive KPI Stats Dashboard */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="bg-purple-100/40 p-4.5 rounded-2xl border border-purple-200 shadow-2xs">
              <span className="text-purple-700 block text-[10px] uppercase font-black tracking-wider font-mono">Daftar Paket Proyek</span>
              <div className="flex items-baseline space-x-2 mt-1">
                <span className="text-2xl font-black text-purple-950">{totalProjects}</span>
                <span className="text-[10px] text-purple-800 font-bold">paket kerja</span>
              </div>
            </div>

            <div className="bg-purple-100/40 p-4.5 rounded-2xl border border-purple-200 shadow-2xs">
              <span className="text-purple-700 block text-[10px] uppercase font-black tracking-wider font-mono">Kemajuan Riil Rata-Rata</span>
              <div className="flex items-baseline space-x-2 mt-1">
                <span className="text-2xl font-black text-purple-900">{avgProgress}%</span>
                <span className="text-[10px] text-purple-800 font-medium font-bold font-semibold">realisasi</span>
              </div>
            </div>

            <div className="bg-purple-50 p-4.5 rounded-2xl border border-purple-350 border-l-4 border-l-purple-500 shadow-2xs">
              <span className="text-purple-700 block text-[10px] uppercase font-black tracking-wider font-mono">Perlu Validasi PM</span>
              <div className="flex items-baseline space-x-2 mt-1">
                <span className="text-2xl font-black text-purple-600">{pendingReports.length}</span>
                <span className="text-[10px] text-purple-700 font-bold">menunggu</span>
              </div>
            </div>

            <div className="bg-purple-100/40 p-4.5 rounded-2xl border border-purple-200 border-l-4 border-l-purple-600 shadow-2xs">
              <span className="text-purple-700 block text-[10px] uppercase font-black tracking-wider font-mono">Laporan Disahkan</span>
              <div className="flex items-baseline space-x-2 mt-1">
                <span className="text-2xl font-black text-purple-600">{approvedReportsCount}</span>
                <span className="text-[10px] text-purple-855 font-mono font-bold">dokumen</span>
              </div>
            </div>

          </div>

          {/* S-CRUVE Charts Block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Target Vs Actual S-Curve Bar Chart */}
            <div className="lg:col-span-8 bg-purple-100/40 p-5 rounded-3xl border border-purple-200 shadow-2xs">
              <h3 className="text-xs font-black text-purple-950 uppercase tracking-widest font-mono mb-4 flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-purple-700" />
                <span>Analisa Kurva S: Realisasi Target vs Progres Fisik Riil</span>
              </h3>
              
              <div className="h-64 sm:h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartScurveData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ddd" />
                    <XAxis dataKey="name" stroke="#581c87" fontSize={10} tickLine={false} />
                    <YAxis stroke="#581c87" fontSize={10} tickLine={false} />
                    <Tooltip contentStyle={{ background: '#f5f3ff', borderRadius: '12px', fontSize: '11px', border: '1px solid #ddd' }} />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Bar dataKey="Target S-Curve (%)" fill="#c084fc" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Progres Riil (%)" fill="#6b21a8" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category Pie Chart */}
            <div className="lg:col-span-4 bg-purple-100/40 p-5 rounded-3xl border border-purple-200 shadow-2xs flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-black text-purple-950 uppercase tracking-widest font-mono mb-4 flex items-center space-x-2">
                  <FolderKanban className="w-4 h-4 text-purple-700" />
                  <span>Kategori Bidang Konstruksi</span>
                </h3>
                
                <div className="h-44 relative flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryChartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={PIE_COLORS[entry.name]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Legend styling */}
              <div className="space-y-1.5 mt-2 border-t border-purple-200 pt-3">
                {categoryChartData.map((d) => (
                  <div key={d.name} className="flex justify-between items-center text-[11px] font-bold text-purple-900">
                    <div className="flex items-center space-x-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[d.name] }}></div>
                      <span>{d.name}</span>
                    </div>
                    <span>{d.value} Paket</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Active pending validation list */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            <div className={`space-y-4 ${selectedVerifyReport ? 'lg:col-span-6' : 'lg:col-span-12'}`}>
              
              <div className="flex justify-between items-center bg-purple-50/40 p-3 rounded-xl border border-purple-100">
                <span className="text-purple-800 font-extrabold text-xs uppercase tracking-wider flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-500 animate-ping"></span>
                  <span>Antrean Validasi (Pending Reports Queue)</span>
                </span>
                <span className="bg-purple-100 border border-purple-200 text-purple-800 font-mono text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {pendingReports.length} Dokumen Menunggu
                </span>
              </div>

              {pendingReports.length === 0 ? (
                <div className="bg-purple-100/40 p-12 text-center rounded-3xl border border-purple-200">
                  <CheckCircle2 className="w-12 h-12 text-purple-650 mx-auto mb-3" />
                  <p className="text-xs font-black text-purple-950">Semua Laporan Selesai Ditinjau</p>
                  <p className="text-[11px] text-purple-800 font-bold mt-1">
                    Seluruh pengajuan pelaporan fisik dari personil lapangan saat ini dalam status bersih (0 pending).
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
                  {pendingReports.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        setSelectedVerifyReport(item);
                        setManagerFeedback('');
                      }}
                      className={`bg-purple-100/55 p-4 rounded-2xl border cursor-pointer hover:border-purple-400 transition-all flex items-start gap-4 ${
                        selectedVerifyReport?.id === item.id 
                          ? 'border-purple-600 bg-purple-100/90 ring-1 ring-purple-505 shadow-md' 
                          : 'border-purple-200 shadow-2xs hover:shadow-xs'
                      }`}
                    >
                      <img
                        src={item.foto}
                        alt={item.projectName}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl border border-purple-200 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-mono text-purple-700 font-bold">{item.tanggal}</span>
                          <span className="text-[9px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200">
                            Staf: {item.pengirim.split(',')[0]}
                          </span>
                        </div>
                        <h4 className="font-extrabold text-purple-950 text-xs sm:text-base mt-1 line-clamp-1">{item.projectName}</h4>
                        <p className="text-[11px] text-purple-900 font-medium line-clamp-2 mt-1 leading-relaxed">
                          {item.deskripsi}
                        </p>
                        <div className="flex justify-between items-center font-mono text-[9px] text-purple-700 mt-2 border-t border-purple-150 pt-2">
                          <span>GPS: {item.koordinat}</span>
                          <strong className="text-purple-900 font-extrabold bg-purple-200 px-1.5 py-0.2 rounded">Kenaikan S-Curve: {item.progressUpdate}%</strong>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Live Verification Control Center Panel */}
            {selectedVerifyReport && (
              <div className="lg:col-span-6 bg-purple-100/40 p-5 rounded-3xl border border-purple-200 shadow-xs space-y-4 animate-slide-in">
                <div className="flex justify-between items-center border-b border-purple-250 pb-2.5">
                  <div>
                    <span className="text-[10px] font-mono text-purple-900 bg-purple-200 px-2 py-0.5 rounded font-black uppercase tracking-wider">
                      VERIFIKATOR {selectedVerifyReport.id}
                    </span>
                    <h3 className="font-black text-purple-950 text-base mt-1 line-clamp-1">{selectedVerifyReport.projectName}</h3>
                  </div>
                  <button 
                    onClick={() => {
                      setSelectedVerifyReport(null);
                      setManagerFeedback('');
                    }}
                    className="p-1 px-2.2 text-xs bg-purple-205 text-purple-900 hover:text-purple-950 hover:bg-purple-300 border border-purple-300 rounded-lg font-mono font-bold cursor-pointer"
                  >
                    Batal ×
                  </button>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-purple-250 h-52 sm:h-56">
                  <img
                    src={selectedVerifyReport.foto}
                    alt={selectedVerifyReport.projectName}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-3 left-3 bg-purple-950/85 border border-purple-800 px-3 py-2 rounded-xl text-white text-[9px] font-mono leading-relaxed space-y-0.5">
                    <p className="flex items-center space-x-1"><MapPin className="w-3 h-3 text-red-400" /> <span>KORD: {selectedVerifyReport.koordinat}</span></p>
                  </div>
                  <div className="absolute top-3 right-3 bg-purple-800 font-black text-white px-2.5 py-1 text-xs rounded-xl shadow-md border border-purple-900">
                    Progres Dilaporkan: {selectedVerifyReport.progressUpdate}%
                  </div>
                </div>

                {/* Staf Submitter Data */}
                <div className="bg-purple-100/70 p-3 rounded-2xl border border-purple-200 text-xs text-purple-955 leading-relaxed font-bold space-y-1">
                  <p>
                    <strong>Pengirim:</strong> {selectedVerifyReport.pengirim}
                  </p>
                  <p>
                    <strong>Uraian Teknis Pekerjaan:</strong> "{selectedVerifyReport.deskripsi}"
                  </p>
                </div>

                {/* Validation Form Fields */}
                <div className="space-y-3">
                  <label className="block text-xs font-black text-purple-900 uppercase tracking-widest font-mono">
                    Catatan Validasi & Tinjauan Medis Pengawas
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={managerFeedback}
                    onChange={(e) => setManagerFeedback(e.target.value)}
                    placeholder="Beri arahan revisi teknis atau catatan pengesahan dokumen kualifikasi..."
                    className="w-full text-xs rounded-xl border border-purple-250 p-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 bg-white text-purple-950 font-bold placeholder-purple-455 shadow-2xs leading-relaxed"
                  />

                  {/* Actions buttons */}
                  <div className="grid grid-cols-2 gap-3.5 pt-1.5">
                    <button
                      type="button"
                      disabled={submittingVerification}
                      onClick={() => handleVerifyAction('Ditolak')}
                      className="py-2.5 bg-rose-50 hover:bg-rose-100 active:scale-[0.99] border border-rose-200 hover:border-rose-300 text-rose-700 text-xs font-extrabold rounded-xl shadow-2xs transition-all flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>{submittingVerification ? 'Memproses...' : 'Tolak & Minta Revisi'}</span>
                    </button>

                    <button
                      type="button"
                      disabled={submittingVerification}
                      onClick={() => handleVerifyAction('Disetujui')}
                      className="py-2.5 bg-purple-900 hover:bg-purple-950 active:scale-[0.99] text-white text-xs font-extrabold rounded-xl shadow-md shadow-purple-950/10 transition-all flex items-center justify-center space-x-2 cursor-pointer border border-purple-950"
                    >
                      <Check className="w-4 h-4" />
                      <span>{submittingVerification ? 'Menyetujui...' : 'Sahkan & Sinkron Progres'}</span>
                    </button>
                  </div>
                </div>

              </div>
            )}

          </div>

        </div>
      )}

      {managerTab === 'history' && (
        <div className="bg-purple-100/40 p-4 rounded-3xl border border-purple-200">
          <ReportHistory
            reports={reports}
            projects={projects}
            currentUser={currentUser}
            onValidateReport={onValidateReport}
          />
        </div>
      )}

    </div>
  );
}
