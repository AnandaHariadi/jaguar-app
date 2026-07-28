<script setup>
import { ref, computed } from 'vue'
import { 
  PenTool, FileDown, Calendar, Type, Clock, Lock, Sparkles, BookOpen, 
  Activity, ShieldCheck, BarChart3, AlertCircle, Maximize2, Hash, 
  SlidersHorizontal, Heart, Sparkle, Tag, HelpCircle
} from 'lucide-vue-next'

const title = ref('')
const content = ref('')
const wordCount = ref(0)
const charCount = ref(0)
const readingTime = computed(() => Math.max(1, Math.ceil(wordCount.value / 200)))

const updateCount = () => {
  wordCount.value = content.value.trim().split(/\s+/).filter(Boolean).length
  charCount.value = content.value.length
}

const sentimentScore = computed(() => {
  if (wordCount.value === 0) return 0
  return Math.min(Math.floor((wordCount.value / 80) * 100), 98)
})

const detectedDistortions = computed(() => {
  const list = []
  const text = content.value.toLowerCase()
  if (text.includes('selalu') || text.includes('pasti') || text.includes('tidak pernah')) {
    list.push({ title: "Overgeneralisasi", desc: "Menarik kesimpulan umum berdasarkan satu kejadian negatif tunggal." })
  }
  if (text.includes('hancur') || text.includes('gagal total') || text.includes('tidak sanggup')) {
    list.push({ title: "Katastrofisasi", desc: "Mengasumsikan skenario terburuk akan terjadi tanpa dasar objektif." })
  }
  if (text.includes('salah saya') || text.includes('karena aku')) {
    list.push({ title: "Personalisasi berlebih", desc: "Menyalahkan diri sendiri atas kejadian di luar kendali Anda." })
  }
  return list
})

const previousEntries = [
  { title: "Refleksi Sabar Pasca UTS Matematika Komputasi", date: "9 MEI 2026", time: "14:30", mood: "Kelelahan", length: "450 Kata", sentiment: 82, tags: ["Sabar", "Akademik"] },
  { title: "Ketenangan di Tengah Hiruk Pikuk Organisasi Kampus", date: "8 MEI 2026", time: "20:15", mood: "Tenang", length: "320 Kata", sentiment: 95, tags: ["Syukur"] },
  { title: "Mengatasi Prokrastinasi Skripsi & Rasa Malas", date: "6 MEI 2026", time: "09:00", mood: "Cemas", length: "600 Kata", sentiment: 45, tags: ["Skripsi", "Tawakkal"] },
  { title: "Syukur atas Kesehatan & Kemudahan Studi", date: "4 MEI 2026", time: "18:45", mood: "Bahagia", length: "250 Kata", sentiment: 88, tags: ["Kesehatan"] },
]

const tagCloud = [
  { text: "Sabar", weight: "text-lg", color: "text-emerald-700" },
  { text: "Skripsi", weight: "text-2xl font-bold", color: "text-emerald-800" },
  { text: "Syukur", weight: "text-sm", color: "text-emerald-500" },
  { text: "Tawakkal", weight: "text-xl font-bold", color: "text-emerald-600" },
  { text: "Keluarga", weight: "text-xs", color: "text-gray-400" },
  { text: "Organisasi", weight: "text-md", color: "text-gray-600" },
  { text: "Lelah", weight: "text-sm", color: "text-amber-600" },
  { text: "Fokus", weight: "text-lg font-bold", color: "text-emerald-600" },
]

const radarStats = [
  { label: "Positivitas", val: 85 },
  { label: "Kedalaman", val: 70 },
  { label: "Spiritualitas", val: 90 },
  { label: "Kejujuran", val: 95 },
  { label: "Solutif", val: 60 }
]
</script>

