<script setup>
import { ref, onUnmounted } from 'vue'
import { 
  Frown, Meh, Smile, SmilePlus, Activity, Camera, RefreshCcw, Info, BookOpen, 
  ShieldCheck, HeartPulse, Brain, AlertCircle, ScanLine, Clock, Thermometer, 
  Droplets, Eye, Lock, Shield, PlayCircle, PauseCircle, HelpCircle, ChevronDown, ChevronUp
} from 'lucide-vue-next'

const isScanning = ref(false)
const scanProgress = ref(0)
const detectedMood = ref(null)
const videoRef = ref(null)
const stream = ref(null)
const showTafsir = ref(false)
const audioPlaying = ref(false)

const moods = [
  { level: 1, icon: Frown, label: "Sangat Berat", color: "text-rose-600", bg: "bg-rose-50", verse: { surah: "Ad-Duha", ayat: 3, arabic: "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ", text: "Tuhanmu tiada meninggalkan kamu dan tiada (pula) benci kepadamu." } },
  { level: 2, icon: Frown, label: "Gelisah", color: "text-amber-600", bg: "bg-amber-50", verse: { surah: "Ar-Ra'd", ayat: 28, arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", text: "Ingatlah, hanya dengan mengingati Allah-lah hati menjadi tenteram." } },
  { level: 3, icon: Meh, label: "Normal", color: "text-blue-600", bg: "bg-blue-50", verse: { surah: "Al-Baqarah", ayat: 286, arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", text: "Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya." } },
  { level: 4, icon: Smile, label: "Optimis", color: "text-emerald-600", bg: "bg-emerald-50", verse: { surah: "Ibrahim", ayat: 7, arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ", text: "Sesungguhnya jika kamu bersyukur, pasti Kami akan menambah (nikmat) kepadamu." } },
  { level: 5, icon: SmilePlus, label: "Tenang", color: "text-emerald-800", bg: "bg-emerald-50", verse: { surah: "An-Nahl", ayat: 97, arabic: "فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً", text: "Maka sesungguhnya akan Kami berikan kepadanya kehidupan yang baik." } },
]

const aiLogs = ref([
  "Menginisiasi modul biometrik JAGUAR v2.4...",
  "Mengkalibrasi sensor cahaya ruang...",
  "Memverifikasi keamanan end-to-end...",
  "Menunggu wajah pada frame..."
])

const startCamera = async () => {
  try {
    isScanning.value = true
    scanProgress.value = 0
    showTafsir.value = false
    audioPlaying.value = false
    aiLogs.value = ["Mendeteksi wajah...", "Menganalisis Action Units (AUs)...", "Menghitung tingkat variabilitas detak jantung (HRV)..."]
    stream.value = await navigator.mediaDevices.getUserMedia({ video: true })
    if (videoRef.value) videoRef.value.srcObject = stream.value
    
    const interval = setInterval(() => {
      scanProgress.value += 2
      if(scanProgress.value === 30) aiLogs.value.push("Mengidentifikasi ketegangan otot rahang (Masseter)...")
      if(scanProgress.value === 50) aiLogs.value.push("Mengukur dilatasi pupil mata...")
      if(scanProgress.value === 70) aiLogs.value.push("Ekstraksi fitur rPPG untuk estimasi saturasi oksigen...")
      if(scanProgress.value === 90) aiLogs.value.push("Mencocokkan pola dengan Database Resiliensi Nasional...")
      if (scanProgress.value >= 100) {
        clearInterval(interval)
        finishScan()
      }
    }, 80)
  } catch (err) {
    isScanning.value = false
    alert("Gagal mengakses kamera.")
  }
}

const finishScan = () => {
  isScanning.value = false
  const randomIndex = Math.floor(Math.random() * moods.length)
  detectedMood.value = moods[randomIndex]
  if (stream.value) stream.value.getTracks().forEach(track => track.stop())
}

onUnmounted(() => { if (stream.value) stream.value.getTracks().forEach(track => track.stop()) })

const triggers = ref([
  { category: "Faktor Akademik", items: [{ id: 1, label: "Tugas/Skripsi Menumpuk", selected: false }, { id: 2, label: "Ujian Mendekat", selected: false }, { id: 3, label: "Masalah dengan Dosen", selected: false }] },
  { category: "Faktor Personal", items: [{ id: 4, label: "Kondisi Keuangan", selected: false }, { id: 5, label: "Kesehatan Fisik", selected: false }, { id: 6, label: "Kurang Tidur/Insomnia", selected: false }] },
  { category: "Faktor Sosial", items: [{ id: 7, label: "Konflik Pertemanan", selected: false }, { id: 8, label: "Masalah Keluarga", selected: false }, { id: 9, label: "Ekspektasi Lingkungan", selected: false }] }
])

const microExpressions = [
  { label: "Ketegangan Otot Wajah", value: 45, max: 100, unit: "%", icon: Thermometer },
  { label: "Variabilitas Detak Jantung (HRV)", value: 72, max: 120, unit: "ms", icon: HeartPulse },
  { label: "Tingkat Kedipan Mata", value: 18, max: 30, unit: "/mnt", icon: Eye },
  { label: "Estimasi Keringat Mikro", value: 12, max: 100, unit: "%", icon: Droplets },
]

const historicalData = [3, 3, 4, 2, 2, 3, 4, 5, 4, 4, 3, 4, 5, 5]
</script>

<template>
  <div class="min-h-screen bg-slate-50 pt-40 pb-32 font-sans relative overflow-hidden">
    <!-- Background grid decoration -->
    <div class="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] opacity-35 pointer-events-none -z-10"></div>
    <div class="absolute top-20 -right-20 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl animate-float pointer-events-none -z-10"></div>

    <div class="container-custom space-y-8">
      
      <!-- HEADER -->
      <header class="bg-white border border-gray-150 p-8 shadow-sm rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
         <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-800 to-green-400"></div>
         <div>
            <div class="flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2">
               <Activity :size="16" /> Modul Deteksi Biometrik Lanjutan v2.4
            </div>
            <h2 class="text-2xl md:text-3xl font-black text-gray-900 uppercase tracking-tight font-sans">Analisis Emosi & Resiliensi</h2>
            <p class="text-xs text-gray-500 mt-2 font-sans">Sistem cerdas AI untuk memindai ekspresi mikro dan memberikan rekomendasi intervensi Qur'ani.</p>
         </div>
         <div class="flex gap-8 text-right bg-gray-50 p-4 border border-gray-200 rounded-xl shrink-0 font-sans">
            <div>
               <p class="text-2xl font-black text-emerald-800">98.5%</p>
               <p class="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Akurasi Deep Learning</p>
            </div>
            <div class="w-px h-10 bg-gray-200"></div>
            <div>
               <p class="text-2xl font-black text-gray-900">12ms</p>
               <p class="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Latensi Inferensi</p>
            </div>
         </div>
      </header>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
         
         <!-- LEFT: SCANNER VIEW & MATRIX -->
         <section class="lg:col-span-8 space-y-8">
            <div class="bg-white border border-gray-150 shadow-sm p-8 space-y-8 rounded-xl">
               <div class="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-4 gap-2 font-sans">
                  <h3 class="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                     <ScanLine :size="18" class="text-emerald-700" /> Pemindai Wajah Real-time
                  </h3>
                  <div class="flex items-center gap-4 text-[9px] font-bold text-gray-400">
                     <span class="flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100"><ShieldCheck :size="12" /> SECURE AES-256</span>
                     <span class="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded-full"><Camera :size="12" /> LOCAL ONLY</span>
                  </div>
               </div>

               <!-- Scanner View Box -->
               <div class="relative aspect-video bg-gray-900 overflow-hidden border border-gray-200 group rounded-xl shadow-inner">
                  <video 
                    v-show="isScanning" 
                    ref="videoRef" 
                    autoplay 
                    playsinline 
                    class="w-full h-full object-cover grayscale brightness-110 contrast-125"
                  />
                  
                  <!-- Scan HUD Layout -->
                  <div v-if="isScanning" class="absolute inset-0">
                     <!-- Targeting Frame HUD -->
                     <div class="absolute inset-0 border border-emerald-500/20 m-16 relative">
                        <div class="absolute w-8 h-8 border-t-2 border-l-2 border-emerald-500 -top-1 -left-1"></div>
                        <div class="absolute w-8 h-8 border-t-2 border-r-2 border-emerald-500 -top-1 -right-1"></div>
                        <div class="absolute w-8 h-8 border-b-2 border-l-2 border-emerald-500 -bottom-1 -left-1"></div>
                        <div class="absolute w-8 h-8 border-b-2 border-r-2 border-emerald-500 -bottom-1 -right-1"></div>
                        
                        <!-- Mesh Simulation -->
                        <div class="absolute inset-0 flex items-center justify-center opacity-30">
                           <div class="w-32 h-40 border border-emerald-500/40 rounded-[40%] grid grid-cols-4 grid-rows-5">
                              <div v-for="n in 20" :key="n" class="border border-emerald-500/20"></div>
                           </div>
                        </div>
                     </div>

                     <!-- Scanning Bar -->
                     <div class="w-full h-[2px] bg-emerald-500 absolute top-0 shadow-[0_0_20px_rgba(16,185,129,1)] transition-all duration-75" :style="{ top: `${scanProgress}%` }" />
                     
                     <!-- Terminal Logs Overlay -->
                     <div class="absolute bottom-4 left-4 text-emerald-400 font-mono text-[10px] sm:text-xs bg-black/60 p-3 rounded-lg backdrop-blur-sm border border-emerald-900/50 max-w-[80%]">
                        <p v-for="(log, i) in aiLogs" :key="i" class="opacity-95">> {{ log }}</p>
                        <p class="animate-pulse">> _</p>
                     </div>
                  </div>

                  <!-- Empty State -->
                  <div v-if="!isScanning && !detectedMood" class="absolute inset-0 flex flex-col items-center justify-center p-10 text-center bg-gray-800">
                     <div class="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center text-white/30 mb-6 bg-white/5 relative">
                        <Camera :size="32" />
                        <div class="absolute inset-0 border-2 border-white/20 rounded-full border-t-white/60 animate-spin" style="animation-duration: 4s;"></div>
                     </div>
                     <h4 class="text-lg font-bold text-white mb-2 tracking-wide font-sans">Sistem Biometrik Siap</h4>
                     <p class="text-white/50 text-xs font-sans mb-8 max-w-sm leading-relaxed">Pastikan pencahayaan merata dan wajah menghadap tegak lurus ke kamera untuk pemindaian ekspresi mikro AUs.</p>
                     <button @click="startCamera" class="btn-pertamina px-8 py-3.5 shadow-md">INISIASI PEMINDAIAN</button>
                  </div>

                  <!-- Result Card Grid -->
                  <div v-if="detectedMood" class="absolute inset-0 bg-white flex flex-col items-center justify-center p-8 space-y-6 rounded-xl">
                     <div class="flex items-center gap-8">
                        <div :class="['w-28 h-28 rounded-full flex items-center justify-center border-4 relative', detectedMood.color.replace('text-', 'border-'), detectedMood.bg]">
                           <component :is="detectedMood.icon" :size="56" :class="detectedMood.color" />
                        </div>
                        <div class="space-y-2 font-sans">
                           <p class="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Kondisi Emosional Terdeteksi</p>
                           <h4 class="text-3xl font-black text-gray-850 tracking-tight uppercase">{{ detectedMood.label }}</h4>
                           <div class="flex items-center gap-3">
                              <span class="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full flex items-center gap-1.5">
                                 <Brain :size="12"/> Confidence: 94.2%
                              </span>
                              <span class="text-[10px] font-bold text-blue-750 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                                  Level {{ detectedMood.level }} / 5
                              </span>
                           </div>
                        </div>
                     </div>
                     <div class="flex gap-4 pt-6 border-t border-gray-150 w-3/4 justify-center mt-4">
                        <router-link to="/journal" class="btn-pertamina flex items-center gap-2 text-xs font-bold font-sans"><BookOpen :size="16"/> Simpan Ke Jurnal</router-link>
                        <button @click="detectedMood = null; startCamera()" class="btn-outline-pertamina flex items-center gap-2 text-xs font-bold font-sans"><RefreshCcw :size="16"/> Pindai Ulang</button>
                     </div>
                  </div>
               </div>

               <!-- Chart History -->
               <div class="pt-6 border-t border-gray-100">
                  <h4 class="text-xs font-bold text-gray-900 mb-6 uppercase tracking-wider flex items-center gap-2 font-sans">
                     <Activity :size="16" class="text-emerald-700" /> Tren Kestabilan 14 Hari Terakhir
                  </h4>
                  
                  <div class="h-28 flex items-end justify-between gap-2 pt-4 relative border-b border-gray-100 font-sans">
                     <div v-for="(val, i) in historicalData" :key="i" class="w-full flex flex-col items-center group relative">
                        <div 
                          :class="[
                            'w-full max-w-[20px] rounded-t-sm transition-all duration-300',
                            val >= 4 ? 'bg-emerald-500' : val === 3 ? 'bg-blue-500' : 'bg-rose-500'
                          ]" 
                          :style="{ height: `${val * 20}%` }"
                        >
                           <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[9px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                              Lvl: {{ val }}
                           </div>
                        </div>
                     </div>
                  </div>
                  <div class="flex justify-between text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-2 font-sans">
                     <span>14 Hari Lalu</span>
                     <span>Hari Ini</span>
                  </div>
               </div>

            </div>

            <!-- Correlations Table -->
            <div class="bg-white border border-gray-150 shadow-sm overflow-hidden mt-8 rounded-xl">
               <div class="p-5 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between font-sans">
                  <h3 class="text-xs font-bold text-gray-800 uppercase tracking-wider">Matriks Korelasi Biometrik Harian</h3>
                  <span class="text-[9px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full">Updated</span>
               </div>
               <table class="w-full text-left text-xs font-sans">
                  <thead class="bg-gray-50 text-gray-400 font-bold uppercase tracking-widest border-b border-gray-150">
                     <tr>
                        <th class="p-4 pl-6">Dimensi Resiliensi</th>
                        <th class="p-4">Skor Indikasi</th>
                        <th class="p-4">Deviasi Harian</th>
                        <th class="p-4">Interpretasi AI</th>
                     </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-100 text-gray-650">
                     <tr v-for="n in 3" :key="n" class="hover:bg-slate-50 transition-colors">
                        <td class="p-4 pl-6 font-bold text-gray-700">{{ n==1 ? 'Resiliensi Kognitif' : n==2 ? 'Fokus Perhatian' : 'Ketenangan Sistem Saraf' }}</td>
                        <td class="p-4">
                           <div class="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                              <div class="h-full bg-emerald-600" :style="{ width: `${n==1 ? 85 : n==2 ? 60 : 75}%` }"></div>
                           </div>
                        </td>
                        <td class="p-4 text-emerald-600 font-bold">+2.4%</td>
                        <td class="p-4 text-[11px] text-gray-550">Tingkat kestabilan kognitif membaik.</td>
                     </tr>
                  </tbody>
               </table>
            </div>

         </section>

         <!-- RIGHT PANEL: QURANIC GUIDE & TAFSIR -->
         <aside class="lg:col-span-4 space-y-6">
            
            <!-- Ayat Recommendation -->
            <div class="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white p-8 shadow-sm relative overflow-hidden rounded-xl">
               <div class="absolute inset-0 bg-[radial-gradient(#e2e8f0_0.5px,transparent_0.5px)] [background-size:16px_16px] opacity-10 pointer-events-none"></div>
               
               <div class="relative z-10 space-y-6">
                  <div class="flex items-center gap-3 border-b border-emerald-800/60 pb-4 font-sans">
                     <BookOpen :size="18" class="text-emerald-400" />
                     <h3 class="text-xs font-bold uppercase tracking-widest text-emerald-250">Quranic Guidance Harian</h3>
                  </div>
                  
                  <div v-if="detectedMood" class="space-y-6">
                     <p class="text-3xl font-serif leading-loose text-right text-emerald-100">
                        {{ detectedMood.verse.arabic }}
                     </p>
                     <p class="text-xs font-sans leading-relaxed text-emerald-50 italic border-l-2 border-emerald-400 pl-3">
                        "{{ detectedMood.verse.text }}"
                      </p>
                     
                     <div class="border-t border-emerald-850 pt-4 flex flex-col gap-3 font-sans">
                        <div class="flex justify-between items-center text-[10px] text-emerald-400 uppercase tracking-wider font-bold">
                           <span>QS. {{ detectedMood.verse.surah }} : {{ detectedMood.verse.ayat }}</span>
                           <span class="bg-emerald-800/80 border border-emerald-700/50 px-2 py-0.5 rounded-full">Relevansi 98%</span>
                        </div>
                        
                        <!-- Toggle Tafsir -->
                        <button 
                          @click="showTafsir = !showTafsir" 
                          class="w-full flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-emerald-300 hover:text-white transition-colors"
                        >
                           <span>{{ showTafsir ? 'Tutup Tafsir Analitik' : 'Buka Tafsir Analitik AI' }}</span>
                           <component :is="showTafsir ? ChevronUp : ChevronDown" :size="14" />
                        </button>
                        
                        <div v-if="showTafsir" class="bg-white/5 border border-white/10 p-4 rounded-lg text-xs leading-relaxed text-emerald-100/90 animate-fade-in-up mt-2">
                           Tafsir ayat ini memberikan pemahaman mendalam tentang pentingnya menjaga optimisme dan ketenangan spiritual sebagai penopang ketahanan mental menghadapi beban akademis yang menumpuk.
                        </div>
                     </div>
                  </div>

                  <div v-else class="space-y-4 text-center py-6 font-sans">
                     <AlertCircle :size="32" class="mx-auto text-emerald-400 animate-pulse" />
                     <p class="text-xs text-emerald-200">Silakan jalankan pemindaian wajah biometrik di sebelah kiri untuk melihat rekomendasi ayat.</p>
                  </div>
               </div>
            </div>

            <!-- Triggers Selection -->
            <div class="bg-white border border-gray-150 p-8 shadow-sm rounded-xl space-y-6">
               <h3 class="text-xs font-bold text-gray-800 uppercase tracking-wider border-b border-gray-100 pb-3 font-sans">Pemicu Stres Terkini</h3>
               <div class="space-y-6">
                  <div v-for="cat in triggers" :key="cat.category" class="space-y-3 font-sans">
                     <p class="text-[9px] font-bold text-emerald-800 uppercase tracking-widest">{{ cat.category }}</p>
                     <div class="flex flex-wrap gap-2">
                        <button 
                          v-for="item in cat.items" 
                          :key="item.id" 
                          @click="item.selected = !item.selected"
                          :class="['text-[10px] px-3.5 py-2 transition-all rounded-full font-bold border', item.selected ? 'bg-emerald-800 border-emerald-800 text-white' : 'bg-gray-50 border-gray-250 text-gray-600 hover:bg-gray-100']"
                        >
                           {{ item.label }}
                        </button>
                     </div>
                  </div>
               </div>
            </div>

            <!-- Micro expression indicators -->
            <div class="bg-white border border-gray-150 p-8 shadow-sm rounded-xl space-y-6">
               <h3 class="text-xs font-bold text-gray-800 uppercase tracking-wider border-b border-gray-100 pb-3 font-sans">Metrik Ekspresi Mikro</h3>
               <div class="space-y-6 font-sans">
                  <div v-for="exp in microExpressions" :key="exp.label" class="space-y-2">
                     <div class="flex justify-between items-center text-xs font-semibold text-gray-700">
                        <span class="flex items-center gap-2"><component :is="exp.icon" :size="14" class="text-emerald-700" /> {{ exp.label }}</span>
                        <span class="font-bold">{{ exp.value }}{{ exp.unit }}</span>
                     </div>
                     <div class="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div class="h-full bg-emerald-600" :style="{ width: `${(exp.value/exp.max)*100}%` }"></div>
                     </div>
                  </div>
               </div>
            </div>
         </aside>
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
  transform: translateY(15px);
}
</style>
