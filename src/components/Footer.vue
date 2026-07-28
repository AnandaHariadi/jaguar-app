<script setup>
import { MapPin, Heart } from 'lucide-vue-next'
</script>

<template>
  <footer class="bg-[#121212] text-white pt-24 pb-24 border-t-[8px] border-emerald-800 mt-auto font-sans relative overflow-hidden">
    <!-- Footer subtle backdrop graphic -->
    <div class="absolute inset-0 bg-[radial-gradient(#e2e8f0_0.5px,transparent_0.5px)] [background-size:24px_24px] opacity-[0.02] pointer-events-none"></div>
    
    <div class="container-custom space-y-20 relative z-10">
      <!-- Top Footer Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        <!-- Corporate Info -->
        <div class="lg:col-span-2 space-y-8">
           <img src="/logo.png" alt="Logo" class="h-16 invert brightness-0" />
           <p class="text-sm text-gray-400 leading-relaxed pr-8">
             JAGUAR adalah platform Qur'anic Digital Reflective terdepan di Indonesia, berdedikasi untuk mengintegrasikan teknologi kecerdasan buatan dengan nilai-nilai spiritual Al-Qur'an guna membangun resiliensi generasi muda.
           </p>
           <div class="space-y-4">
              <div class="flex items-start gap-4">
                 <MapPin :size="20" class="text-emerald-500 shrink-0 mt-1" />
                 <p class="text-sm text-gray-300 leading-relaxed">Gedung Rektorat UPN Veteran Jawa Timur<br/>Jl. Rungkut Madya No.1, Surabaya 60294</p>
              </div>
              <div class="flex items-center gap-4">
                 <Heart :size="20" class="text-emerald-500 shrink-0" />
                 <p class="text-sm text-gray-300">CS: 135 (Layanan Hubungan Nasional 24 Jam)</p>
              </div>
           </div>
        </div>

        <!-- Links Columns -->
        <div class="space-y-6">
          <h4 class="text-xs font-bold uppercase tracking-widest text-emerald-400 border-b border-white/10 pb-4">TENTANG KAMI</h4>
          <div class="flex flex-col gap-4">
            <a href="#" class="text-xs text-gray-400 hover:text-emerald-400 transition-colors uppercase tracking-wider font-semibold">Profil Perusahaan</a>
            <a href="#" class="text-xs text-gray-400 hover:text-emerald-400 transition-colors uppercase tracking-wider font-semibold">Visi & Misi</a>
            <a href="#" class="text-xs text-gray-400 hover:text-emerald-400 transition-colors uppercase tracking-wider font-semibold">Dewan Direksi</a>
            <a href="#" class="text-xs text-gray-400 hover:text-emerald-400 transition-colors uppercase tracking-wider font-semibold">Penghargaan</a>
          </div>
        </div>
        
        <div class="space-y-6">
          <h4 class="text-xs font-bold uppercase tracking-widest text-emerald-400 border-b border-white/10 pb-4">LAYANAN DIGITAL</h4>
          <div class="flex flex-col gap-4">
            <router-link to="/mood" class="text-xs text-gray-400 hover:text-emerald-400 transition-colors uppercase tracking-wider font-semibold">Deteksi Mood AI</router-link>
            <router-link to="/journal" class="text-xs text-gray-400 hover:text-emerald-400 transition-colors uppercase tracking-wider font-semibold">Jurnal Terenkripsi</router-link>
            <router-link to="/gamifikasi" class="text-xs text-gray-400 hover:text-emerald-400 transition-colors uppercase tracking-wider font-semibold">Papan Peringkat</router-link>
            <router-link to="/komunitas" class="text-xs text-gray-400 hover:text-emerald-400 transition-colors uppercase tracking-wider font-semibold">Forum Diskusi</router-link>
          </div>
        </div>

        <div class="space-y-6">
          <h4 class="text-xs font-bold uppercase tracking-widest text-emerald-400 border-b border-white/10 pb-4">INFORMASI PUBLIK</h4>
          <div class="flex flex-col gap-4">
            <a href="#" class="text-xs text-gray-400 hover:text-emerald-400 transition-colors uppercase tracking-wider font-semibold">Laporan Tahunan</a>
            <a href="#" class="text-xs text-gray-400 hover:text-emerald-400 transition-colors uppercase tracking-wider font-semibold">Siaran Pres</a>
            <a href="#" class="text-xs text-gray-400 hover:text-emerald-400 transition-colors uppercase tracking-wider font-semibold">Karir</a>
            <a href="#" class="text-xs text-gray-400 hover:text-emerald-400 transition-colors uppercase tracking-wider font-semibold">Pengadaan</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
