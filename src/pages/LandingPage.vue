<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { ChevronLeft, ChevronRight, ArrowRight, Play, Newspaper, Calendar, MapPin, Users, Activity, Target, ShieldCheck, Zap, BookOpen, Heart, Globe, TrendingUp, Award, ArrowUpRight, Check, Search, Sparkles, X, Shield } from 'lucide-vue-next'

const currentSlide = ref(0)
const slides = [
  {
    title: "Bangun Resiliensi Mental Anda.<br/><span class='text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-green-400'>Semua Dalam Satu Platform.</span>",
    desc: "Mengintegrasikan pemindaian biometrik kecerdasan buatan dengan kedalaman bimbingan spiritual Al-Qur'an secara terpadu untuk generasi penerus bangsa.",
    img: "https://images.unsplash.com/photo-1594980596870-8caa52cdfaeb?q=80&w=2000&auto=format&fit=crop",
    cta: "Inisiasi Deteksi AI",
    link: "/mood"
  },
  {
    title: "Digitalisasi Refleksi<br/><span class='text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-green-400'>Untuk Masa Depan.</span>",
    desc: "Transformasi kesehatan mental mahasiswa melalui pendekatan AI dan bimbingan Qur'ani yang terintegrasi secara seamless dalam keseharian.",
    img: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2000&auto=format&fit=crop",
    cta: "Kunjungi Dashboard",
    link: "/dashboard"
  }
]

let slideInterval;
onMounted(() => {
  slideInterval = setInterval(() => {
    nextSlide()
  }, 6000)
})

onUnmounted(() => {
  clearInterval(slideInterval)
})

const nextSlide = () => { currentSlide.value = (currentSlide.value + 1) % slides.length }
const prevSlide = () => { currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length }

// Interactive Quranic Finder Widget State
const searchQuery = ref('')
const searchResult = ref(null)
const performSearch = () => {
  if (!searchQuery.value) return
  const q = searchQuery.value.toLowerCase()
  if (q.includes('sabar') || q.includes('sulit') || q.includes('ujian') || q.includes('cobaan')) {
    searchResult.value = {
      verse: "QS. Al-Baqarah : 153",
      arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
      translation: "Wahai orang-orang yang beriman! Mohonlah pertolongan (kepada Allah) dengan sabar dan salat. Sungguh, Allah beserta orang-orang yang sabar."
    }
  } else if (q.includes('sedih') || q.includes('cemas') || q.includes('khawatir') || q.includes('takut')) {
    searchResult.value = {
      verse: "QS. At-Tawbah : 40",
      arabic: "لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا",
      translation: "Janganlah engkau bersedih, sesungguhnya Allah bersama kita."
    }
  } else if (q.includes('syukur') || q.includes('nikmat') || q.includes('terima kasih')) {
    searchResult.value = {
      verse: "QS. Ibrahim : 7",
      arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
      translation: "Sesungguhnya jika kamu bersyukur, niscaya Aku akan menambah (nikmat) kepadamu."
    }
  } else {
    searchResult.value = {
      verse: "QS. Al-Insyirah : 6",
      arabic: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
      translation: "Sesungguhnya beserta kesulitan itu ada kemudahan."
    }
  }
}

const clearSearch = () => {
  searchQuery.value = ''
  searchResult.value = null
}

const tilt1 = ref({ x: 0, y: 0 })
const tilt2 = ref({ x: 0, y: 0 })
const tilt3 = ref({ x: 0, y: 0 })

const handleTilt = (e, index) => {
  const card = e.currentTarget
  const rect = card.getBoundingClientRect()
  const x = e.clientX - rect.left - rect.width / 2
  const y = e.clientY - rect.top - rect.height / 2
  const maxTilt = 12
  const tX = -(y / (rect.height / 2)) * maxTilt
  const tY = (x / (rect.width / 2)) * maxTilt
  if (index === 1) tilt1.value = { x: tX, y: tY }
  if (index === 2) tilt2.value = { x: tX, y: tY }
  if (index === 3) tilt3.value = { x: tX, y: tY }
}

const resetTilt = (index) => {
  if (index === 1) tilt1.value = { x: 0, y: 0 }
  if (index === 2) tilt2.value = { x: 0, y: 0 }
  if (index === 3) tilt3.value = { x: 0, y: 0 }
}

