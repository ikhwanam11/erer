import React, { useState, useEffect } from 'react';
import { Wifi, Zap, AlertCircle, Clock, CreditCard, LogIn, LogOut, Activity, ChevronLeft, CheckCircle2, ShieldCheck, Globe, Router } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type ViewState = 'login' | 'status' | 'error' | 'expired' | 'pricing';

export default function App() {
  // Parsing real MikroTik initial states from URL if available
  const [view, setView] = useState<ViewState>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('error')) return 'error';
    if (params.get('view') === 'status') return 'status';
    if (params.get('view') === 'expired') return 'expired';
    if (params.get('view') === 'pricing') return 'pricing';
    return 'login';
  });
  
  const [voucher, setVoucher] = useState('');
  
  // Real error message sent by MikroTik router
  const [errorMessage, setErrorMessage] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('error') || '';
  });

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.98, y: 10 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: "easeOut", staggerChildren: 0.05 } },
    exit: { opacity: 0, transition: { duration: 0.2 } }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 bg-[#0a0b10] text-gray-200 selection:bg-[#00e5ff]/30">
      <main className="w-full max-w-[1024px] grid grid-cols-1 md:grid-cols-12 gap-4 relative z-10 mx-auto">
        
        {/* Header Block : Always visible */}
        <div className="col-span-12 glass rounded-2xl flex flex-col md:flex-row items-center px-6 md:px-8 py-5 justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00e5ff] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,229,255,0.5)]">
              <Wifi className="w-6 h-6 text-black" />
            </div>
            <h1 className="text-2xl font-bold tracking-tighter text-white">
              IKHWANUDIN<span className="accent-text">.NET</span>
            </h1>
          </div>
          <div className="flex gap-6 text-xs uppercase tracking-widest text-gray-400 font-semibold items-center">
            <div>Status: {view === 'status' ? <span className="text-green-400">Online</span> : <span className="text-gray-500">Offline</span>}</div>
            <div className="hidden sm:block">HQ SECURE WIFI</div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === 'login' && (
            <motion.div key="login" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className="col-span-12 grid grid-cols-1 md:grid-cols-12 gap-4">
              
              {/* Left Login Main Form Bento Box */}
              <div className="col-span-12 md:col-span-7 glass rounded-3xl p-8 md:p-10 relative overflow-hidden flex flex-col justify-center">
                <div className="absolute top-0 right-0 p-4 pointer-events-none">
                  <span className="text-[120px] font-black text-white/5 select-none leading-none">WIFI</span>
                </div>
                <div className="relative z-10">
                  <h2 className="text-3xl font-bold text-white mb-2">Selamat Datang</h2>
                  <p className="text-gray-400 mb-8">Silahkan masukkan kode voucher anda untuk memulai sesi internet.</p>
                  
                  <form action="$(link-login-only)" method="post" className="space-y-6">
                    <input type="hidden" name="dst" value="$(link-orig)" />
                    <input type="hidden" name="popup" value="true" />
                    <input type="hidden" name="password" value={voucher} />

                    <div className="relative">
                      <input
                        name="username"
                        type="text"
                        className="w-full bg-black/40 border border-gray-700 rounded-xl py-5 px-6 text-xl tracking-wider text-[#00e5ff] placeholder:text-gray-600 focus:outline-none focus:border-[#00e5ff] transition-all"
                        placeholder="KODE VOUCHER"
                        value={voucher}
                        onChange={(e) => setVoucher(e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <button
                        type="submit"
                        className="w-full bg-[#00e5ff] text-black font-bold py-5 rounded-xl text-lg hover:bg-white transition-all shadow-[0_0_20px_rgba(0,229,255,0.2)] tracking-widest flex justify-center items-center gap-2 uppercase"
                      >
                        Hubungkan Sekarang
                      </button>
                      
                      <a
                        href="$(link-login-only)?dst=$(link-orig-esc)&username=T-$(mac-esc)"
                        className="w-full bg-white/5 border border-white/10 text-white font-semibold py-4 rounded-xl text-md hover:bg-white/10 transition-all flex justify-center items-center gap-2 text-center"
                      >
                         <Zap className="w-5 h-5 text-yellow-400" />
                         Coba Free Trial (Gratis)
                      </a>
                    </div>
                  </form>
                </div>
              </div>

              {/* Right Side Info Bento Box */}
              <div className="col-span-12 md:col-span-5 glass rounded-3xl p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-[#00e5ff]" />
                    Akses Internet Aman
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-6">
                    Akses jaringan berkecepatan tinggi hingga <strong className="text-white">5Mbps</strong> menggunakan sistem voucher Ikhwanudin .NET. Harap pastikan kode yang Anda masukkan sudah benar.
                  </p>
                  
                  <div className="p-5 rounded-xl bg-black/40 border border-dashed border-gray-700">
                    <p className="text-[10px] text-gray-500 uppercase font-bold mb-2">Bantuan Layanan</p>
                    <button 
                      onClick={() => setView('pricing')}
                      className="text-sm text-[#00e5ff] hover:text-white transition-colors inline-flex items-center gap-2 font-bold w-full p-2 bg-[#00e5ff]/10 rounded-lg justify-center group"
                    >
                      <CreditCard className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      Lihat Daftar Paket & Harga
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'status' && (
            <motion.div key="status" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className="col-span-12 grid grid-cols-1 md:grid-cols-12 gap-4">
              
              {/* Left Overview Side (Status) */}
              <div className="col-span-12 md:col-span-4 glass rounded-3xl p-8 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-[#00e5ff]/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,229,255,0.2)]">
                  <CheckCircle2 className="w-10 h-10 text-[#00e5ff]" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">Berhasil Terhubung</h2>
                <p className="text-sm text-green-400 font-mono font-bold tracking-widest uppercase mb-8">Status: Online</p>
                
                <form action="$(link-logout)" method="post" className="w-full">
                  <input type="hidden" name="erase-cookie" value="on" />
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 hover:shadow-[0_0_15px_rgba(239,68,68,0.2)] rounded-xl py-4 font-bold transition-all uppercase tracking-widest text-sm"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>DISCONNECT</span>
                  </button>
                </form>
              </div>

              {/* Right Stats Detailed grid (Bento Sub-boxes) */}
              <div className="col-span-12 md:col-span-8 grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1 glass rounded-2xl p-6 flex flex-col justify-center neo-border">
                  <p className="text-gray-400 uppercase text-[10px] font-bold mb-2 flex items-center gap-2">
                    <Globe className="w-3 h-3"/> Alamat IP Anda
                  </p>
                  <p className="text-white font-mono text-xl">$(ip)</p>
                </div>
                <div className="col-span-2 sm:col-span-1 glass rounded-2xl p-6 flex flex-col justify-center neo-border">
                  <p className="text-gray-400 uppercase text-[10px] font-bold mb-2 flex items-center gap-2">
                    <Router className="w-3 h-3"/> MAC Address
                  </p>
                  <p className="text-white font-mono text-lg">$(mac)</p>
                </div>
                <div className="col-span-2 sm:col-span-1 glass rounded-2xl p-6 flex flex-col justify-center border-l-4 border-purple-500">
                  <p className="text-gray-400 uppercase text-[10px] font-bold mb-2 flex items-center gap-2">
                    <Clock className="w-3 h-3"/> Sisa Waktu
                  </p>
                  <p className="text-white font-mono text-2xl text-purple-400">$(session-time-left)</p>
                </div>
                <div className="col-span-2 sm:col-span-1 glass rounded-2xl p-6 flex flex-col justify-center border-l-4 border-green-500">
                  <p className="text-gray-400 uppercase text-[10px] font-bold mb-2 flex items-center gap-2">
                    <Activity className="w-3 h-3"/> Pemakaian Data
                  </p>
                  <p className="text-white font-mono text-2xl text-green-400">
                    $(bytes-out-nice) <span className="text-gray-500 text-sm">/ $(bytes-in-nice)</span>
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'error' && (
            <motion.div key="error" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className="col-span-12 glass rounded-3xl p-8 border border-red-500/30 flex flex-col items-center justify-center text-center py-20 relative overflow-hidden">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-500/5 rounded-full blur-[80px] pointer-events-none" />
               <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mb-6 z-10 relative">
                  <AlertCircle className="w-10 h-10 text-red-500" />
               </div>
               <h2 className="text-3xl font-bold text-white mb-3 z-10 relative">Login Gagal</h2>
               <p className="text-base text-gray-400 max-w-md mx-auto mb-8 z-10 relative">
                  {errorMessage || '$(error)'}
               </p>
               <button
                  onClick={() => setView('login')}
                  className="z-10 relative flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white rounded-xl py-4 px-8 font-bold transition-all uppercase tracking-widest text-sm"
               >
                  <ChevronLeft className="w-5 h-5" />
                  <span>Kembali</span>
               </button>
            </motion.div>
          )}

          {view === 'expired' && (
            <motion.div key="expired" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className="col-span-12 grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="col-span-12 md:col-span-7 glass rounded-3xl p-8 md:p-12 border border-yellow-500/30 flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mb-6 z-10">
                  <Clock className="w-10 h-10 text-yellow-500" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-3 z-10">Waktu Habis</h2>
                <p className="text-base text-gray-400 z-10 max-w-md mx-auto">
                  Masa aktif voucher Anda telah berakhir. Sesi internet Anda saat ini dihentikan sementara.
                </p>
              </div>
              
              <div className="col-span-12 md:col-span-5 glass rounded-3xl p-8 flex flex-col justify-center">
                 <h3 className="text-xl font-bold text-white mb-6">Tindakan Selanjutnya</h3>
                 <div className="grid gap-4 w-full">
                  <button
                    onClick={() => setView('pricing')}
                    className="w-full flex items-center justify-center gap-2 neon-button !py-4 text-sm"
                  >
                    <CreditCard className="w-5 h-5" />
                    <span>Beli Paket Baru</span>
                  </button>
                  <button
                    onClick={() => setView('login')}
                    className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white rounded-xl py-4 font-bold transition-all uppercase tracking-widest text-sm"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    <span>Kembali ke Login</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'pricing' && (
            <motion.div key="pricing" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className="col-span-12 glass rounded-3xl p-8 flex flex-col">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 pb-4 border-b border-white/10 gap-4">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setView('login')}
                    className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-all flex-shrink-0"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <CreditCard className="w-6 h-6 text-[#00e5ff] hidden sm:block" /> Daftar Paket Khusus
                  </h3>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 flex-1">
                
                {/* 5rb / 1 Hari */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between glow-hover transition-all group cursor-pointer" onClick={() => setView('login')}>
                  <div className="neo-border pl-4 mb-8">
                    <p className="text-white font-bold text-lg group-hover:text-[#00e5ff] transition-colors">PAKET HARIAN</p>
                    <p className="text-sm text-gray-500">Aktif 24 Jam</p>
                  </div>
                  <div>
                    <p className="text-white font-bold text-3xl mb-1 group-hover:scale-[1.02] transition-transform origin-left">Rp 5.000</p>
                    <p className="text-gray-500 text-[10px] font-mono uppercase tracking-widest">Speed up to 5Mbps</p>
                  </div>
                </div>

                {/* 20rb / 7 Hari */}
                <div className="p-6 rounded-2xl bg-[#00e5ff]/10 border border-[#00e5ff]/30 flex flex-col justify-between glow-hover transition-all group relative overflow-hidden cursor-pointer" onClick={() => setView('login')}>
                  <div className="absolute top-0 right-0 bg-[#00e5ff] text-black text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-widest">Terpopuler</div>
                  <div className="neo-border border-l-4 border-[#00e5ff] pl-4 mb-8">
                    <p className="text-white font-bold text-lg group-hover:text-[#00e5ff] transition-colors">PAKET MINGGUAN</p>
                    <p className="text-sm text-gray-400">Aktif 7 Hari</p>
                  </div>
                  <div>
                    <p className="text-[#00e5ff] font-bold text-3xl mb-1 group-hover:scale-[1.02] transition-transform origin-left">Rp 20.000</p>
                    <p className="text-[#00e5ff]/70 text-[10px] font-mono uppercase tracking-widest">Speed up to 5Mbps</p>
                  </div>
                </div>

                {/* 50rb / 30 Hari */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between glow-hover transition-all group cursor-pointer" onClick={() => setView('login')}>
                  <div className="neo-border border-l-4 border-purple-500 pl-4 mb-8">
                    <p className="text-white font-bold text-lg group-hover:text-purple-400 transition-colors">PAKET BULANAN</p>
                    <p className="text-sm text-gray-500">Aktif 30 Hari</p>
                  </div>
                  <div>
                    <p className="text-purple-400 font-bold text-3xl mb-1 group-hover:scale-[1.02] transition-transform origin-left">Rp 50.000</p>
                    <p className="text-purple-400/50 text-[10px] font-mono uppercase tracking-widest">Speed up to 5Mbps</p>
                  </div>
                </div>

              </div>

              <div className="mt-6 p-5 md:p-6 rounded-2xl bg-black/40 border border-dashed border-gray-700 flex flex-col md:flex-row justify-between items-center gap-5">
                <div className="text-center md:text-left">
                  <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Bantuan & Cara Pembayaran</p>
                  <p className="text-xs text-gray-300 max-w-md">Tersedia pembayaran Cash, Transfer Bank, atau E-Wallet (<span className="text-[#00e5ff] font-semibold">DANA</span>). Silakan hubungi admin di bawah ini.</p>
                </div>
                <a href="https://wa.me/6281279218488" target="_blank" rel="noreferrer" className="bg-[#25D366]/20 text-[#25D366] hover:bg-[#25D366]/30 px-5 py-3 rounded-xl font-bold border border-[#25D366]/30 text-sm whitespace-nowrap shadow-[0_0_15px_rgba(37,211,102,0.1)] transition-colors flex items-center gap-2">
                  Hubungi Admin WA (0812-7921-8488)
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Block : Always visible */}
        <div className="col-span-12 glass rounded-2xl flex flex-col md:flex-row items-center px-6 md:px-8 py-5 justify-between text-[10px] sm:text-[11px] font-medium text-gray-500 gap-4 mt-2">
          <div className="flex gap-4 sm:gap-8 flex-wrap justify-center uppercase tracking-wider">
            <span className="hover:text-[#00e5ff] cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-[#00e5ff] cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-[#00e5ff] cursor-pointer transition-colors">Help Center</span>
          </div>
          <div className="text-center">&copy; {new Date().getFullYear()} Ikhwanudin .NET - High Speed Wireless Network</div>
          <div className="flex items-center gap-2 font-bold bg-green-500/10 text-green-500 px-3 py-1.5 rounded-md border border-green-500/20">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div> SISTEM BERJALAN NORMAL
          </div>
        </div>

      </main>
    </div>
  );
}
