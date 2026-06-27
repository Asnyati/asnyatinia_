/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Project, Report } from '../types';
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
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Calendar, 
  MapPin, 
  Building,
  HardHat,
  ChevronRight,
  ShieldCheck,
  Zap,
  DollarSign
} from 'lucide-react';

interface DashboardOverviewProps {
  projects: Project[];
  reports: Report[];
  onSetTab: (tab: string) => void;
  currentUserRole: string;
}

export default function DashboardOverview({ 
  projects, 
  reports, 
  onSetTab,
  currentUserRole
}: DashboardOverviewProps) {
  
  // 1. Calculations
  const totalProjects = projects.length;
  const totalReports = reports.length;
  const pendingReports = reports.filter(r => r.status === 'Menunggu Validasi').length;
  const approvedReports = reports.filter(r => r.status === 'Disetujui').length;
  
  // Average progress calculations
  const avgProgress = totalProjects > 0 
    ? Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / totalProjects) 
    : 0;

  // 2. Prepare chart data: Target vs Actual Progress
  const barChartData = projects.map(p => ({
    name: p.nama.replace('Pembangunan ', '').replace('Pelebaran & Preservasi ', '').replace('Revitalisasi ', '').substring(0, 20) + '...',
    'Progres Aktual (%)': p.progress,
    'Target Rencana (%)': p.targetProgress,
  }));

  // 3. Category distribution for Pie Chart
  const categories = ['Jalan', 'Jembatan', 'Fasilitas Umum'] as const;
  const pieChartData = categories.map(cat => {
    const count = projects.filter(p => p.kategori === cat).length;
    return { name: cat, value: count };
  }).filter(d => d.value > 0);

  const PIE_COLORS = {
    'Jalan': '#581c87', // Ungu Tua/Kegelapan (Purple-900)
    'Jembatan': '#8b5cf6', // Ungu Terang/Muda (Violet-600)
    'Fasilitas Umum': '#d8b4fe', // Ungu Sangat Terang (Purple-300)
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Disetujui':
        return (
          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="h-3 w-3" />
            <span>Disetujui</span>
          </span>
        );
      case 'Ditolak':
        return (
          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            <AlertCircle className="h-3 w-3" />
            <span>Ditolak</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 animate-pulse">
            <Clock className="h-3 w-3" />
            <span>Menunggu Validasi</span>
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-violet-950 to-indigo-950 text-white rounded-2xl p-6 shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-6 translate-x-12">
          <HardHat className="w-96 h-96" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center space-x-2 text-purple-200 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold w-fit mb-3">
            <ShieldCheck className="h-4 w-4" />
            <span>Sistem Pemantauan Terpadu Dirjen Bina Marga</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Modul Dokumentasi & Bukti Proyek Digital
          </h1>
          <p className="text-sm text-purple-100/90 mt-2 leading-relaxed">
            Selamat datang di Sipora DigiDoc. Kelola, unggah bukti fisik jalan dan jembatan secara real-time dari garda terdepan proyek di Indonesia.
          </p>
          <div className="flex flex-wrap gap-2.5 mt-5">
            {/* Show + Kirim Bukti Baru only for admin and tim_lapangan */}
            {(currentUserRole === 'admin' || currentUserRole === 'tim_lapangan') && (
              <button
                onClick={() => onSetTab('lapor')}
                className="px-4 py-2 bg-white text-purple-950 rounded-xl text-xs font-bold hover:bg-purple-50 shadow-sm transition-all cursor-pointer"
              >
                + Kirim Bukti Baru
              </button>
            )}
            
            {/* Show Review button for all, with custom labels based on role */}
            <button
              onClick={() => onSetTab('histori')}
              className="px-4 py-2 bg-white/15 text-white border border-white/20 rounded-xl text-xs font-bold hover:bg-white/20 transition-all cursor-pointer"
            >
              {currentUserRole === 'tim_lapangan' 
                ? 'Histori Pengiriman Anda' 
                : currentUserRole === 'manager' 
                ? `Validasi Dokumen Rekaman (${pendingReports} Baru)` 
                : `Review & Berikan Validasi (${pendingReports} Menunggu)`
              }
            </button>

            {/* Show Kelola Proyek button for admin and manager */}
            {(currentUserRole === 'admin' || currentUserRole === 'manager') && (
              <button
                onClick={() => onSetTab('proyek')}
                className="px-4 py-2 bg-purple-100/10 text-purple-200 border border-purple-100/10 rounded-xl text-xs font-bold hover:bg-purple-100/20 transition-all cursor-pointer"
              >
                Kelola Target S-Curve
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200 shadow-2xs hover:shadow-xs transition-all relative overflow-hidden">
          <div className="bg-purple-100 text-purple-750 p-2.5 rounded-xl w-fit border border-purple-200">
            <Building className="h-5 w-5 text-purple-700 font-bold" />
          </div>
          <p className="text-[11px] font-bold text-purple-800 uppercase tracking-wider mt-3">Proyek Aktif</p>
          <div className="flex items-baseline space-x-1 mt-1">
            <span className="text-2xl font-black text-purple-950">{totalProjects}</span>
            <span className="text-xs text-purple-600 font-bold">Lokasi</span>
          </div>
          <p className="text-[10px] text-purple-800 mt-1 font-bold bg-purple-100/50 px-2 py-0.5 rounded-md w-fit border border-purple-200">
            Infrastruktur Nasional
          </p>
        </div>

        <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200 shadow-2xs hover:shadow-xs transition-all relative overflow-hidden">
          <div className="bg-purple-100 text-purple-750 p-2.5 rounded-xl w-fit border border-purple-200">
            <TrendingUp className="h-5 w-5 text-purple-700 font-bold" />
          </div>
          <p className="text-[11px] font-bold text-purple-800 uppercase tracking-wider mt-3">Rata-rata Progres</p>
          <div className="flex items-baseline space-x-1 mt-1">
            <span className="text-2xl font-black text-purple-700">{avgProgress}%</span>
            <span className="text-xs text-purple-600 font-semibold">Keseluruhan</span>
          </div>
          <div className="w-full bg-purple-200 rounded-full h-1.5 mt-2">
            <div className="bg-purple-700 h-1.5 rounded-full" style={{ width: `${avgProgress}%` }}></div>
          </div>
        </div>

        <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200 shadow-2xs hover:shadow-xs transition-all">
          <div className="bg-purple-100 text-purple-750 p-2.5 rounded-xl w-fit border border-purple-200">
            <CheckCircle2 className="h-5 w-5 text-purple-700 font-bold" />
          </div>
          <p className="text-[11px] font-bold text-purple-800 uppercase tracking-wider mt-3">Bukti Disetujui</p>
          <div className="flex items-baseline space-x-1 mt-1">
            <span className="text-2xl font-black text-purple-950">{approvedReports}</span>
            <span className="text-xs text-purple-600 font-bold">Laporan</span>
          </div>
          <p className="text-[10px] text-purple-800 mt-1 font-bold bg-purple-100/50 px-2 py-0.5 rounded-md w-fit border border-purple-200 font-bold">
            Telah Tervalidasi PM
          </p>
        </div>

        <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200 shadow-2xs hover:shadow-xs transition-all relative">
          <div className={`${pendingReports > 0 ? 'bg-amber-100 border-amber-250 text-amber-700' : 'bg-purple-100 border-purple-200 text-purple-650'} p-2.5 rounded-xl w-fit border`}>
            <Clock className="h-5 w-5" />
          </div>
          <p className="text-[11px] font-bold text-purple-800 uppercase tracking-wider mt-3">Menunggu Validasi</p>
          <div className="flex items-baseline space-x-1 mt-1">
            <span className={`text-2xl font-black ${pendingReports > 0 ? 'text-amber-700' : 'text-purple-950'}`}>{pendingReports}</span>
            <span className="text-xs text-purple-600 font-bold">Laporan</span>
          </div>
          {pendingReports > 0 ? (
            <p className="text-[10px] text-amber-700 mt-1 font-bold bg-amber-50 px-2 py-0.5 rounded-md w-fit animate-pulse border border-amber-150">
              Butuh Validasi PM
            </p>
          ) : (
            <p className="text-[10px] text-purple-700 mt-1 font-bold bg-purple-100/50 px-2 py-0.5 rounded-md w-fit border border-purple-200">
              Semua data up-to-date
            </p>
          )}
        </div>

      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Bar Chart Project Comparison */}
        <div className="lg:col-span-2 bg-purple-50 p-5 rounded-2xl border border-purple-200 shadow-2xs">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-sm font-black text-purple-950">Perbandingan Pencapaian Progres Proyek</h3>
              <p className="text-[11px] text-purple-750 font-bold">Persentase Target Rencana vs Progres Aktual Lapangan</p>
            </div>
            <span className="text-xs bg-purple-200 px-3 py-1 rounded-md text-purple-900 font-extrabold border border-purple-300 font-mono">Real-time</span>
          </div>
          <div className="h-72 w-full text-xs">
            {totalProjects > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={barChartData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" accentColor="#581c87" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend iconSize={10} verticalAlign="top" height={36} />
                  <Bar dataKey="Progres Aktual (%)" fill="#7e22ce" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Target Rencana (%)" fill="#d8b4fe" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-purple-355 font-bold">
                Belum ada data proyek terdaftar.
              </div>
            )}
          </div>
        </div>

        {/* Pie Chart of category */}
        <div className="bg-purple-50 p-5 rounded-2xl border border-purple-200 shadow-2xs">
          <h3 className="text-sm font-black text-purple-950 mb-1">Kategori Infrastruktur</h3>
          <p className="text-[11px] text-purple-750 font-bold mb-4">Distribusi pengelompokan pekerjaan sipil aktif</p>
          <div className="h-56 w-full text-xs relative flex flex-col justify-center">
            {pieChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={PIE_COLORS[entry.name as keyof typeof PIE_COLORS] || '#737373'} 
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-purple-355 font-bold">
                Data kategori tidak tersedia
              </div>
            )}
            
            {/* Center annotation */}
            <div className="absolute top-[35%] left-[50%] transform translate-x-[-50%] translate-y-[50%] text-center">
              <span className="text-2xl font-black text-purple-950">{totalProjects}</span>
              <span className="block text-[10px] text-purple-750 font-bold uppercase">Total Proyek</span>
            </div>
          </div>

          {/* Custom Legends */}
          <div className="space-y-1.5 mt-2">
            {categories.map((cat) => {
              const count = projects.filter(p => p.kategori === cat).length;
              const color = PIE_COLORS[cat];
              return (
                <div key={cat} className="flex justify-between items-center text-xs border-b border-purple-100/50 pb-1">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }}></span>
                    <span className="text-purple-900 font-bold">{cat}</span>
                  </div>
                  <span className="font-extrabold text-purple-950 bg-purple-200 px-2 py-0.5 rounded-md border border-purple-300">{count} Proyek</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Monitoring List of Active Projects */}
      <div className="bg-purple-50 p-5 rounded-2xl border border-purple-200 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-purple-200 pb-4 mb-4">
          <div>
            <h3 className="text-sm font-black text-purple-950">Daftar Pantau Progres Pekerjaan Fisik</h3>
            <p className="text-xs text-purple-800 font-bold">Pembalasan progres otomatis ketika laporan lapangan disetujui oleh Project Manager</p>
          </div>
          {currentUserRole === 'admin' && (
            <button
              onClick={() => onSetTab('proyek')}
              className="mt-2 sm:mt-0 text-xs text-purple-900 hover:text-purple-950 font-black flex items-center space-x-1"
            >
              <span>Ubah Parameter Target</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-purple-950">
            <thead>
              <tr className="border-b border-purple-200 text-purple-800 uppercase font-mono tracking-wider text-[10px] text-purple-750">
                <th className="py-2 px-3">Nama Paket Proyek</th>
                <th className="py-2 px-3 hidden sm:table-cell">Kategori / Wilayah</th>
                <th className="py-2 px-3 text-center">Target Rencana</th>
                <th className="py-2 px-3">Realisasi Lapangan</th>
                <th className="py-2 px-3 hidden md:table-cell text-right">Mulai / Estimasi</th>
                <th className="py-2 px-3 text-right">Plafon Anggaran</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-150 text-purple-950">
              {projects.map((proj) => {
                const isOffTrack = proj.progress < proj.targetProgress;
                return (
                  <tr key={proj.id} className="hover:bg-purple-100/40 transition-colors">
                    <td className="py-3.5 px-3 max-w-[280px]">
                      <div>
                        <p className="font-extrabold text-purple-950 text-xs sm:text-xs leading-tight">{proj.nama}</p>
                        <p className="text-[11px] text-purple-800 font-bold mt-1 flex items-center space-x-1.5">
                          <MapPin className="h-3 w-3 text-purple-600 flex-shrink-0" />
                          <span className="truncate">{proj.lokasi}</span>
                        </p>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 hidden sm:table-cell">
                      <div>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          proj.kategori === 'Jembatan' ? 'bg-indigo-100 text-indigo-800 border-indigo-200' :
                          proj.kategori === 'Jalan' ? 'bg-purple-100 text-purple-800 border-purple-200' :
                          'bg-fuchsia-100 text-fuchsia-800 border border-fuchsia-200'
                        } border`}>
                          {proj.kategori}
                        </span>
                        <p className="text-[10px] font-mono text-purple-700 mt-1 font-bold">{proj.koordinat}</p>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-center sm:text-sm font-black text-purple-900 bg-purple-100/25">
                      {proj.targetProgress}%
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="min-w-[120px]">
                        <div className="flex justify-between items-center text-[10px] mb-1">
                          <span className={`font-black ${isOffTrack ? 'text-amber-700' : 'text-emerald-800'}`}>
                            {proj.progress}% {isOffTrack ? '(Keterlambatan)' : '(Sesuai Target)'}
                          </span>
                        </div>
                        <div className="w-full bg-purple-200 rounded-full h-1.5">
                          <div 
                            className={`h-1.5 rounded-full transition-all duration-300 ${isOffTrack ? 'bg-amber-500' : 'bg-purple-700'}`}
                            style={{ width: `${proj.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 hidden md:table-cell text-right text-purple-750 font-bold text-[11px]">
                      <div>
                        <p className="font-extrabold text-purple-950">{proj.tanggalMulai}</p>
                        <p className="text-[10px] text-purple-700 mt-0.5">s/d {proj.estimasiSelesai}</p>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono font-black text-purple-950 text-[11px]">
                      <div className="flex items-center justify-end text-purple-900 font-extrabold">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-600 mr-0.5" />
                        <span>{proj.budgetMock}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Field Updates Timeline */}
      <div className="bg-purple-50 p-5 rounded-2xl border border-purple-200 shadow-2xs">
        <div className="flex justify-between items-center border-b border-purple-150 pb-3 mb-4">
          <div>
            <h3 className="text-sm font-black text-purple-950">Aktivitas & Log Laporan Lapangan Terbaru</h3>
            <p className="text-xs text-purple-800 font-bold">Histori terpusat progress fisik yang dikirim oleh tim teknisi</p>
          </div>
          <button
            onClick={() => onSetTab('histori')}
            className="text-xs text-purple-800 hover:text-purple-950 font-black"
          >
            Lihat Semua Laporan ({reports.length})
          </button>
        </div>

        <div className="space-y-4">
          {reports.slice(0, 3).map((rep) => (
            <div key={rep.id} className="flex space-x-3.5 text-xs p-3 rounded-xl hover:bg-purple-100/30 transition-colors border border-transparent hover:border-purple-200">
              <img
                src={rep.foto}
                alt={rep.projectName}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover bg-purple-100 shadow-2xs self-start border border-purple-200"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span className="font-extrabold text-purple-950 block truncate max-w-[200px] sm:max-w-[320px]">
                    {rep.projectName}
                  </span>
                  <p className="text-[10px] font-mono text-purple-600 font-bold">{rep.tanggal}</p>
                </div>
                
                <p className="text-purple-900/95 font-medium line-clamp-2 mt-1 leading-relaxed">
                  {rep.deskripsi}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 mt-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-[10px] text-purple-700 font-bold">
                      Oleh: <strong className="text-purple-900">{rep.pengirim}</strong>
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-300"></span>
                    <span className="text-[10px] text-purple-750 font-bold font-mono">
                      STA: {rep.lokasiDetail}
                    </span>
                  </div>
                  <div>
                    {getStatusBadge(rep.status)}
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {reports.length === 0 && (
            <div className="text-center py-6 text-purple-700 border border-dashed border-purple-200 rounded-xl font-bold">
              <p>Belum ada laporan aktivitas lapangan dikirim.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
