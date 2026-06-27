/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ShieldCheck, 
  HardHat, 
  Info, 
  AlertCircle 
} from 'lucide-react';
import { User } from '../types';
import { INITIAL_USERS } from '../mockData';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Default demo access passwords for testing
  const demoUsers = [
    {
      user: INITIAL_USERS[3], // Aditya (Admin)
      password: 'admin123',
      color: 'from-rose-500 to-red-600',
      badgeColor: 'bg-rose-50 border-rose-200 text-rose-700',
      description: 'Akses penuh manajemen proyek, penyesuaian target S-curve S, pembacaan log, & validasi.'
    },
    {
      user: INITIAL_USERS[2], // Hendry (Manager)
      password: 'manager123',
      color: 'from-emerald-500 to-teal-600',
      badgeColor: 'bg-emerald-50 border-emerald-200 text-emerald-700',
      description: 'Akses verifikasi dokumen laporan lapangan, persetujuan progres fisik & catatan manajer.'
    },
    {
      user: INITIAL_USERS[0], // Budi (Tim Lapangan)
      password: 'lapangan123',
      color: 'from-amber-500 to-orange-600',
      badgeColor: 'bg-amber-50 border-amber-200 text-amber-700',
      description: 'Akses pelaporan progres & pengiriman dokumen foto bukti fisik konstruksi real-time.'
    }
  ];

  const handlePreFill = (selectedEmail: string, pass: string) => {
    setEmail(selectedEmail);
    setPassword(pass);
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    setTimeout(() => {
      // Find matching user from mock data
      const matchedUser = INITIAL_USERS.find(u => u.email.toLowerCase() === email.trim().toLowerCase());

      if (!matchedUser) {
        setErrorMsg('Email tidak terdaftar pada direktori personil SIPORA.');
        setIsSubmitting(false);
        return;
      }

      // Check Password mock validation
      let isValidPassword = false;
      if (matchedUser.role === 'admin' && password === 'admin123') isValidPassword = true;
      else if (matchedUser.role === 'manager' && password === 'manager123') isValidPassword = true;
      else if (matchedUser.role === 'tim_lapangan' && password === 'lapangan123') isValidPassword = true;

      if (!isValidPassword) {
        setErrorMsg('Kata sandi yang Anda masukkan salah untuk role ini.');
        setIsSubmitting(false);
        return;
      }

      // If valid, trigger callback
      setIsSubmitting(false);
      onLoginSuccess(matchedUser);
    }, 700);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 via-purple-100 to-indigo-100 flex flex-col justify-center items-center px-4 py-8 relative overflow-hidden font-sans select-none">
      
      {/* Absolute Decorative Circles */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-400/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main UI Frame */}
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white/95 rounded-3xl border border-purple-200 p-4 sm:p-6 shadow-2xl relative z-10">
        
        {/* Left Display Panel - Branding Intro */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 bg-gradient-to-br from-purple-800 via-purple-900 to-indigo-950 text-white rounded-2xl border border-purple-700 shadow-xl overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none"></div>
          
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <div className="bg-white text-purple-900 p-2.5 rounded-xl shadow-md">
                <Building2 className="h-6 w-6" id="brand-logo-icon" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight block leading-none">
                  Sipora DigiDoc
                </span>
                <span className="text-[9px] font-mono text-purple-300 tracking-wider uppercase font-semibold">
                  Dirjen Bina Marga RI
                </span>
              </div>
            </div>

            <h2 className="text-2xl font-black mt-4 leading-tight">
              Pencatatan Progres Fisik & Bukti Digital
            </h2>
            <p className="text-xs text-purple-200/90 mt-3 leading-relaxed">
              Selamat datang di SIPORA DigiDoc V2.3. Platform integrasi pengawasan jalan, jembatan, dan sarana umum nasional secara transparan dan akuntabel.
            </p>

            {/* Feature lists */}
            <div className="mt-8 space-y-3.5">
              <div className="flex items-start space-x-3">
                <div className="bg-white/10 p-1.5 rounded-lg shrink-0 mt-0.5">
                  <HardHat className="h-3.5 w-3.5 text-purple-300" />
                </div>
                <div className="text-[11px] text-purple-100/90 leading-normal">
                  <strong className="text-white block font-semibold">Dokumentasi Tim Lapangan</strong>
                  Pengiriman foto bersertifikasi koordinat GPS asli di lapangan.
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-white/10 p-1.5 rounded-lg shrink-0 mt-0.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-purple-300" />
                </div>
                <div className="text-[11px] text-purple-100/90 leading-normal">
                  <strong className="text-white block font-semibold">Validasi Project Manager</strong>
                  Dua tingkat persetujuan fisik untuk integritas data anggaran S-Curve.
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/5 flex items-center justify-between text-[10px] text-purple-300 font-mono">
            <span>© 2026 SIPORA Civil Digidoc</span>
            <span className="bg-white/10 px-2 py-0.5 rounded-md text-[9px] text-white font-bold">V2.3 PRO</span>
          </div>
        </div>

        {/* Right Input Panel - Login Form & Quick accounts */}
        <div className="lg:col-span-7 flex flex-col justify-between p-4 sm:p-6 bg-purple-50/50 rounded-2xl border border-purple-100">
          
          <div className="mb-6">
            <h3 className="text-lg font-black text-purple-950">Autentikasi Personil</h3>
            <p className="text-xs text-purple-800 font-bold mt-1">
              Silakan mendaftarkan sesi aktif dengan mengisi kredensial resmi Direktorat Anda.
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {errorMsg && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs flex items-center space-x-2 font-bold animate-shake">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-purple-900 mb-1.5">E-mail Personil</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-purple-600">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama.personil@proyek.go.id"
                    className="w-full text-xs rounded-xl border border-purple-255 bg-white text-purple-950 font-bold pl-10 pr-3 py-3 focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 placeholder-purple-400 transition-all shadow-2xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-purple-900 mb-1.5">Kata Sandi</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-purple-600">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan kata sandi..."
                    className="w-full text-xs rounded-xl border border-purple-255 bg-white text-purple-950 font-bold pl-10 pr-10 py-3 focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 placeholder-purple-400 transition-all shadow-2xs"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-purple-600 hover:text-purple-900 transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-purple-900 hover:bg-purple-950 active:scale-[0.99] text-white rounded-xl text-xs font-black shadow-lg shadow-purple-950/20 transition-all flex items-center justify-center space-x-2 cursor-pointer mt-2 border border-purple-950"
              >
                <span>{isSubmitting ? 'Memverifikasi...' : 'Masuk ke Platform'}</span>
                <ArrowRight className="h-4 w-4 animate-pulse" />
              </button>
            </form>
          </div>

          {/* Quick Pre-fill Evaluator Deck */}
          <div className="pt-4 border-t border-purple-200 mt-4">
            <div className="flex items-center space-x-2 mb-3">
              <Info className="h-4 w-4 text-purple-700 shrink-0" />
              <span className="text-[10px] uppercase font-black tracking-wider text-purple-900 font-mono">
                Pilih Akun Simulasi & Demo (Pre-Fill)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {demoUsers.map((item) => (
                <button
                  key={item.user.id}
                  type="button"
                  onClick={() => handlePreFill(item.user.email, item.password)}
                  className="bg-white hover:bg-purple-100/50 border border-purple-200 hover:border-purple-400 p-3 rounded-xl text-left transition-all hover:scale-[1.01] flex flex-col justify-between cursor-pointer group shadow-2xs"
                >
                  <div>
                    <div className="flex items-center space-x-2">
                      <img
                        src={item.user.avatar}
                        alt={item.user.nama}
                        className="w-6 h-6 rounded-full object-cover border border-purple-200 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <span className="text-[9px] font-mono bg-purple-100 px-1.5 py-0.2 rounded text-purple-900 font-black block truncate border border-purple-250">
                        {item.user.role === 'admin' ? 'ADMIN' : item.user.role === 'manager' ? 'MANAGER' : 'LAPANGAN'}
                      </span>
                    </div>
                    <p className="text-[11px] font-black text-purple-950 mt-1.5 group-hover:text-purple-700 transition-colors line-clamp-1">
                      {item.user.nama.split(',')[0]}
                    </p>
                    <p className="text-[9px] text-purple-800 font-mono mt-0.5 truncate">{item.user.email}</p>
                    <p className="text-[10px] text-purple-900 font-semibold leading-snug mt-1 line-clamp-2">{item.description}</p>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-purple-200 flex justify-between items-center w-full">
                    <span className="text-[9px] text-purple-900 font-mono font-bold">PWD: <strong className="text-purple-700 font-black">{item.password}</strong></span>
                    <span className="text-[9px] text-purple-700 font-black group-hover:translate-x-0.5 transition-transform inline-flex items-center pr-1">
                      PILIH
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
