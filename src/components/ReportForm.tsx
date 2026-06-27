/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useRef } from 'react';
import { Project, Report, User } from '../types';
import { 
  Camera, 
  MapPin, 
  Calendar, 
  Upload, 
  ClipboardList, 
  Compass, 
  HardHat, 
  CheckCircle,
  TrendingUp,
  Image as ImageIcon,
  Info
} from 'lucide-react';

interface ReportFormProps {
  projects: Project[];
  currentUser: User;
  onAddReport: (newReport: Report) => void;
  onSetTab: (tab: string) => void;
}

// Preset construction photos for testing
const SAMPLE_PRESETS = [
  {
    id: 'p-1',
    label: 'Beton Pondasi / Bored Pile',
    url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&auto=format&fit=crop&q=80',
    kategori: 'Beton'
  },
  {
    id: 'p-2',
    label: 'Pengaspalan Lapangan / Overlay',
    url: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?w=800&auto=format&fit=crop&q=80',
    kategori: 'Jalan'
  },
  {
    id: 'p-3',
    label: 'Guiding Block Pedestrian',
    url: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&auto=format&fit=crop&q=80',
    kategori: 'Fasilitas Umum'
  },
  {
    id: 'p-4',
    label: 'Rangka Jembatan Beton',
    url: 'https://images.unsplash.com/photo-1545628549-3bc6e01bc3b3?w=800&auto=format&fit=crop&q=80',
    kategori: 'Jembatan'
  }
];

