/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { User } from '../types';
import { 
  Building2, 
  UserSquare2, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  SlidersHorizontal,
  ChevronDown,
  LayoutDashboard,
  ClipboardList,
  History,
  FolderKanban,
  LogOut
} from 'lucide-react';

interface NavbarProps {
  currentUser: User;
  onUserChange: (user: User) => void;
  allUsers: User[];
  onLogout: () => void;
}

export default function Navbar({ 
  currentUser, 
  onUserChange, 
  allUsers, 
  onLogout
}: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return <span className="px-2 py-0.5 text-xs font-semibold bg-rose-50 text-rose-600 rounded-full border border-rose-200">Admin</span>;
      case 'manager':
        return <span className="px-2 py-0.5 text-xs font-semibold bg-emerald-50 text-emerald-600 rounded-full border border-emerald-200">Proj Manager</span>;
      default:
        return <span className="px-2 py-0.5 text-xs font-semibold bg-amber-50 text-amber-600 rounded-full border border-amber-200">Tim Lapangan</span>;
    }
  };

  const getDivisionLabel = (role: string) => {
    switch (role) {
      case 'admin':
        return {
          title: 'Akses Utama: Administrator',
          color: 'bg-rose-50 text-rose-700 border-rose-200'
        };
      case 'manager':
        return {
          title: 'Akses Utama: Project Manager',
          color: 'bg-emerald-50 text-emerald-700 border-emerald-200'
        };
      case 'tim_lapangan':
      default:
        return {
          title: 'Akses Utama: Tim Lapangan',
          color: 'bg-amber-50 text-amber-700 border-amber-200'
        };
    }
  };

  const divStyle = getDivisionLabel(currentUser.role);

  return (
    <header className="bg-white/90 border-b border-purple-200 sticky top-0 z-40 shadow-sm backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo brand & system label */}
          <div className="flex items-center space-x-3">
            <div className="bg-purple-900 text-white p-2.5 rounded-lg shadow-sm">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-black text-purple-950 tracking-tight block leading-tight">
                Sipora DigiDoc
              </span>
              <span className="text-[10px] font-mono text-purple-700 tracking-wider uppercase font-bold">
                Sistem Pelaporan & Dokumentasi Proyek
              </span>
            </div>
          </div>

          {/* Exclusive Active Division Badge */}
          <div className="hidden md:flex items-center">
            <span className={`px-4 py-1.5 rounded-xl text-xs font-extrabold border shadow-3xs tracking-wide uppercase ${divStyle.color}`}>
              {divStyle.title}
            </span>
          </div>

          {/* User Role Switcher Controls */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center space-x-3 px-3 py-1.5 rounded-xl border border-purple-200 hover:border-purple-300 hover:bg-purple-100/50 transition-all text-left bg-purple-50/80 cursor-pointer shadow-3xs"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.nama}
                className="h-8 w-8 rounded-full object-cover ring-2 ring-purple-600 ring-offset-2 bg-purple-100"
                referrerPolicy="no-referrer"
              />
              <div className="hidden sm:block">
                <p className="text-xs font-black text-purple-950 leading-tight">
                  {currentUser.nama}
                </p>
                <div className="flex items-center space-x-1.5 mt-0.5">
                  {getRoleBadge(currentUser.role)}
                </div>
              </div>
              <ChevronDown className="h-4 w-4 text-purple-700" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-purple-50 rounded-2xl shadow-xl border border-purple-200 py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-4 py-2 border-b border-purple-100">
                  <p className="text-[10px] font-mono tracking-widest text-purple-700 uppercase font-bold">
                    Simulasi Hak Akses
                  </p>
                  <p className="text-xs text-purple-900 mt-1 font-medium">
                    Klik profil di bawah ini untuk mensimulasikan proses pelaporan, persetujuan dan administrasi.
                  </p>
                </div>
                <div className="max-h-72 overflow-y-auto py-1">
                  {allUsers.map((user) => (
                    <button
                      key={user.id}
                      onClick={() => {
                        onUserChange(user);
                        setDropdownOpen(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-2.5 text-left hover:bg-purple-100 transition-all ${
                        user.id === currentUser.id ? 'bg-purple-100/60 border-l-4 border-purple-700' : ''
                      }`}
                    >
                      <img
                        src={user.avatar}
                        alt={user.nama}
                        className="h-9 w-9 rounded-full object-cover ring-1 ring-purple-200"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-gray-950 truncate">{user.nama}</p>
                        <p className="text-[10px] text-purple-700 truncate leading-tight font-semibold">{user.spesialisasi || user.email}</p>
                        <div className="mt-1">{getRoleBadge(user.role)}</div>
                      </div>
                    </button>
                  ))}
                </div>
                
                {/* Genuine Logout action */}
                <div className="border-t border-gray-100 mt-2 pt-2.5 px-3 pb-1">
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      onLogout();
                    }}
                    className="w-full py-2.5 bg-rose-50 hover:bg-rose-100 active:scale-[0.98] text-rose-700 hover:text-rose-800 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer border border-rose-100"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Keluar dari Akun</span>
                  </button>
                </div>

              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
}
