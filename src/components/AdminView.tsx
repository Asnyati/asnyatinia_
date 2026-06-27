/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Project, Report, User } from '../types';
import { Settings } from 'lucide-react';
import ReportHistory from './ReportHistory';

interface AdminViewProps {
  projects: Project[];
  reports: Report[];
  users: User[];
  currentUser: User;
  onAddProject: (newProj: Project) => void;
  onUpdateProjectTarget: (projId: string, newTarget: number, newProgress?: number) => void;
  onAddReport: (newReport: Report) => void;
  onValidateReport: (reportId: string, status: 'Disetujui' | 'Ditolak', feedback: string) => void;
}

export default function AdminView({
  projects,
  reports,
  users,
  currentUser,
  onAddProject,
  onUpdateProjectTarget,
  onAddReport,
  onValidateReport
}: AdminViewProps) {
  return (
    <div className="space-y-6">
      
      {/* Top Professional Admin Welcome Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-slate-900 to-indigo-950 p-6 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-[-25%] right-[-10%] w-80 h-80 bg-purple-600/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="bg-white/10 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-widest uppercase font-bold text-purple-300 border border-white/5">
              SISTEM ADMINISTRATOR PLATFORM
            </span>
            <h1 className="text-xl sm:text-2xl font-black mt-1">
              SIPORA DigiDoc Core Database Suite
            </h1>
            <p className="text-xs text-purple-200/80 mt-1 max-w-2xl leading-relaxed">
              Selamat bekerja kembali, <strong className="font-bold underline text-white">{currentUser.nama}</strong>. Fitur untuk digunakan oleh Admin untuk mengelola seluruh laporan dan dokumentasi proyek yang dikirim oleh tim lapangan sebelum diteruskan ke Project Manager. Admin berperan dalam memastikan data yang masuk lengkap, tersimpan dengan baik, dan siap untuk proses validasi lebih lanjut.
            </p>
          </div>
          <div className="bg-white/5 text-white p-3 rounded-2xl border border-white/10 flex items-center space-x-3 self-start sm:self-center shrink-0">
            <Settings className="h-6 w-6 text-purple-400 animate-spin" style={{ animationDuration: '6s' }} />
            <div className="text-xs">
              <span className="text-[9px] font-bold text-purple-300 tracking-wider block uppercase leading-none">TINGKAT AKSES</span>
              <p className="font-extrabold leading-tight">SYSTEM ROOT ADMIN</p>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Display Area - Focus primarily on Reports history and validation */}
      <div className="bg-purple-100/40 p-4 rounded-3xl border border-purple-200 animate-fade-in shadow-2xs">
        <ReportHistory
          reports={reports}
          projects={projects}
          currentUser={currentUser}
          onValidateReport={onValidateReport}
        />
      </div>

    </div>
  );
}