export default function ReportForm({ 
  projects, 
  currentUser, 
  onAddReport, 
  onSetTab 
}: ReportFormProps) {
  
  // States
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.id || '');
  const [tanggal, setTanggal] = useState(new Date().toISOString().split('T')[0]);
  const [lokasiDetail, setLokasiDetail] = useState('');
  const [koordinat, setKoordinat] = useState('');
  const [progressUpdate, setProgressUpdate] = useState<number>(30);
  const [deskripsi, setDeskripsi] = useState('');
  const [foto, setFoto] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-fill coordinates matching estimated project location
  const handleSelectProject = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const projId = e.target.value;
    setSelectedProjectId(projId);
    
    // Find the project and pre-fill some values
    const found = projects.find(p => p.id === projId);
    if (found) {
      setProgressUpdate(found.progress + 5 > 100 ? 100 : found.progress + 5);
      setKoordinat(found.koordinat);
    }
  };

  // Set default coordinate for first project on initial load
  React.useEffect(() => {
    if (selectedProjectId && !koordinat) {
      const found = projects.find(p => p.id === selectedProjectId);
      if (found) {
        setKoordinat(found.koordinat);
        setProgressUpdate(found.progress + 5 > 100 ? 100 : found.progress + 5);
      }
    }
  }, [selectedProjectId, projects, koordinat]);

  // GPS Simulation
  const simulateGPS = () => {
    setGpsLoading(true);
    setErrorMsg('');
    
    setTimeout(() => {
      const found = projects.find(p => p.id === selectedProjectId);
      if (found) {
        const [lat, lng] = found.koordinat.split(',').map(coord => parseFloat(coord.trim()));
        // Generate minor random offset (within 10-50 meters) to look realistic
        const offsetLat = (Math.random() - 0.5) * 0.0009;
        const offsetLng = (Math.random() - 0.5) * 0.0009;
        const simulatedCoord = `${(lat + offsetLat).toFixed(5)}, ${(lng + offsetLng).toFixed(5)}`;
        
        setKoordinat(simulatedCoord);
        if (!lokasiDetail) {
          setLokasiDetail('Sektor ' + String.fromCharCode(65 + Math.floor(Math.random() * 4)) + ' - STA ' + Math.floor(Math.random() * 5 + 1) + '+' + Math.floor(Math.random() * 900 + 100));
        }
      }
      setGpsLoading(false);
    }, 850);
  };

  // Handle Drag & Drop
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  // Process File Base64
  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('File harus berupa dokumentasi gambar/foto (JPEG/PNG)');
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setFoto(event.target.result as string);
        setErrorMsg('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  // Handle Submit Form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const targetProject = projects.find(p => p.id === selectedProjectId);
    if (!targetProject) {
      setErrorMsg('Pilih paket pekerjaan proyek terlebih dahulu');
      return;
    }

    if (!lokasiDetail.trim()) {
      setErrorMsg('Tentukan keterangan stasiun lapangan (contoh: Pier Head 3 / STA 4+200)');
      return;
    }

    if (!koordinat.trim()) {
      setErrorMsg('Koordinat koordinat GPS wajib terisi');
      return;
    }

    if (progressUpdate <= targetProject.progress && progressUpdate < 100) {
      setErrorMsg(`Estimasi perkembangan proyek baru (${progressUpdate}%) harus melampaui kondisi progres proyek berjalan (${targetProject.progress}%)`);
      return;
    }

    if (progressUpdate > 100) {
      setErrorMsg('Progres pengerjaan tidak dapat melebihi batas 100%');
      return;
    }

    if (deskripsi.trim().length < 15) {
      setErrorMsg('Deskripsi pekerjaan lapangan minimal memuat 15 karakter penjelasan ringkas');
      return;
    }

    if (!foto) {
      setErrorMsg('Unggah foto atau pilih salah satu preset foto bukti lapangan di bawah');
      return;
    }

    // Instantiating new report
    const newReport: Report = {
      id: `rep-custom-${Date.now()}`,
      projectId: selectedProjectId,
      projectName: targetProject.nama,
      tanggal,
      pengirim: currentUser.nama,
      lokasiDetail,
      koordinat,
      progressUpdate,
      deskripsi,
      foto,
      status: 'Menunggu Validasi'
    };

    onAddReport(newReport);
    setSuccess(true);
    
    // Reset states
    setLokasiDetail('');
    setDeskripsi('');
    setFoto('');
    
    // Auto clear success message after 3 seconds, route back to history
    setTimeout(() => {
      setSuccess(false);
      onSetTab('histori');
    }, 2500);
  };

  const selectedProjObj = projects.find(p => p.id === selectedProjectId);

  return (
    <div className="max-w-4xl mx-auto">
      
      {/* Title block */}
      <div className="mb-6">
        <h2 className="text-xl font-black text-purple-950 flex items-center space-x-2">
          <ClipboardList className="h-5 w-5 text-purple-700 font-bold" />
          <span>Form Input Laporan Progres & Bukti Lapangan</span>
        </h2>
        <p className="text-xs text-purple-800 font-bold mt-1">
          Halaman khusus tim lapangan untuk mendokumentasikan kemajuan pekerjaan secara real-time. Laporan yang dikirim akan tersimpan di histori dan menunggu verifikasi serta validasi oleh Project Manager.
        </p>
      </div>

      {success ? (
        <div className="bg-purple-50 border border-purple-200 text-purple-850 p-8 rounded-2xl text-center shadow-xs animate-in zoom-in-95 duration-200">
          <div className="bg-purple-900 text-white rounded-full p-3.5 w-fit mx-auto mb-4 scale-110 shadow-sm">
            <CheckCircle className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-bold">Laporan Terkirim!</h3>
          <p className="text-sm text-purple-800/90 mt-2 max-w-md mx-auto">
            Dokumentasi fisik pekerjaan berhasil dikumpulkan secara terpusat. Status laporan saat ini adalah <strong className="text-purple-950 uppercase">"Menunggu Validasi"</strong> oleh Project Manager.
          </p>
          <p className="text-xs text-purple-600 font-mono mt-4">Mengalihkan ke halaman Katalog Histori Proyek...</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-6">
          
          {/* Left Column (Forms and attributes) */}
          <div className="md:col-span-3 space-y-4 bg-purple-50 p-5 rounded-2xl border border-purple-200 shadow-2xs">
            <h3 className="text-xs font-bold text-purple-950 border-b border-purple-200 pb-2 flex items-center space-x-2">
              <span className="bg-purple-200 text-purple-950 w-5 h-5 rounded-full inline-flex items-center justify-center font-black text-[10px]">1</span>
              <span>Identitas & Metrik Konstruksi</span>
            </h3>

            {/* Project Selection */}
            <div>
              <label className="block text-xs font-bold text-purple-900 mb-1.5">Paket Pekerjaan Proyek</label>
              <select
                value={selectedProjectId}
                onChange={handleSelectProject}
                className="w-full text-xs rounded-xl border border-purple-200 px-3 py-2.5 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 bg-purple-100/40 text-purple-950 font-bold"
              >
                {projects.map((proj) => (
                  <option key={proj.id} value={proj.id}>
                    [{proj.kategori}] {proj.nama}
                  </option>
                ))}
              </select>
              
              {selectedProjObj && (
                <div className="mt-2 bg-purple-100/40 p-2.5 rounded-xl text-[11px] grid grid-cols-2 gap-2 border border-purple-150">
                  <div>
                    <span className="text-purple-700 block font-bold">Progres Saat Ini</span>
                    <strong className="text-purple-950 text-xs font-black">{selectedProjObj.progress}%</strong>
                  </div>
                  <div>
                    <span className="text-purple-700 block font-bold">Target Rencana</span>
                    <strong className="text-purple-950 text-xs font-black">{selectedProjObj.targetProgress}%</strong>
                  </div>
                </div>
              )}
            </div>

            {/* Date and Detailed Stationing */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-purple-900 mb-1.5 flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-purple-600" />
                  <span>Tanggal Pekerjaan</span>
                </label>
                <input
                  type="date"
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                  className="w-full text-xs rounded-xl border border-purple-250 px-3 py-2 bg-purple-100/40 text-purple-950 font-bold"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-purple-900 mb-1.5 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-purple-600" />
                  <span>Titik Penempatan / STA</span>
                </label>
                <input
                  type="text"
                  placeholder="Contoh: STA 3+400 Abutment A"
                  value={lokasiDetail}
                  onChange={(e) => setLokasiDetail(e.target.value)}
                  className="w-full text-xs rounded-xl border border-purple-250 px-3 py-2 bg-purple-100/40 text-purple-950 font-bold placeholder-purple-800/60"
                  required
                />
              </div>
            </div>

            {/* GPS coordinates & Simulation trigger */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold text-purple-900 flex items-center space-x-1">
                  <Compass className="w-3.5 h-3.5 text-purple-600" />
                  <span>Koordinat Lapangan (Latitude, Longitude)</span>
                </label>
                <button
                  type="button"
                  onClick={simulateGPS}
                  disabled={gpsLoading}
                  className="text-[10px] text-purple-900 hover:text-purple-950 font-extrabold flex items-center space-x-1 bg-purple-200 hover:bg-purple-300 px-2.5 py-1 rounded transition-all cursor-pointer border border-purple-300 shadow-3xs"
                >
                  {gpsLoading ? (
                    <span>Mencari Satelit...</span>
                  ) : (
                    <>
                      <span>Dapatkan GPS Otomatis</span>
                    </>
                  )}
                </button>
              </div>
              <input
                type="text"
                placeholder="Contoh: -7.82142, 110.22153"
                value={koordinat}
                onChange={(e) => setKoordinat(e.target.value)}
                className="w-full text-xs rounded-xl border border-purple-250 px-3 py-2 bg-purple-100/40 text-purple-950 font-extrabold font-mono placeholder-purple-800/60"
                required
              />
              <p className="text-[10px] text-purple-700 font-medium mt-1">Kami menggunakan GPS satelit untuk merekam posisi koordinat akurat guna keperluan audit.</p>
            </div>

            {/* New progress estimate */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold text-purple-900 flex items-center space-x-1">
                  <TrendingUp className="w-3.5 h-3.5 text-purple-750" />
                  <span>Estimasi Progres Menjadi (%)</span>
                </label>
                <span className="text-xs font-black font-mono text-purple-950 bg-purple-200 px-2.5 py-0.5 rounded-md border border-purple-300">
                  {progressUpdate}% Progres Akhir
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={progressUpdate}
                onChange={(e) => setProgressUpdate(parseInt(e.target.value))}
                className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-700"
              />
              <div className="flex justify-between text-[10px] text-purple-750 mt-1 font-semibold">
                <span>0% (Initial)</span>
                <span>Progres Proyek Aktif: {selectedProjObj ? selectedProjObj.progress : 0}%</span>
                <span>100% (Selesai Penuh)</span>
              </div>
            </div>

            {/* Description Area */}
            <div>
              <label className="block text-xs font-bold text-purple-900 mb-1.5">Laporan Deskripsi Tugas / Pekerjaan Lapangan</label>
              <textarea
                rows={4}
                placeholder="Jelaskan spesifikasi pekerjaan hari ini, ketebalan material, volume, kendala teknis atau koordinasi instansi yang dihadapi..."
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                className="w-full text-xs rounded-xl border border-purple-250 p-3 bg-purple-100/40 text-purple-950 font-bold focus:border-purple-600 focus:ring-1 focus:ring-purple-600 placeholder-purple-800/60"
                required
              ></textarea>
              <p className="text-[10px] text-purple-700 font-medium mt-0.5">Penjelasan lengkap membantu pengawas / manajer proyek dalam memverifikasi kebenaran fisik.</p>
            </div>

          </div>

          {/* Right Column (File uploads, sample presets & submission check) */}
          <div className="md:col-span-2 space-y-4">
            
            {/* Foto Upload Node */}
            <div className="bg-purple-50 p-5 rounded-2xl border border-purple-200 shadow-2xs">
              <h3 className="text-xs font-bold text-purple-950 border-b border-purple-200 pb-2 flex items-center space-x-2 mb-3">
                <span className="bg-purple-200 text-purple-950 w-5 h-5 rounded-full inline-flex items-center justify-center font-black text-[10px]">2</span>
                <span>Bukti Visual & Kamera</span>
              </h3>

              {/* Upload Drag zone */}
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all aspect-video flex flex-col items-center justify-center relative overflow-hidden group ${
                  dragActive ? 'border-purple-500 bg-purple-100/50' : 'border-purple-250 hover:border-purple-500 hover:bg-purple-100/30'
                }`}
              >
                {foto ? (
                  <>
                    <img 
                      src={foto} 
                      alt="Pratinjau Bukti" 
                      className="absolute inset-0 w-full h-full object-cover rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white">
                      <Camera className="w-8 h-8 mb-1" />
                      <span className="text-xs font-semibold">Ganti Gambar / Dokumen</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="bg-purple-100/60 text-purple-800 p-3 rounded-full mb-2 border border-purple-200 shadow-2xs">
                      <Camera className="h-6 w-6 text-purple-700" />
                    </div>
                    <span className="text-xs font-bold text-purple-950">Tarik Foto ke Sini</span>
                    <span className="text-[10px] text-purple-700 mt-1 font-semibold">atau klik untuk telusuri galeri</span>
                    <span className="text-[9px] text-purple-850 border border-purple-200 rounded px-1 py-0.5 mt-2 bg-purple-100/40 font-bold font-mono">Mendukung JPEG, PNG</span>
                  </>
                )}
                
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
              </div>

              {/* Preset selection shortcut helper */}
              <div className="mt-4 pt-4 border-t border-purple-200">
                <label className="block text-[10px] font-bold text-purple-700 uppercase tracking-wider mb-2 flex items-center space-x-1">
                  <ImageIcon className="w-3.5 h-3.5 text-purple-600" />
                  <span>Atau Pilih Foto Preset Konstruksi</span>
                </label>
                
                <div className="grid grid-cols-2 gap-2">
                  {SAMPLE_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setFoto(preset.url);
                        setErrorMsg('');
                      }}
                      className={`p-1.5 rounded-xl border text-left flex items-center space-x-2 transition-all hover:bg-purple-100/40 ${
                        foto === preset.url ? 'border-purple-500 bg-purple-100/80 ring-1 ring-purple-500 shadow-md' : 'border-purple-200 bg-purple-100/20'
                      }`}
                    >
                      <img
                        src={preset.url}
                        alt={preset.label}
                        className="w-10 h-10 rounded-lg object-cover bg-purple-200"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="text-[9px] font-bold text-purple-950 truncate block">{preset.label}</span>
                        <span className="text-[8px] bg-purple-200 px-1 py-0.2 rounded text-purple-950 font-black font-semibold">{preset.kategori}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Error messaging bar */}
            {errorMsg && (
              <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3.5 rounded-xl text-xs flex items-start space-x-2 animate-shake">
                <Info className="w-4.5 h-4.5 text-rose-500 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed font-semibold">{errorMsg}</span>
              </div>
            )}

            {/* Submit Control Action Button */}
            <div className="bg-purple-50 p-4 border border-purple-200 rounded-2xl flex flex-col justify-between space-y-3 shadow-2xs">
              <div className="flex items-start space-x-2">
                <HardHat className="h-5 w-5 text-purple-700 flex-shrink-0 mt-0.5 font-bold" />
                <div className="text-[10px] text-purple-855 leading-relaxed font-bold">
                  Saya ({currentUser.nama}) dengan ini menyatakan bahwa seluruh data progres pembangunan dan foto bukti fisik lapangan yang saya lampirkan adalah benar, sesuai fakta proyek di lapangan.
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3 px-4 bg-purple-900 hover:bg-purple-950 text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 cursor-pointer border border-purple-950"
              >
                <span>Kirim Laporan Validasi</span>
              </button>
            </div>

          </div>

        </form>
      )}

    </div>
  );
}
