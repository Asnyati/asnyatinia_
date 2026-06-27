/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Project, Report, User } from './types';
import { 
  INITIAL_PROJECTS, 
  INITIAL_REPORTS, 
  INITIAL_USERS 
} from './mockData';
import Navbar from './components/Navbar';
import DashboardOverview from './components/DashboardOverview';
import ReportForm from './components/ReportForm';
import ReportHistory from './components/ReportHistory';
import ProjectManagement from './components/ProjectManagement';
import Login from './components/Login';
import AdminView from './components/AdminView';
import ManagerView from './components/ManagerView';
import LapanganView from './components/LapanganView';
import { 
  Compass, 
  AlertCircle, 
  Info, 
  HardHat, 
  Building2,
  Calendar,
  CheckCircle,
  HelpCircle,
  Clock
} from 'lucide-react';

export default function App() {
  
  // 1. Core States
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => localStorage.getItem('sipora_is_logged_in') === 'true');
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const stored = localStorage.getItem('sipora_current_user');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        // Error decoding, fallback
      }
    }
    return INITIAL_USERS[2]; // Defaulting to Hendry, ST (Senior PM) so the validations and dashboards are instantly reviewable
  });
  const [projects, setProjects] = useState<Project[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  // Quick helper notification
  const [systemNotification, setSystemNotification] = useState<string | null>(null);

  // 2. State restoration from localStorage
  useEffect(() => {
    try {
      const storedProj = localStorage.getItem('sipora_projects');
      const storedRep = localStorage.getItem('sipora_reports');
      
      if (storedProj) {
        setProjects(JSON.parse(storedProj));
      } else {
        setProjects(INITIAL_PROJECTS);
        localStorage.setItem('sipora_projects', JSON.stringify(INITIAL_PROJECTS));
      }

      if (storedRep) {
        setReports(JSON.parse(storedRep));
      } else {
        setReports(INITIAL_REPORTS);
        localStorage.setItem('sipora_reports', JSON.stringify(INITIAL_REPORTS));
      }
    } catch (e) {
      console.error('Failed to parse localStorage data, falling back to default mock data', e);
      setProjects(INITIAL_PROJECTS);
      setReports(INITIAL_REPORTS);
    }
  }, []);

  // Save changes wrapper
  const saveProjects = (updatedProjects: Project[]) => {
    setProjects(updatedProjects);
    localStorage.setItem('sipora_projects', JSON.stringify(updatedProjects));
  };

  const saveReports = (updatedReports: Report[]) => {
    setReports(updatedReports);
    localStorage.setItem('sipora_reports', JSON.stringify(updatedReports));
  };

  // 3. User operations callbacks
  
  // Submit new progress report log (starts as pending)
  const handleAddReport = (newReport: Report) => {
    const updatedReports = [newReport, ...reports];
    saveReports(updatedReports);
    
    // Broadcast message
    triggerNotification(`NOTIFIKASI: Laporan baru dikirim oleh ${newReport.pengirim} pada STA ${newReport.lokasiDetail}`);
  };

  // Validate report (Approve / Reject)
  const handleValidateReport = (reportId: string, status: 'Disetujui' | 'Ditolak', feedback: string) => {
    const timeString = new Date().toLocaleString('id-ID', { hour12: false });
    
    // 1. Update report status
    const updatedReports = reports.map((rep) => {
      if (rep.id === reportId) {
        return {
          ...rep,
          status,
          catatanManager: feedback,
          updatedAt: timeString
        };
      }
      return rep;
    });
    saveReports(updatedReports);

    // 2. Find report data
    const targetReport = reports.find(r => r.id === reportId);
    if (!targetReport) return;

    // 3. Sync project progress metrics IF report is approved
    if (status === 'Disetujui') {
      const updatedProjects = projects.map((proj) => {
        if (proj.id === targetReport.projectId) {
          return {
            ...proj,
            progress: targetReport.progressUpdate // Set overall progress to reported level
          };
        }
        return proj;
      });
      saveProjects(updatedProjects);
      
      triggerNotification(`PERSUTUJUAN: Progres paket "${targetReport.projectName}" berhasil disinkronkan ke level ${targetReport.progressUpdate}%`);
    } else {
      triggerNotification(`REVISI: Dokumentasi laporan ${targetReport.id} dikembalikan ke tim lapangan.`);
    }
  };

  // Create new project paket (Admin/PM only)
  const handleAddProject = (newProj: Project) => {
    const updatedProjects = [...projects, newProj];
    saveProjects(updatedProjects);
    triggerNotification(`SISTEM: Paket pekerjaan "${newProj.nama}" telah terdaftar.`);
  };

  // Manually adjustments on target metrics
  const handleUpdateProjectTarget = (projId: string, newTarget: number, newProgress?: number) => {
    const updatedProjects = projects.map((p) => {
      if (p.id === projId) {
        return {
          ...p,
          targetProgress: newTarget,
          progress: newProgress !== undefined ? newProgress : p.progress
        };
      }
      return p;
    });
    saveProjects(updatedProjects);
    triggerNotification('DOKUMEN: Adendum target rencana kurva S berhasil diperbarui');
  };

  // Toast broadcast timer
  const triggerNotification = (msg: string) => {
    setSystemNotification(msg);
    setTimeout(() => {
      setSystemNotification(null);
    }, 4500);
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    localStorage.setItem('sipora_is_logged_in', 'true');
    localStorage.setItem('sipora_current_user', JSON.stringify(user));
    
    triggerNotification(`LOG IN: Selamat bekerja kembali, ${user.nama}. Sesi Anda telah tersimpan.`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('sipora_is_logged_in');
    localStorage.removeItem('sipora_current_user');
    triggerNotification('LOG OUT: Sesi login Anda berhasil dikosongkan.');
  };

  // 4. Render Layout adaptively based on isolated roles
  const renderActiveScreen = () => {
    switch (currentUser.role) {
      case 'admin':
        return (
          <AdminView 
            projects={projects}
            reports={reports}
            users={users}
            currentUser={currentUser}
            onAddProject={handleAddProject}
            onUpdateProjectTarget={handleUpdateProjectTarget}
            onAddReport={handleAddReport}
            onValidateReport={handleValidateReport}
          />
        );
      case 'manager':
        return (
          <ManagerView 
            projects={projects}
            reports={reports}
            currentUser={currentUser}
            onValidateReport={handleValidateReport}
          />
        );
      case 'tim_lapangan':
      default:
        return (
          <LapanganView 
            projects={projects}
            reports={reports}
            currentUser={currentUser}
            onAddReport={handleAddReport}
          />
        );
    }
  };

  const handleUserChange = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('sipora_current_user', JSON.stringify(user));
  };

  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-200 via-purple-50 to-purple-100 flex flex-col font-sans text-purple-950 selection:bg-purple-300 selection:text-purple-900 antialiased">
      
      {/* Header element */}
      <Navbar 
        currentUser={currentUser}
        onUserChange={handleUserChange}
        allUsers={users}
        onLogout={handleLogout}
      />

      {/* Broadcasting Alert Bar Banner */}
      {systemNotification && (
        <div className="bg-purple-700 border-b border-purple-800 text-purple-100 text-xs py-2 px-4 shadow-md flex items-center justify-between z-35 transition-all animate-bounce">
          <div className="max-w-7xl mx-auto w-full flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-purple-300 animate-ping"></span>
            <span className="font-semibold">{systemNotification}</span>
          </div>
          <button onClick={() => setSystemNotification(null)} className="text-white font-mono hover:text-purple-200">×</button>
        </div>
      )}

      {/* Main Container screen wrapper */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        
        {/* Underlines active role instructions */}
        <div className="mb-6 bg-white/80 p-3.5 rounded-2xl border border-purple-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 text-purple-700 rounded-xl border border-purple-200">
              <HardHat className="h-5 w-5" />
            </div>
            <div className="text-xs">
              <span className="font-bold text-purple-700 uppercase tracking-widest block text-[9px]">Sesi Penilaian Aktif</span>
              <p className="font-semibold text-purple-950">
                Peringkat: <strong className="text-purple-800 font-extrabold">{currentUser.nama}</strong> ({currentUser.role === 'admin' ? 'Administrator' : currentUser.role === 'manager' ? 'Project Manager' : 'Teknisi / Tim Lapangan'})
              </p>
            </div>
          </div>
          <div className="text-xs text-purple-900 max-w-md sm:text-right font-bold leading-relaxed">
            {currentUser.role === 'tim_lapangan' && '💡 Anda berada dalam peran Tim Lapangan. Silakan gunakan menu "Lapor Bukti Lapangan" untuk mengisi laporan progres dan foto.'}
            {currentUser.role === 'manager' && '💡 Anda berada dalam peran Project Manager. Buka katalog menu untuk Menyetujui / Menolak laporan progres yang dikirim tim lapangan.'}
            {currentUser.role === 'admin' && '💡 Fitur untuk digunakan oleh Admin untuk mengelola seluruh laporan dan dokumentasi proyek yang dikirim oleh tim lapangan sebelum diteruskan ke Project Manager. Admin berperan dalam memastikan data yang masuk lengkap, tersimpan dengan baik, dan siap untuk proses validasi lebih lanjut.'}
          </div>
        </div>

        {/* Dynamic Display components */}
        {renderActiveScreen()}

      </main>

      {/* Sticky footer info */}
      <footer className="bg-purple-900 border-t border-purple-950 py-6 mt-16 text-xs text-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 bg-white text-purple-950 flex items-center justify-center rounded text-[10px] font-black">S</div>
            <p className="font-extrabold text-white">SIPORA DigiDoc V2.3</p>
          </div>
          <p className="text-center sm:text-right font-bold text-purple-200">
            Modul Pencatatan & Verifikasi Lapangan Real-Time. Kemudahan monitoring jalan, jembatan, dan fasilitas umum nasional.
          </p>
          <p className="font-mono text-[10px] text-purple-300">© 2026 SIPORA Digital Civil. Open-Source BSD.</p>
        </div>
      </footer>

    </div>
  );
}
