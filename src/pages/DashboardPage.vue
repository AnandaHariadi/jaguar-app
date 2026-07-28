<script setup>
import { ref } from 'vue'
import { 
  User, Activity, Award, Users, Search, Bell, Zap, Sparkles, ArrowRight, BookOpen, 
  Heart, MessageCircle, Calendar, Shield, ChevronRight, TrendingUp, TrendingDown, 
  Target, CheckCircle2, Clock, MapPin, AlignLeft, BarChart2, Hash, FileText, Globe, 
  HeartPulse, ShieldAlert, Newspaper, MessageSquare, Play, PlayCircle, PauseCircle,
  HelpCircle, Sparkle, RefreshCw, Check
} from 'lucide-vue-next'

const userName = ref('Ahmad Jarwo')
const currentTab = ref('ringkasan')

const metrics = [
  { title: "Sesi Refleksi Harian", value: "128", unit: "Sesi", trend: "+12%", isUp: true, icon: Activity, color: "text-emerald-700", bg: "bg-emerald-50", desc: "Konsistensi stabil dalam 30 hari" },
  { title: "Status Node Resiliensi", value: "Elite Node", unit: "Level 8", trend: "Top 5%", isUp: true, icon: Award, color: "text-blue-750", bg: "bg-blue-50/70", desc: "Tingkat ketahanan kognitif prima" },
  { title: "Poin Kontribusi", value: "4,250", unit: "XP", trend: "+340", isUp: true, icon: Users, color: "text-amber-700", bg: "bg-amber-50/70", desc: "Aktif berkontribusi di komunitas" },
  { title: "Indeks Ketenangan", value: "92", unit: "Skor", trend: "-2%", isUp: false, icon: Heart, color: "text-rose-700", bg: "bg-rose-50/70", desc: "Sedikit fluktuasi akibat stres tugas" },
]

const recentActivities = [
  { type: "JURNAL", title: "Refleksi Sabar Pasca UTS Matematika Komputasi", time: "2 jam yang lalu", icon: BookOpen, points: "+50 XP", mood: "Lega" },
  { type: "MOOD", title: "Deteksi Biometrik: Kestabilan Optimal", time: "5 jam yang lalu", icon: Activity, points: "+10 XP", mood: "Tenang" },
  { type: "KOMUNITAS", title: "Tanggapan Solutif di Forum Resiliensi UPN", time: "1 hari yang lalu", icon: MessageCircle, points: "+5 XP", mood: "Empati" },
  { type: "PRESTASI", title: "Mendapat Lencana 'Penjaga Fajar' (Login Pagi)", time: "2 hari yang lalu", icon: Zap, points: "+100 XP", mood: "Disiplin" },
]

const academicAlerts = [
  { course: "Praktikum Pemrograman Web", type: "Tugas Besar", deadline: "Besok, 23:59 WIB", status: "Kritis", level: "Sangat Berat", color: "bg-red-50 text-red-700 border-red-200" },
  { course: "Kecerdasan Buatan (AI)", type: "Kuis Online", deadline: "18 Juli 2026", status: "Normal", level: "Ringan", color: "bg-amber-50 text-amber-700 border-amber-200" },
  { course: "Metode Penelitian", type: "Draft Proposal", deadline: "22 Juli 2026", status: "Aman", level: "Sedang", color: "bg-blue-50 text-blue-700 border-blue-200" },
]

const chartData = [65, 78, 70, 85, 92, 88, 95, 90, 85, 92, 94, 98]
const labels = ["01/05", "03/05", "05/05", "07/05", "09/05", "11/05", "13/05", "15/05", "17/05", "19/05", "21/05", "Hari Ini"]

const audioPlaying = ref(false)
const audioProgress = ref(45)