<template>
  <div class="min-h-screen bg-slate-50 pt-40 pb-32 font-sans relative overflow-hidden">
    <!-- Academic background graphics -->
    <div class="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] opacity-35 pointer-events-none -z-10"></div>
    <div class="absolute top-20 -right-20 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl animate-float pointer-events-none -z-10"></div>

    <div class="container-custom flex flex-col xl:flex-row gap-8">
      
      <!-- MAIN EDITOR WORKSPACE -->
      <main class="flex-1 space-y-6">
         <div class="bg-white border border-gray-150 shadow-sm p-8 md:p-12 flex flex-col relative h-[720px] rounded-xl">
            <header class="space-y-6 border-b border-gray-100 pb-6">
               <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 font-sans">
                  <div class="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 border border-emerald-100 rounded-full">
                     <ShieldCheck :size="16" /> Node Jurnal Tersertifikasi (AES-256)
                  </div>
                  <div class="flex items-center gap-6">
                     <div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                        <Lock :size="14" class="text-amber-500" /> AUTO-SAVE AKTIF (5s)
                     </div>
                     <button class="text-gray-500 hover:text-emerald-800 transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest border border-gray-200 px-3 py-1.5 rounded-lg bg-gray-55">
                        <FileDown :size="14" /> Ekspor PDF
                     </button>
                  </div>
               </div>
               
               <div class="space-y-4">
                  <input 
                     type="text" 
                     v-model="title"
                     placeholder="Judul Renungan Jurnal Anda..."
                     class="w-full text-2xl md:text-3xl font-black bg-transparent border-none focus:ring-0 text-gray-900 placeholder:text-gray-200 px-0 uppercase tracking-tight font-sans outline-none"
                  />
                  <div class="flex flex-wrap items-center gap-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider font-sans">
                     <div class="flex items-center gap-1.5 bg-gray-50 border border-gray-150 px-3 py-1 rounded-lg">
                        <Calendar :size="12" class="text-emerald-700" /> 9 Mei 2026
                     </div>
                     <div class="flex items-center gap-1.5 bg-gray-50 border border-gray-150 px-3 py-1 rounded-lg">
                        <Clock :size="12" class="text-emerald-700" /> 14:30 WIB
                     </div>
                     <div class="flex items-center gap-1.5 bg-gray-50 border border-gray-150 px-3 py-1 rounded-lg">
                        <Type :size="12" class="text-emerald-700" /> {{ wordCount }} Kata
                     </div>
                     <div class="flex items-center gap-1.5 bg-gray-50 border border-gray-150 px-3 py-1 rounded-lg">
                        <Activity :size="12" class="text-emerald-700" /> Est. Baca: {{ readingTime }} Menit
                     </div>
                  </div>
               </div>
            </header>

            <div class="relative flex-1 py-6">
               <textarea
                  v-model="content"
                  @input="updateCount"
                  placeholder="Mulai menulis renungan Anda di sini... (Seluruh teks Anda dianalisis secara lokal untuk mendeteksi emosi dan distorsi kognitif secara privat)"
                  class="absolute inset-0 w-full h-full bg-transparent border-none focus:ring-0 text-sm font-sans text-gray-700 leading-[1.8] resize-none placeholder:text-gray-300 px-0 outline-none"
               />
               <button class="absolute bottom-4 right-4 w-10 h-10 bg-gray-50 border border-gray-200 text-gray-450 hover:text-emerald-700 rounded-lg shadow-sm flex items-center justify-center transition-colors">
                  <Maximize2 :size="18" />
               </button>
            </div>

            <div class="pt-6 border-t border-gray-100 flex justify-between items-center mt-auto font-sans">
               <span class="text-[10px] font-bold text-gray-400 flex items-center gap-2">
                  <div class="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div> Tersinkronisasi dengan Database Sentimen Lokal
               </span>
               <button class="px-8 py-3.5 bg-emerald-850 hover:bg-emerald-950 text-white font-bold text-xs uppercase tracking-widest rounded-lg shadow-md transition-colors">Simpan Enkripsi</button>
            </div>
         </div>

         <!-- Interactive Prompts List -->
         <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="bg-white border border-gray-150 p-8 shadow-sm rounded-xl space-y-4">
               <h3 class="text-xs font-bold text-gray-800 uppercase tracking-wider border-b border-gray-100 pb-3 flex items-center gap-2 font-sans">
                  <PenTool :size="16" class="text-emerald-700" /> Ide Menulis Hari Ini (CBT Based)
               </h3>
               <div class="space-y-3 font-sans">
                  <div v-for="n in 2" :key="n" class="p-4 bg-gray-55 border border-gray-200 rounded-xl hover:border-emerald-500/20 transition-all cursor-pointer group">
                     <p class="text-xs text-gray-700 leading-relaxed font-semibold group-hover:text-emerald-800">
                        {{ n==1 ? 'Tuliskan tantangan akademik terbesar Anda hari ini, lalu hubungkan dengan janji kemudahan di QS. Al-Insyirah.' : 'Pikirkan 3 hal kecil yang luput dari apresiasi Anda hari ini dan ungkapkan rasa syukur Anda.' }}
                     </p>
                  </div>
               </div>
            </div>

            <div class="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white p-8 shadow-sm rounded-xl relative overflow-hidden flex flex-col justify-between">
               <div class="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent" />
               <div class="relative z-10 space-y-2">
                  <h3 class="text-[9px] font-bold text-emerald-300 uppercase tracking-[0.2em] mb-4 border-b border-white/10 pb-2 font-sans">Tips Jurnal Terapi</h3>
                  <p class="text-xs leading-relaxed font-sans">Mengekspresikan stres perkuliahan dalam bentuk tulisan terbukti menurunkan denyut jantung dan menstabilkan pernapasan. Lakukan penulisan secara kontinyu selama minimal 5 menit.</p>
               </div>
            </div>
         </div>
      </main>

      <!-- RIGHT SIDEBAR: INSIGHTS & HISTORY -->
      <aside class="xl:w-96 space-y-6 shrink-0">
         
         <!-- Real-time NLP Analysis Dashboard -->
         <div class="bg-white border border-gray-150 p-6 shadow-sm rounded-xl space-y-6">
            <div class="flex items-center justify-between border-b border-gray-100 pb-4">
               <h3 class="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2 font-sans">
                  <BarChart3 :size="16" class="text-emerald-700" /> NLP Sentiment Engine
               </h3>
               <span class="text-[9px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-100 px-2 py-0.5 rounded uppercase font-sans">Live</span>
            </div>
            
            <div class="space-y-5 font-sans">
               <div>
                  <div class="flex justify-between items-end mb-2">
                     <span class="text-[11px] font-bold text-gray-400">Polaritas Emosi (Ketenangan)</span>
                     <span class="text-lg font-black text-gray-850">{{ sentimentScore }}%</span>
                  </div>
                  <div class="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                     <div class="h-full bg-gradient-to-r from-red-400 via-amber-400 to-emerald-500 transition-all duration-500" :style="{ width: `${Math.max(sentimentScore, 5)}%` }" />
                  </div>
               </div>

               <!-- NLP Dimensions -->
               <div class="pt-4 border-t border-gray-50 space-y-3">
                  <span class="text-[9px] font-bold text-gray-450 uppercase tracking-widest block">Dimensi Analisis Teks</span>
                  <div class="space-y-2">
                     <div v-for="stat in radarStats" :key="stat.label" class="flex items-center gap-3">
                        <span class="w-20 text-[10px] font-semibold text-gray-650">{{ stat.label }}</span>
                        <div class="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                           <div class="h-full bg-emerald-600" :style="{ width: `${stat.val}%` }"></div>
                        </div>
                        <span class="w-6 text-right text-[10px] font-bold text-gray-800">{{ stat.val }}</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         <!-- Cognitive Distortion Alert Box -->
         <div class="bg-white border border-gray-150 p-6 rounded-xl shadow-sm space-y-4">
            <h3 class="text-xs font-bold text-gray-850 uppercase tracking-wider border-b border-gray-100 pb-3 flex items-center gap-2 font-sans">
               <AlertCircle :size="16" class="text-emerald-700" /> Analisis Distorsi Kognitif
            </h3>
            <div v-if="detectedDistortions.length > 0" class="space-y-3 font-sans">
               <div v-for="d in detectedDistortions" :key="d.title" class="p-3 bg-rose-50 border border-rose-100 text-rose-850 rounded-lg">
                  <p class="text-xs font-bold">{{ d.title }}</p>
                  <p class="text-[10px] mt-0.5 leading-relaxed text-rose-700/80">{{ d.desc }}</p>
               </div>
            </div>
            <div v-else class="text-center py-4 font-sans text-gray-400 text-xs">
               Belum terdeteksi pola pikir distorsi negatif dalam jurnal Anda hari ini.
            </div>
         </div>

         <!-- Semantic tag cloud -->
         <div class="bg-white border border-gray-150 p-6 shadow-sm rounded-xl">
            <h3 class="text-xs font-bold text-gray-800 uppercase tracking-wider border-b border-gray-100 pb-3 mb-4 flex items-center gap-2 font-sans">
               <Hash :size="16" class="text-emerald-700" /> Peta Semantik Jurnal
            </h3>
            <div class="flex flex-wrap items-baseline gap-x-4 gap-y-2 py-2 font-sans">
               <span v-for="(tag, i) in tagCloud" :key="i" :class="[tag.weight, tag.color, 'cursor-pointer hover:opacity-75 transition-opacity']">
                  {{ tag.text }}
               </span>
            </div>
         </div>

         <!-- Previous Journal Archive -->
         <div class="bg-white border border-gray-150 shadow-sm rounded-xl overflow-hidden flex flex-col h-[280px]">
            <div class="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
               <h3 class="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2 font-sans">
                  <BookOpen :size="16" class="text-emerald-700" /> Direktori Refleksi
               </h3>
               <button class="text-[9px] font-bold text-emerald-800 uppercase tracking-widest hover:underline flex items-center gap-1 font-sans">
                  Filter <SlidersHorizontal :size="12"/>
               </button>
            </div>
            
            <div class="overflow-y-auto flex-1 font-sans">
               <div class="divide-y divide-gray-100">
                  <div v-for="(entry, i) in previousEntries" :key="i" class="p-4 hover:bg-emerald-50/40 transition-colors cursor-pointer group">
                     <div class="flex justify-between items-start mb-1">
                        <h4 class="text-xs font-bold text-gray-850 leading-tight group-hover:text-emerald-800 transition-colors line-clamp-1 pr-4">{{ entry.title }}</h4>
                        <span :class="['text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0', entry.sentiment > 70 ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800']">
                           {{ entry.sentiment }}%
                        </span>
                     </div>
                     <div class="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-[10px] font-bold text-gray-400">
                        <span class="flex items-center gap-1"><Calendar :size="10"/> {{ entry.date }}</span>
                        <span class="flex items-center gap-1"><Type :size="10"/> {{ entry.length }}</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>

      </aside>
    </div>
  </div>
</template>