const svcTilts = ref([
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 }
])

const handleSvcTilt = (e, i) => {
  const card = e.currentTarget
  const rect = card.getBoundingClientRect()
  const x = e.clientX - rect.left - rect.width / 2
  const y = e.clientY - rect.top - rect.height / 2
  const maxTilt = 12
  const tX = -(y / (rect.height / 2)) * maxTilt
  const tY = (x / (rect.width / 2)) * maxTilt
  svcTilts.value[i] = { x: tX, y: tY }
}

const resetSvcTilt = (i) => {
  svcTilts.value[i] = { x: 0, y: 0 }
}

const pkgTilts = ref([
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 }
])

const handlePkgTilt = (e, i) => {
  const card = e.currentTarget
  const rect = card.getBoundingClientRect()
  const x = e.clientX - rect.left - rect.width / 2
  const y = e.clientY - rect.top - rect.height / 2
  const maxTilt = 10
  const tX = -(y / (rect.height / 2)) * maxTilt
  const tY = (x / (rect.width / 2)) * maxTilt
  pkgTilts.value[i] = { x: tX, y: tY }
}

const resetPkgTilt = (i) => {
  pkgTilts.value[i] = { x: 0, y: 0 }
}

const tentangCards = [
  { title: "Visi & Misi", desc: "Menjadi platform utama resiliensi mahasiswa berbasis nilai Qur'ani di Indonesia.", icon: Target, link: "Lihat Detail" },
  { title: "Nilai Inti", desc: "Sabar, Syukur, Integritas, dan Aksi Nyata (SABIT).", icon: Heart, link: "Kenali Nilai Kami" },
  { title: "Struktur Organisasi", desc: "Dikelola oleh profesional, akademisi, dan pakar psikologi.", icon: Users, link: "Lihat Struktur" },
]