const toggleAudio = () => {
  audioPlaying.value = !audioPlaying.value
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 pt-40 pb-32 font-sans relative overflow-hidden">
    <!-- Corporate Academic Background Grid Pattern -->
    <div class="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] opacity-30 pointer-events-none -z-10"></div>
    <div class="absolute top-1/4 -left-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-float pointer-events-none -z-10"></div>
    <div class="absolute bottom-1/4 -right-40 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-float pointer-events-none -z-10" style="animation-delay: 2s;"></div>

    <div class="container-custom space-y-8">
      
      <!-- HEADER -->
      <header class="bg-white border border-gray-150 rounded-2xl p-8 shadow-sm relative overflow-hidden">
         <div class="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-800 to-green-400"></div>
         <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 relative z-10">
            <div class="flex flex-col sm:flex-row items-center gap-6">
               <div class="relative w-20 h-20 shrink-0">
                  <div class="w-full h-full rounded-2xl bg-gray-50 flex items-center justify-center overflow-hidden border border-gray-150 shadow-inner">
                     <img src="https://i.pravatar.cc/150?u=ahmad" alt="Ahmad Jarwo" class="w-full h-full object-cover" />
                  </div>
                  <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center shadow border-2 border-white">
                     <Shield :size="12" />
                  </div>
               </div>
               <div class="space-y-2 text-center sm:text-left">
                  <h2 class="text-2xl md:text-3xl font-black text-gray-900 tracking-tight uppercase">Dashboard Akun: {{ userName }}</h2>
                  <div class="flex flex-wrap justify-center sm:justify-start items-center gap-3 text-[10px] font-bold text-gray-450 uppercase tracking-wider">
                     <span class="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-100 px-3 py-1.5 rounded-lg">
                        <Calendar :size="12" /> Sabtu, 9 Mei 2026
                     </span>
                     <span class="flex items-center gap-1.5 bg-slate-50 border border-gray-200 px-3 py-1.5 rounded-lg text-emerald-700">
                        <Activity :size="12" /> Node Resiliensi Aktif
                     </span>
                     <span class="flex items-center gap-1.5 bg-slate-50 border border-gray-200 px-3 py-1.5 rounded-lg">
                        <Hash :size="12" /> UPN-2026-0042
                     </span>
                     <span class="flex items-center gap-1.5 bg-slate-50 border border-gray-200 px-3 py-1.5 rounded-lg">
                        <MapPin :size="12" /> Kampus UPN Jatim
                     </span>
                  </div>
               </div>
            </div>
            
            <div class="flex items-center gap-3 w-full lg:w-auto justify-center sm:justify-end">
               <button class="p-3 bg-white border border-gray-200 text-gray-500 hover:text-emerald-800 hover:border-emerald-500 transition-all rounded-xl relative shadow-sm">
                  <Bell :size="18" />
                  <span class="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full animate-ping"></span>
                  <span class="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full"></span>
               </button>
               <router-link to="/mood" class="btn-pertamina flex items-center gap-2">
                  <Activity :size="16" /> Pindai Wajah AI
               </router-link>
            </div>
         </div>
      </header>

      <!-- NAVIGATION TABS -->
      <div class="flex border-b border-gray-200 gap-4 overflow-x-auto pb-1">
         <button 
           @click="currentTab = 'ringkasan'" 
           :class="['px-6 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all whitespace-nowrap', currentTab === 'ringkasan' ? 'border-emerald-700 text-emerald-800' : 'border-transparent text-gray-450 hover:text-gray-700']"
         >
            Ringkasan Resiliensi
         </button>
         <button 
           @click="currentTab = 'akademik'" 
           :class="['px-6 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all whitespace-nowrap', currentTab === 'akademik' ? 'border-emerald-700 text-emerald-800' : 'border-transparent text-gray-450 hover:text-gray-700']"
         >
            Pemantauan Akademik
         </button>
         <button 
           @click="currentTab = 'spiritual'" 
           :class="['px-6 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all whitespace-nowrap', currentTab === 'spiritual' ? 'border-emerald-700 text-emerald-800' : 'border-transparent text-gray-450 hover:text-gray-700']"
         >
            Quranic Guidance
         </button>
      </div>

      <!-- TAB CONTENT: RINGKASAN -->
      <div v-if="currentTab === 'ringkasan'" class="space-y-8 animate-fade-in">
         <!-- METRICS GRID -->
         <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           <div 
             v-for="(m, i) in metrics" :key="i"
             class="bg-white border border-gray-150 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between min-h-[160px]"
           >
             <div class="space-y-2">
                <div class="flex items-center justify-between">
                   <h3 class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ m.title }}</h3>
                   <div :class="['w-10 h-10 rounded-xl flex items-center justify-center border', m.bg, m.color.replace('text-', 'border-').replace('700', '100'), m.color]">
                      <component :is="m.icon" :size="18" />
                   </div>
                </div>
                <div class="flex items-baseline gap-1.5">
                   <span class="text-3xl font-black text-gray-900 tracking-tight">{{ m.value }}</span>
                   <span class="text-[10px] font-bold text-gray-450 uppercase">{{ m.unit }}</span>
                </div>
             </div>
             <div class="flex items-center justify-between border-t border-gray-100 pt-3 mt-4 text-[10px] text-gray-400 font-bold uppercase">
                <span>{{ m.desc }}</span>
                <span :class="['font-black flex items-center gap-0.5 px-2 py-0.5 rounded-full border border-gray-150', m.isUp ? 'text-emerald-600' : 'text-rose-600']">
                   <TrendingUp v-if="m.isUp" :size="12" />
                   <TrendingDown v-else :size="12" />
                   {{ m.trend }}
                </span>
             </div>
           </div>
         </section>

         <!-- CONTENT GRID -->
         <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <!-- LEFT PANEL: CHART & STREAK -->
            <div class="lg:col-span-8 space-y-8">
               
               <!-- SVG Bar/Line Chart Container -->
               <div class="bg-white border border-gray-150 p-8 shadow-sm rounded-xl space-y-6">
                  <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-6">
                     <div class="flex items-center gap-3">
                        <div class="w-10 h-10 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-xl flex items-center justify-center">
                           <BarChart2 :size="20" class="animate-pulse" />
                        </div>
                        <div>
                           <h3 class="text-sm font-bold text-gray-900 uppercase tracking-wider">Tren Kestabilan Kognitif Harian</h3>
                           <p class="text-xs text-gray-400 mt-0.5">Analisis korelasi stres akademik dengan skor resiliensi spiritual</p>
                        </div>
                     </div>
                     <span class="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-lg uppercase tracking-wider">Akurasi AI 98.2%</span>
                  </div>

                  <div class="h-64 w-full relative pt-6">
                     <!-- Y Axis Labels -->
                     <div class="absolute left-0 top-0 h-full flex flex-col justify-between text-[10px] text-gray-400 font-bold pb-8">
                        <span>Optimal (100)</span><span>Stabil (75)</span><span>Menurun (50)</span><span>Kritis (25)</span><span>Sangat Berat (0)</span>
                     </div>
                     <!-- Graph Area -->
                     <div class="ml-24 h-full relative border-l border-b border-gray-200 flex items-end justify-between px-2 pb-0">
                        <div class="absolute inset-0 flex flex-col justify-between pt-1">
                           <div class="w-full border-t border-gray-100 border-dashed" v-for="n in 4" :key="n"></div>
                        </div>

                        <!-- Bar chart elements with gradient look -->
                        <div v-for="(val, i) in chartData" :key="i" class="relative z-10 w-full h-full flex flex-col justify-end items-center group cursor-pointer">
                           <div class="w-1/2 max-w-[24px] bg-gradient-to-t from-emerald-700/40 to-emerald-600 hover:from-emerald-800 hover:to-emerald-700 transition-all rounded-t-lg relative border-t border-emerald-500" :style="{ height: `${val}%` }">
                              <div class="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] font-bold py-1.5 px-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 shadow-md">
                                 Skor: {{ val }}%
                              </div>
                           </div>
                           <span class="absolute -bottom-6 text-[9px] text-gray-400 font-bold uppercase">{{ labels[i] }}</span>
                        </div>
                     </div>
                  </div>
               </div>

               <!-- Resilience Index Summary Box -->
               <div class="bg-white border border-gray-150 p-8 shadow-sm rounded-xl flex flex-col md:flex-row gap-8 items-center justify-between">
                  <div class="w-full md:w-1/3 flex flex-col items-center border-b md:border-b-0 md:border-r border-gray-100 pb-6 md:pb-0 md:pr-8 shrink-0">
                     <h4 class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Indeks Resiliensi Total</h4>
                     <div class="relative w-36 h-36">
                        <svg class="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                           <circle class="text-gray-100" stroke-width="8" stroke="currentColor" fill="transparent" r="40" cx="50" cy="50"/>
                           <circle class="text-emerald-700" stroke-width="8" stroke-dasharray="251.2" stroke-dashoffset="45.2" stroke-linecap="round" stroke="currentColor" fill="transparent" r="40" cx="50" cy="50"/>
                        </svg>
                        <div class="absolute inset-0 flex flex-col items-center justify-center">
                           <span class="text-3xl font-black text-gray-900 tracking-tight">82%</span>
                           <span class="text-[9px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full uppercase tracking-wider mt-1">Sangat Baik</span>
                        </div>
                     </div>
                  </div>

                  <div class="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                     <div v-for="n in 4" :key="n" class="border-l-4 border-gray-200 pl-4 hover:border-emerald-600 transition-all duration-300">
                        <span class="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{{ n==1 ? 'Resiliensi Fisik' : n==2 ? 'Resiliensi Spiritual' : n==3 ? 'Resiliensi Akademik' : 'Keterlibatan Sosial' }}</span>
                        <p class="text-xs font-bold text-gray-800 leading-tight mt-1">{{ n==1 ? 'Tidur Cukup 7.5 jam/hari' : n==2 ? 'Rutinitas Tahajjud 5x/minggu' : n==3 ? 'Penyelesaian Tugas 92%' : 'Aktif Diskusi Komunitas' }}</p>
                        <div class="flex items-center gap-2 mt-2">
                           <div class="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                              <div class="h-full bg-emerald-600" :style="{ width: `${n==1 ? 85 : n==2 ? 90 : n==3 ? 92 : 78}%` }"></div>
                           </div>
                           <span class="text-[9px] font-bold text-gray-400">{{ n==1 ? 85 : n==2 ? 90 : n==3 ? 92 : 78 }}%</span>
                        </div>
                     </div>
                  </div>
               </div>

            </div>

            <!-- RIGHT PANEL: INSIGHTS & TASKS -->
            <div class="lg:col-span-4 space-y-8">
               
               <!-- AI Recommendations -->
               <section class="bg-white border border-gray-150 p-6 rounded-xl shadow-sm flex flex-col">
                  <div class="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                     <div class="flex items-center gap-2">
                        <Sparkles :size="16" class="text-emerald-700" />
                        <h3 class="text-xs font-bold text-gray-900 uppercase tracking-wider font-sans">Insight & Saran AI</h3>
                     </div>
                     <span class="text-[8px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full uppercase tracking-wider">Real-time</span>
                  </div>
                  <div class="space-y-4">
                     <div v-for="(insight, idx) in aiInsights" :key="idx" class="p-4 bg-gray-50 border-l-4 border-emerald-600 rounded-r-lg hover:bg-gray-100 transition-colors">
                        <h4 class="text-xs font-bold text-gray-800 font-sans">{{ insight.title }}</h4>
                        <p class="text-[11px] text-gray-500 leading-relaxed font-sans mt-1">{{ insight.desc }}</p>
                     </div>
                  </div>
               </section>

               <!-- Daily Checklist -->
               <section class="bg-white border border-gray-150 p-6 rounded-xl shadow-sm">
                  <div class="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                     <div class="flex items-center gap-2">
                        <Target :size="16" class="text-emerald-700" />
                        <h3 class="text-xs font-bold text-gray-900 uppercase tracking-wider font-sans">Misi Harian</h3>
                     </div>
                     <span class="text-[9px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 border border-emerald-100 rounded-full uppercase">2/5 Selesai</span>
                  </div>
                  <div class="space-y-3">
                     <div v-for="(t, idx) in dailyTasks" :key="idx" class="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-xl hover:border-emerald-500 transition-all cursor-pointer">
                        <div :class="['w-5 h-5 rounded-full flex items-center justify-center border shrink-0', t.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300 text-transparent']">
                           <Check :size="12" />
                        </div>
                        <div class="font-sans">
                           <h4 :class="['text-xs font-bold', t.done ? 'text-gray-400 line-through font-normal' : 'text-gray-700']">{{ t.title }}</h4>
                           <p class="text-[9px] text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1 mt-0.5"><Clock :size="10" /> {{ t.time }}</p>
                        </div>
                     </div>
                  </div>
               </section>

            </div>
         </div>
      </div>

      <!-- TAB CONTENT: AKADEMIK -->
      <div v-if="currentTab === 'akademik'" class="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
         <!-- LEFT: ACADEMIC CALENDAR & ALERTS -->
         <div class="lg:col-span-8 space-y-8">
            <section class="bg-white border border-gray-150 p-8 shadow-sm rounded-xl">
               <h3 class="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-4 mb-6">Deteksi Beban Kuliah & Deadline Terdekat</h3>
               <div class="space-y-4">
                  <div v-for="alert in academicAlerts" :key="alert.course" class="p-6 border rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-sm transition-shadow">
                     <div class="space-y-1 font-sans">
                        <span class="text-[9px] font-bold uppercase tracking-wider text-emerald-850 px-2 py-0.5 bg-emerald-50 rounded-full border border-emerald-100">{{ alert.course }}</span>
                        <h4 class="text-base font-bold text-gray-800 mt-1">{{ alert.type }}</h4>
                        <p class="text-xs text-gray-400 font-bold flex items-center gap-1.5 mt-1"><Clock :size="12" /> Batas Pengumpulan: {{ alert.deadline }}</p>
                     </div>
                     <div class="flex items-center gap-4 shrink-0">
                        <div class="text-right font-sans">
                           <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Tingkat Stress</p>
                           <p :class="['text-xs font-bold uppercase tracking-wider mt-0.5', alert.status === 'Kritis' ? 'text-rose-600' : 'text-emerald-700']">{{ alert.level }}</p>
                        </div>
                        <div class="w-2.5 h-2.5 rounded-full" :class="alert.status === 'Kritis' ? 'bg-rose-500 animate-ping' : alert.status === 'Normal' ? 'bg-amber-400' : 'bg-emerald-500'"></div>
                     </div>
                  </div>
               </div>
            </section>
         </div>

         <!-- RIGHT: WORKLOAD OPTIMIZER AI -->
         <div class="lg:col-span-4 space-y-6">
            <section class="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white p-8 rounded-xl relative overflow-hidden shadow-lg">
               <div class="absolute inset-0 bg-[radial-gradient(#e2e8f0_0.5px,transparent_0.5px)] [background-size:16px_16px] opacity-10 pointer-events-none"></div>
               <div class="relative z-10 space-y-6 font-sans">
                  <div class="flex items-center gap-2 border-b border-white/10 pb-4">
                     <ShieldAlert :size="20" class="text-emerald-400" />
                     <h3 class="text-xs font-bold uppercase tracking-widest text-emerald-200">AI Workload Optimizer</h3>
                  </div>
                  <p class="text-xs leading-relaxed opacity-90">Sistem mendeteksi jadwal UTS menumpuk pada pekan depan. Direkomendasikan melakukan pembagian pengerjaan tugas besar Praktikum Web sebanyak 2 jam per hari di pagi hari.</p>
                  <div class="bg-white/10 p-4 border border-white/10 rounded-lg">
                     <p class="text-[9px] font-bold text-emerald-300 uppercase tracking-widest">Saran Resiliensi</p>
                     <p class="text-xs italic text-emerald-50 mt-1">"Bekerjalah dengan perencanaan yang rapi, dan istirahatlah secara berkala untuk menjaga kestabilan biometrik kognitif Anda."</p>
                  </div>
               </div>
            </section>
         </div>
      </div>

      <!-- TAB CONTENT: SPIRITUAL -->
      <div v-if="currentTab === 'spiritual'" class="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
         <!-- LEFT: HIGHEST COMPATIBLE VERSES -->
         <div class="lg:col-span-8 space-y-8">
            <section class="bg-white border border-gray-150 p-8 shadow-sm rounded-xl space-y-6">
               <div class="flex justify-between items-center border-b border-gray-100 pb-4">
                  <h3 class="text-sm font-bold text-gray-900 uppercase tracking-wider">Quranic Audio & Tafsir Harian</h3>
                  <span class="text-[9px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full uppercase">Relevansi 98%</span>
               </div>
               
               <div class="bg-gray-50 border border-gray-150 p-8 rounded-xl text-center space-y-6 relative overflow-hidden">
                  <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">QS. AL-BAQARAH : 286</span>
                  
                  <p class="text-3xl font-serif text-emerald-950 leading-loose text-center tracking-wide">
                     لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا
                  </p>
                  
                  <p class="text-sm italic text-gray-650 leading-relaxed max-w-xl mx-auto font-sans">
                     "Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya."
                  </p>

                  <!-- Audio control simulator -->
                  <div class="pt-4 flex flex-col items-center space-y-2">
                     <div class="flex items-center gap-4 justify-center">
                        <button @click="toggleAudio" class="text-emerald-800 hover:text-emerald-950 transition-colors">
                           <component :is="audioPlaying ? PauseCircle : PlayCircle" :size="48" />
                        </button>
                        <div class="text-left font-sans">
                           <p class="text-xs font-bold text-gray-800 leading-none">Murottal Al-Baqarah: 286</p>
                           <p class="text-[9px] text-gray-400 uppercase font-bold tracking-wider mt-1">Syaikh Mishary Rashid Alafasy</p>
                        </div>
                     </div>
                     <!-- Audio progress bar -->
                     <div class="w-64 h-1.5 bg-gray-200 rounded-full overflow-hidden relative cursor-pointer mt-2">
                        <div class="h-full bg-emerald-600" :style="{ width: `${audioProgress}%` }"></div>
                     </div>
                  </div>
               </div>
            </section>
         </div>

         <!-- RIGHT: SPIRITUAL CALENDAR -->
         <div class="lg:col-span-4 space-y-8">
            <section class="bg-white border border-gray-150 p-6 rounded-xl shadow-sm">
               <h3 class="text-xs font-bold text-gray-800 uppercase tracking-wider border-b border-gray-100 pb-3 mb-4">Statistik Amalan Penguat Jiwa</h3>
               <div class="space-y-4">
                  <div v-for="n in 3" :key="n" class="p-3 bg-gray-50 border border-gray-150 rounded-xl flex justify-between items-center font-sans">
                     <div class="space-y-1">
                        <h4 class="text-xs font-bold text-gray-700">{{ n==1 ? 'Tahajjud Beruntun' : n==2 ? 'Murottal Al-Quran' : 'Dzikir Pagi/Petang' }}</h4>
                        <p class="text-[9px] text-gray-400 font-bold uppercase tracking-wider">{{ n==1 ? '5 Hari Aktif' : n==2 ? '30 Menit/Hari' : 'Rutinitas Teratur' }}</p>
                     </div>
                     <span class="text-xs font-black text-emerald-850">+{{ n*15 + 10 }} XP</span>
                  </div>
               </div>
            </section>
         </div>
      </div>

      <!-- RECENT ACTIVITIES & LOGS -->
      <div class="grid grid-cols-1 xl:grid-cols-2 gap-8">
         
         <!-- Recent Activities -->
         <section class="bg-white border border-gray-150 p-8 shadow-sm rounded-xl flex flex-col">
            <div class="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
               <h3 class="text-xs font-bold text-gray-900 uppercase tracking-wider font-sans">Aktivitas Penggunaan Platform</h3>
               <button class="text-[10px] font-bold text-emerald-800 hover:underline uppercase font-sans">Lihat Riwayat</button>
            </div>
            <div class="space-y-4">
               <div v-for="(act, i) in recentActivities" :key="i" class="flex justify-between items-center bg-gray-50 p-4 border border-gray-150 rounded-xl hover:border-emerald-500/25 transition-all cursor-default">
                  <div class="flex items-center gap-4">
                     <div class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-800">
                        <component :is="act.icon" :size="18" />
                     </div>
                     <div class="font-sans">
                        <h4 class="text-xs font-bold text-gray-800 leading-tight">{{ act.title }}</h4>
                        <p class="text-[9px] text-gray-450 font-bold uppercase tracking-wider mt-1">{{ act.type }} • {{ act.time }} • Kondisi: {{ act.mood }}</p>
                     </div>
                  </div>
                  <span class="text-xs font-black text-emerald-750 font-sans shrink-0">{{ act.points }}</span>
               </div>
            </div>
         </section>

         <!-- Biometrics & Security System Logs -->
         <section class="bg-white border border-gray-150 p-8 shadow-sm rounded-xl">
            <h3 class="text-xs font-bold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-4 mb-6 font-sans">Log Transparansi Keamanan Node</h3>
            <div class="space-y-4">
               <div v-for="(log, i) in logHistory" :key="i" class="flex flex-col gap-2 p-4 bg-gray-55 border border-gray-200/60 rounded-xl text-[10px] font-semibold text-gray-650 hover:bg-gray-100 transition-colors">
                  <div class="flex justify-between items-center">
                     <span class="text-gray-900 font-bold font-sans">{{ log.action }}</span>
                     <span class="text-emerald-800 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">{{ log.result }}</span>
                  </div>
                  <div class="flex justify-between text-gray-400 font-bold font-sans">
                     <span>{{ log.date }} • {{ log.time }}</span>
                     <span>IP: {{ log.ip }}</span>
                  </div>
               </div>
            </div>
         </section>

      </div>

    </div>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