const services = [
  { title: "Deteksi Mood AI", desc: "Analisis emosi real-time berbasis ekspresi wajah menggunakan teknologi pemindaian biometrik terbaru.", icon: Activity, img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600", path: "/mood" },
  { title: "Jurnal Refleksi", desc: "Ruang pribadi untuk menumpahkan renungan dan hikmah dengan jaminan keamanan data tingkat tinggi.", icon: Newspaper, img: "https://images.unsplash.com/photo-1455390582262-044cdead2708?q=80&w=600", path: "/journal" },
  { title: "Gamifikasi Resiliensi", desc: "Sistem pencapaian dan leaderboard nasional untuk motivasi berkelanjutan dalam berbuat kebaikan.", icon: Award, img: "https://images.unsplash.com/photo-1553484771-371a605b060b?q=80&w=600", path: "/gamifikasi" },
]

const news = [
  { date: "15 MEI 2026", title: "JAGUAR Meraih Penghargaan Inovasi Digital Tingkat Nasional 2026", category: "PENGUMUMAN", img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800" },
  { date: "12 MEI 2026", title: "Workshop Akbar: Membangun Resiliensi Mental di Era Gen Z", category: "ACARA", img: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=400" },
  { date: "10 MEI 2026", title: "Kerjasama Strategis JAGUAR dengan 100 Universitas Negeri dan Swasta", category: "BERITA", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=400" },
]

const statsRibbon = [
  { value: "14.2K+", label: "Mahasiswa Aktif", desc: "Terhubung secara nasional" },
  { value: "94%", label: "Tingkat Pemulihan", desc: "Kestabilan emosional terukur" },
  { value: "3.8K+", label: "Jurnal Refleksi", desc: "Disimpan secara aman" },
  { value: "24/7", label: "Pendampingan AI", desc: "Konsultasi spiritual kapan saja" }
]

const servicePackages = [
  {
    name: "Paket Personal",
    price: "Gratis",
    desc: "Untuk mahasiswa mandiri yang ingin memulai perjalanan resiliensi mental.",
    features: [
      "Pelacakan Mood Harian (Dasar)",
      "Jurnal Refleksi Sederhana",
      "Rekomendasi 3 Ayat Qur'ani/Hari",
      "Akses Komunitas Publik"
    ],
    cta: "Mulai Gratis",
    popular: false
  },
  {
    name: "Paket Akademisi",
    price: "Kontrak Kampus",
    desc: "Pilihan terbaik untuk civitas akademika dan integrasi sistem kampus.",
    features: [
      "Pelacakan Mood AI (Lanjutan)",
      "Jurnal Terenkripsi AES-256",
      "Rekomendasi Ayat Tematik AI",
      "Akses Forum Mahasiswa Internal",
      "Statistik Kestabilan Bulanan"
    ],
    cta: "Hubungi Kampus",
    popular: true
  },
  {
    name: "Paket Institusi",
    price: "Kustom / BUMN",
    desc: "Solusi enterprise komprehensif untuk pengawasan kesehatan mental institusional.",
    features: [
      "Semua Fitur Paket Akademisi",
      "API Integrasi Konseling Profesional",
      "Dashboard Pemantauan Admin Kampus",
      "Analisis Sentimen Kolektif (Anonim)",
      "Dukungan Konselor Siaga 24/7"
    ],
    cta: "Hubungi Kami",
    popular: false
  }
]

const csrPrograms = [
  { title: "Beasiswa Mentorship JAGUAR", subtitle: "Pendidikan", img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800" },
  { title: "Aksi Tanggap Kesehatan Mental", subtitle: "Kesehatan", img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800" },
  { title: "Digital Camp Qur'ani", subtitle: "Sosial & Budaya", img: "https://images.unsplash.com/photo-1523580494112-071d169441b8?q=80&w=800" },
]
</script>

<template>
  <div class="min-h-screen bg-slate-50/50 pt-32 md:pt-40 font-sans relative overflow-hidden">
    
    <!-- BACKGROUND DECORATIONS (Ruangguru/Dicoding Academic Style) -->
    <div class="absolute inset-0 bg-[radial-gradient(#e2e8f0_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-30 pointer-events-none -z-10"></div>
    <div class="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-float pointer-events-none -z-10"></div>
    <div class="absolute top-[30%] -right-32 w-80 h-80 bg-emerald-600/5 rounded-full blur-3xl animate-float pointer-events-none -z-10" style="animation-delay: 3s;"></div>
    
    <!-- HERO SECTION (GORIZONT DOM × PERTAMINA HYBRID) -->
    <section class="container-custom py-16 relative">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <!-- Hero Left Content -->
        <div class="lg:col-span-7 space-y-8 z-10 animate-fade-in-up">
          <span class="text-xs font-bold text-emerald-800 uppercase tracking-[0.3em] bg-emerald-50 px-4 py-2 border border-emerald-100 rounded-lg inline-block shadow-sm">
            TEKNOLOGI RESILIENSI MAHASISWA
          </span>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-black text-emerald-950 leading-[1.1] tracking-tight uppercase font-sans" v-html="slides[currentSlide].title"></h1>
          <p class="text-sm md:text-base text-gray-600 font-sans leading-relaxed max-w-xl">
            {{ slides[currentSlide].desc }}
          </p>
          <div class="flex flex-wrap gap-4 pt-2">
            <router-link :to="slides[currentSlide].link" class="btn-pertamina flex items-center gap-2 group shadow-xl">
              {{ slides[currentSlide].cta }} <ArrowRight :size="16" class="group-hover:translate-x-1.5 transition-transform" />
            </router-link>
            <a href="#about" class="btn-outline-pertamina font-sans">
              Pelajari Selengkapnya
            </a>
          </div>

          <!-- Bottom Value Badges -->
          <div class="grid grid-cols-2 gap-6 pt-8 border-t border-gray-100 max-w-md">
            <div class="flex items-center gap-3 group cursor-default">
              <div class="w-9 h-9 bg-emerald-50 text-emerald-800 flex items-center justify-center rounded-lg shadow-sm border border-emerald-100 group-hover:bg-emerald-800 group-hover:text-white transition-colors duration-300">
                <ShieldCheck :size="16" />
              </div>
              <span class="text-xs font-bold text-gray-700 font-sans">Garansi Keamanan 100%</span>
            </div>
            <div class="flex items-center gap-3 group cursor-default">
              <div class="w-9 h-9 bg-emerald-50 text-emerald-800 flex items-center justify-center rounded-lg shadow-sm border border-emerald-100 group-hover:bg-emerald-800 group-hover:text-white transition-colors duration-300">
                <Zap :size="16" />
              </div>
              <span class="text-xs font-bold text-gray-700 font-sans">Data Enkripsi AES-256</span>
            </div>
          </div>
        </div>

        <!-- Hero Right Image Cutout -->
        <div class="lg:col-span-5 relative z-10">
          <div class="relative rounded-2xl overflow-hidden aspect-[4/3] lg:aspect-[4/5] shadow-2xl border-4 border-white bg-white group">
            <img 
              :src="slides[currentSlide].img" 
              alt="Hero Image" 
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div class="absolute inset-0 bg-gradient-to-t from-emerald-950/40 via-transparent to-transparent" />
            
            <!-- Quick Slide Dot Indicators -->
            <div class="absolute bottom-6 right-6 flex gap-2 z-20">
              <button 
                v-for="(slide, idx) in slides" 
                :key="idx" 
                @click="currentSlide = idx" 
                :class="['w-2.5 h-2.5 rounded-full transition-all border border-white', currentSlide === idx ? 'bg-emerald-500 scale-120' : 'bg-white/50 hover:bg-white']"
              />
            </div>
          </div>

          <!-- Floating badge decoration -->
          <div class="absolute -top-6 -left-6 bg-white/90 backdrop-blur-md border border-gray-150 p-4 rounded-xl shadow-xl flex items-center gap-3 animate-float pointer-events-none z-20">
            <div class="w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-inner">
               <Sparkles :size="20" />
            </div>
            <div>
               <p class="text-xs font-black text-gray-900 leading-none">JAGUAR AI</p>
               <p class="text-[8px] text-gray-400 font-bold uppercase tracking-wider mt-1">Layanan Terpadu</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 2: ABOUT US & STATUS METERS (GORIZONT DOM STYLE) -->
    <section id="about" class="py-24 bg-white border-y border-gray-100 relative">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          <!-- Left/Center Title -->
          <div class="lg:col-span-5 space-y-6">
            <span class="text-xs font-bold text-emerald-700 uppercase tracking-[0.3em] font-sans">Tentang Kami</span>
            <h2 class="text-3xl md:text-4xl lg:text-5xl font-black text-emerald-950 leading-tight uppercase font-sans">
              Menciptakan Ruang Aman Untuk Berefleksi & Bertumbuh.
            </h2>
            <p class="text-sm text-gray-500 leading-relaxed font-sans">
              Kami membangun jembatan antara kebutuhan emosional mahasiswa dengan tuntunan spiritual Qur'ani untuk mencapai stabilitas hidup yang ideal.
            </p>
            <router-link to="/tentang" class="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 hover:text-emerald-950 transition-colors uppercase tracking-widest pt-2 font-sans group">
              Selengkapnya Tentang Kami <ArrowRight :size="14" class="group-hover:translate-x-1 transition-transform" />
            </router-link>
          </div>

          <!-- Right Grid of Cards & Meters -->
          <div class="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <!-- Cards Grid Column -->
            <div class="space-y-6">
              <!-- Card 1: Solid Dark Green -->
              <div 
                @mousemove="handleTilt($event, 1)" 
                @mouseleave="resetTilt(1)"
                :style="{ transform: 'perspective(1000px) rotateX(' + tilt1.x + 'deg) rotateY(' + tilt1.y + 'deg) translateZ(10px)' }"
                class="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white p-8 rounded-xl shadow-lg space-y-6 transition-all duration-300 ease-out transform-preserve-3d cursor-default"
              >
                <div class="w-12 h-12 bg-white/10 flex items-center justify-center rounded-lg text-emerald-450">
                  <Activity :size="24" />
                </div>
                <div class="space-y-2 font-sans">
                  <h4 class="text-lg font-bold uppercase tracking-tight">Deteksi Sentimen AI</h4>
                  <p class="text-xs text-emerald-100/80 leading-relaxed">Model AI canggih untuk memetakan emosi negatif dan stres mahasiswa.</p>
                </div>
              </div>

              <!-- Card 2: Light Outline Card -->
              <div 
                @mousemove="handleTilt($event, 2)" 
                @mouseleave="resetTilt(2)"
                :style="{ transform: 'perspective(1000px) rotateX(' + tilt2.x + 'deg) rotateY(' + tilt2.y + 'deg) translateZ(10px)' }"
                class="bg-white border border-gray-150 p-8 rounded-xl hover:border-emerald-500 shadow-sm space-y-6 relative overflow-hidden transition-all duration-300 ease-out transform-preserve-3d cursor-default"
              >
                <div class="w-12 h-12 bg-emerald-50 flex items-center justify-center rounded-lg text-emerald-800">
                  <BookOpen :size="24" />
                </div>
                <div class="space-y-2 font-sans">
                  <h4 class="text-lg font-bold uppercase tracking-tight text-emerald-950">Jurnal Kontemplatif</h4>
                  <p class="text-xs text-gray-500 leading-relaxed">Penyimpanan refleksi harian terenkripsi AES-256 yang aman.</p>
                </div>
              </div>
            </div>

            <!-- Column 3: The Resilience Level Indicators Widget -->
            <div 
              @mousemove="handleTilt($event, 3)" 
              @mouseleave="resetTilt(3)"
              :style="{ transform: 'perspective(1000px) rotateX(' + tilt3.x + 'deg) rotateY(' + tilt3.y + 'deg) translateZ(10px)' }"
              class="bg-white border border-gray-150 p-8 rounded-xl flex flex-col justify-between min-h-[360px] shadow-sm hover:border-emerald-500/20 transition-all duration-300 ease-out transform-preserve-3d cursor-default"
            >
              <div class="space-y-6">
                <div class="space-y-1 font-sans">
                  <span class="text-3xl font-black text-emerald-800">150+</span>
                  <h4 class="text-sm font-bold text-gray-800 uppercase tracking-wider">Ayat Rekomendasi AI</h4>
                  <p class="text-xs text-gray-400">Distribusi tingkat kestabilan emosional terukur:</p>
                </div>

                <div class="space-y-5 pt-4 font-sans">
                  <!-- Meter 1 -->
                  <div class="space-y-2">
                    <div class="flex justify-between text-xs font-bold text-gray-700">
                      <span>Dimensi Sabar</span>
                      <span class="text-emerald-800">60%</span>
                    </div>
                    <div class="flex gap-1.5 text-emerald-600 font-bold text-[14px]">
                      <span>●</span><span>●</span><span>●</span><span>●</span><span>●</span><span>●</span><span class="text-gray-200">○</span><span class="text-gray-200">○</span>
                    </div>
                  </div>

                  <!-- Meter 2 -->
                  <div class="space-y-2">
                    <div class="flex justify-between text-xs font-bold text-gray-700">
                      <span>Dimensi Syukur</span>
                      <span class="text-emerald-800">75%</span>
                    </div>
                    <div class="flex gap-1.5 text-emerald-600 font-bold text-[14px]">
                      <span>●</span><span>●</span><span>●</span><span>●</span><span>●</span><span>●</span><span>●</span><span class="text-gray-200">○</span>
                    </div>
                  </div>

                  <!-- Meter 3 -->
                  <div class="space-y-2">
                    <div class="flex justify-between text-xs font-bold text-gray-700">
                      <span>Dimensi Tenang</span>
                      <span class="text-emerald-800">50%</span>
                    </div>
                    <div class="flex gap-1.5 text-emerald-600 font-bold text-[14px]">
                      <span>●</span><span>●</span><span>●</span><span>●</span><span>●</span><span class="text-gray-200">○</span><span class="text-gray-200">○</span><span class="text-gray-200">○</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 3: KEY STATS ROW -->
    <section class="py-16 bg-white border-b border-gray-100">
      <div class="container-custom">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-gray-100">
          <div v-for="(stat, idx) in statsRibbon" :key="idx" class="text-center group cursor-default" :class="idx > 0 ? 'pl-4' : ''">
            <p class="text-4xl lg:text-5xl font-black text-emerald-800 leading-none font-sans group-hover:scale-105 transition-transform duration-300">{{ stat.value }}</p>
            <p class="text-xs font-bold text-gray-800 uppercase tracking-wider mt-3 font-sans">{{ stat.label }}</p>
            <p class="text-[11px] text-gray-400 mt-1 font-sans">{{ stat.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 4: LAYANAN UTAMA / SERVICES (Ruangguru/Dicoding Grid card-corporate style) -->
    <section class="py-24 bg-gray-50 border-b border-gray-100">
      <div class="container-custom space-y-16">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-gray-200/60 pb-10">
          <div class="lg:col-span-8 space-y-4">
            <h3 class="text-xs font-bold text-emerald-700 uppercase tracking-[0.3em] font-sans">Layanan Utama</h3>
            <h2 class="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight uppercase font-sans">
              Kami mengelola semua pilar untuk ketenangan Anda.
            </h2>
          </div>
          <div class="lg:col-span-4 lg:text-right">
            <router-link to="/dashboard" class="btn-pertamina inline-block">
              Lihat Dashboard Layanan
            </router-link>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div 
            v-for="(svc, i) in services" 
            :key="i" 
            @mousemove="handleSvcTilt($event, i)" 
            @mouseleave="resetSvcTilt(i)"
            :style="{ transform: 'perspective(1000px) rotateX(' + svcTilts[i].x + 'deg) rotateY(' + svcTilts[i].y + 'deg) translateZ(10px)' }"
            class="bg-white border border-gray-150 rounded-xl p-6 shadow-sm hover:shadow-xl hover:border-emerald-500/35 transition-all duration-300 ease-out flex flex-col justify-between min-h-[380px] relative overflow-hidden group transform-preserve-3d cursor-default"
          >
            <div>
              <div class="relative aspect-video overflow-hidden rounded-lg">
                <img :src="svc.img" :alt="svc.title" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div class="absolute top-4 left-4 bg-emerald-850 text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-widest uppercase font-sans shadow-sm">
                  Pilar {{ i + 1 }}
                </div>
              </div>
              <div class="pt-6 space-y-3">
                <h4 class="text-xl font-bold uppercase tracking-tight text-emerald-950 group-hover:text-emerald-800 transition-colors font-sans">{{ svc.title }}</h4>
                <p class="text-xs text-gray-500 leading-relaxed font-sans">{{ svc.desc }}</p>
              </div>
            </div>
            <div class="pt-6 border-t border-gray-100">
              <router-link :to="svc.path" class="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 hover:text-emerald-950 transition-colors uppercase tracking-widest w-full font-sans group/link">
                Mulai Eksplorasi <ArrowRight :size="14" class="group-hover/link:translate-x-1.5 transition-transform" />
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5: SERVICE PACKAGES / FEATURE COMPARISON (GORIZONT DOM STYLE with card-corporate) -->
    <section class="py-24 bg-white relative">
      <!-- Decorative circle backgrounds -->
      <div class="absolute top-[20%] left-10 w-96 h-96 bg-emerald-50/50 rounded-full blur-3xl pointer-events-none -z-10"></div>
      
      <div class="container-custom space-y-16">
        <div class="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-gray-100 pb-10">
          <div class="max-w-2xl space-y-4">
            <h3 class="text-xs font-bold text-emerald-700 uppercase tracking-[0.3em] font-sans">Paket Layanan</h3>
            <h2 class="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight uppercase font-sans">Pilih skema resiliensi Anda.</h2>
          </div>
          <p class="text-gray-500 max-w-sm text-sm font-sans leading-relaxed">
            Sandingkan paket lisensi resmi untuk penggunaan mahasiswa mandiri maupun lembaga universitas/BUMN.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          <div 
            v-for="(pkg, idx) in servicePackages" 
            :key="idx" 
            @mousemove="handlePkgTilt($event, idx)" 
            @mouseleave="resetPkgTilt(idx)"
            :style="{ transform: 'perspective(1000px) rotateX(' + pkgTilts[idx].x + 'deg) rotateY(' + pkgTilts[idx].y + 'deg) translateZ(10px)' }"
            :class="[
              'bg-white border rounded-xl p-8 flex flex-col justify-between transition-all duration-300 ease-out min-h-[520px] relative overflow-hidden transform-preserve-3d cursor-default shadow-md hover:shadow-2xl',
              pkg.popular ? 'border-emerald-600 ring-4 ring-emerald-500/10 scale-105 hover:-translate-y-2' : 'border-gray-250 hover:-translate-y-1'
            ]"
          >
            <!-- Popular Badge tag -->
            <div v-if="pkg.popular" class="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-600 to-green-500 text-white text-[9px] font-bold uppercase tracking-widest px-3.5 py-1 rounded-full shadow-md font-sans">
              Rekomendasi Utama
            </div>

            <div class="space-y-6">
              <div class="space-y-2">
                <h4 class="text-2xl font-bold uppercase tracking-tight text-emerald-950 font-sans">{{ pkg.name }}</h4>
                <p class="text-xs text-gray-400 font-sans leading-relaxed">{{ pkg.desc }}</p>
              </div>
              <div class="border-y border-gray-100 py-6">
                <span class="text-4xl font-black text-emerald-800 font-sans">{{ pkg.price }}</span>
              </div>
              <ul class="space-y-4">
                <li v-for="feature in pkg.features" :key="feature" class="flex items-center gap-3 text-xs text-gray-600 font-sans">
                  <Check :size="16" class="text-emerald-650 shrink-0" />
                  <span>{{ feature }}</span>
                </li>
              </ul>
            </div>

            <div class="pt-8">
              <button 
                :class="[
                  'w-full py-3.5 font-bold text-xs uppercase tracking-widest transition-colors rounded-lg shadow-sm font-sans',
                  pkg.popular ? 'bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-700 hover:to-green-600 text-white shadow-md' : 'bg-gray-100 hover:bg-emerald-800 hover:text-white text-gray-800'
                ]"
              >
                {{ pkg.cta }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 6: INTERACTIVE QURANIC FINDER (STANDALONE WIDGET BLOCK) -->
    <section class="py-24 bg-gray-50 border-t border-gray-100 relative">
      <div class="container-custom max-w-4xl mx-auto space-y-8">
        <div class="text-center space-y-4 mb-10">
          <h3 class="text-xs font-bold text-emerald-700 uppercase tracking-[0.3em] font-sans">Bimbingan AI</h3>
          <h2 class="text-3xl md:text-4xl lg:text-5xl font-black text-emerald-950 uppercase font-sans">Konsultasi & Cari Ketenangan Qur'ani</h2>
          <p class="text-sm text-gray-500 max-w-md mx-auto font-sans">Masukkan emosi atau kondisi hati Anda untuk langsung mendapatkan petunjuk ayat Al-Qur'an secara real-time.</p>
        </div>

        <div class="bg-white border border-gray-150 rounded-xl p-8 space-y-6 shadow-sm">
          <div class="flex flex-col md:flex-row gap-3">
            <div class="flex-1 flex items-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3.5 focus-within:border-emerald-500 focus-within:bg-white transition-all">
              <Search :size="18" class="text-emerald-600" />
              <input 
                type="text" 
                v-model="searchQuery" 
                @keyup.enter="performSearch"
                placeholder="Contoh: cemas, takut, sabar, syukur, kecewa, sedih" 
                class="w-full bg-transparent border-none focus:ring-0 text-sm pl-4 text-gray-800 placeholder:text-gray-400 font-sans"
              />
              <button v-if="searchQuery" @click="clearSearch" class="text-gray-400 hover:text-gray-600 pl-2">
                <X :size="16" />
              </button>
            </div>
            <button 
              @click="performSearch"
              class="px-8 py-3.5 bg-emerald-850 hover:bg-emerald-950 text-white font-bold text-xs uppercase tracking-widest rounded-lg transition-colors shadow-md font-sans"
            >
              Cari Ayat
            </button>
          </div>

          <transition name="fade">
            <div v-if="searchResult" class="bg-gradient-to-br from-emerald-950 to-emerald-900 text-white p-8 rounded-lg border border-emerald-500/20 shadow-xl relative overflow-hidden animate-fade-in-up">
              <div class="absolute -right-8 -bottom-8 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl" />
              <div class="relative z-10 space-y-4">
                <div class="flex justify-between items-center border-b border-emerald-800/60 pb-2">
                  <span class="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5 font-sans">
                    <Sparkles :size="12" /> REKOMENDASI AYAT PENEGAK JIWA
                  </span>
                  <span class="text-xs font-serif text-emerald-250">{{ searchResult.verse }}</span>
                </div>
                <p class="text-right text-2xl md:text-3xl font-serif leading-loose tracking-wide pt-4 text-emerald-100">
                  {{ searchResult.arabic }}
                </p>
                <p class="text-sm italic text-emerald-50/90 leading-relaxed font-sans border-l-2 border-emerald-400 pl-4">
                  "{{ searchResult.translation }}"
                </p>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </section>

    <!-- TRUSTED BY / PARTNER BRANDS -->
    <section class="py-16 bg-white border-b border-gray-100">
      <div class="container-custom">
        <p class="text-center text-[10px] font-bold text-emerald-850/60 uppercase tracking-[0.5em] mb-10 font-sans">Didukung & Dipercaya Oleh</p>
        <div class="flex flex-wrap justify-center gap-12 md:gap-24 items-center opacity-40 grayscale contrast-125 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
          <div v-for="n in 4" :key="n" class="flex items-center gap-2">
            <Globe :size="24" class="text-emerald-800 animate-pulse" />
            <span class="text-lg font-black text-emerald-850 tracking-tight font-sans">INSTITUSI 0{{ n }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- BERITA & KEGIATAN SECTION (Gorizont Dom × card-corporate Style) -->
    <section class="py-24 bg-white relative">
      <div class="container-custom space-y-16">
        <div class="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-gray-100 pb-10">
          <div class="max-w-2xl space-y-4">
            <h3 class="text-xs font-bold text-emerald-700 uppercase tracking-[0.3em] font-sans">Kabar Terbaru</h3>
            <h2 class="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight uppercase font-sans">Berita & Kegiatan</h2>
          </div>
          <button class="btn-outline-pertamina group font-sans">
            LIHAT SEMUA BERITA <ArrowUpRight :size="18" class="inline-block ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="(item, i) in news" :key="i" class="bg-white border border-gray-150 rounded-xl p-6 shadow-sm hover:shadow-xl hover:border-emerald-500/35 transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between min-h-[400px] relative overflow-hidden group">
            <div>
              <div class="relative aspect-video overflow-hidden rounded-lg">
                <img :src="item.img" alt="News" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div class="absolute top-4 left-4 bg-gradient-to-r from-emerald-800 to-emerald-600 text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-widest font-sans shadow-sm">
                  {{ item.category }}
                </div>
              </div>
              <div class="pt-6 space-y-4">
                <span class="text-xs font-bold text-emerald-650 tracking-widest font-sans">{{ item.date }}</span>
                <h4 class="text-xl font-bold text-emerald-950 line-clamp-2 leading-tight group-hover:text-emerald-800 transition-colors font-sans">{{ item.title }}</h4>
              </div>
            </div>
            <div class="pt-4 border-t border-gray-100">
              <div class="flex items-center gap-2 text-emerald-850 font-bold text-xs uppercase tracking-widest cursor-pointer font-sans group/btn">
                BACA SELENGKAPNYA <ArrowRight :size="14" class="group-hover/btn:translate-x-1.5 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CSR & SOSIAL SECTION -->
    <section class="py-24 bg-gray-50 border-t border-emerald-900/5">
      <div class="container-custom space-y-16">
        <div class="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-gray-200/60 pb-10">
          <div class="max-w-2xl space-y-4">
            <h3 class="text-xs font-bold text-emerald-700 uppercase tracking-[0.3em] font-sans">Manifestasi Sosial</h3>
            <h2 class="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight uppercase font-sans">Program CSR & Pemberdayaan</h2>
          </div>
          <button class="btn-outline-pertamina group font-sans">
            LIHAT SEMUA PROGRAM <ArrowUpRight :size="18" class="inline-block ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="prog in csrPrograms" :key="prog.title" class="group relative aspect-[4/5] overflow-hidden rounded-xl cursor-pointer shadow-lg hover:-translate-y-1 transition-transform duration-500">
            <img :src="prog.img" :alt="prog.title" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/45 to-transparent p-10 flex flex-col justify-end">
               <span class="text-emerald-300 text-xs font-bold tracking-widest uppercase mb-4 font-sans">{{ prog.subtitle }}</span>
               <h4 class="text-2xl font-bold text-white mb-4 leading-tight font-sans">{{ prog.title }}</h4>
               <div class="h-1 w-0 bg-emerald-400 transition-all duration-500 group-hover:w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
