<script setup>
import { ref } from 'vue'
import { 
  Award, Star, Zap, Users, TrendingUp, ChevronRight, Heart, Sparkles, Target, 
  Trophy, Medal, ShieldCheck, ChevronUp, History, AlertTriangle, ArrowUpRight, 
  Crosshair, Crown, Navigation, Activity, Flame, ShoppingBag, Gift, ArrowRight,
  Sparkle, Shield
} from 'lucide-vue-next'

const selectedCategory = ref('total')

const badges = [
  { name: "Pencari Ketenangan", desc: "Selesaikan 7 hari pelacakan emosi berturut-turut", icon: Heart, earned: true, date: "2 Mei 2026", rarity: "Common", progress: 100 },
  { name: "Penulis Reflektif", desc: "Tulis 10 jurnal refleksi dengan analisis AI", icon: Star, earned: true, date: "5 Mei 2026", rarity: "Rare", progress: 100 },
  { name: "Aksi Nyata", desc: "Ikuti 3 voting aksi sosial komunitas", icon: Trophy, earned: true, date: "8 Mei 2026", rarity: "Epic", progress: 100 },
  { name: "Sakti Sabr", desc: "Capai level resiliensi 10 (Platinum)", icon: Zap, earned: false, rarity: "Legendary", progress: 80 },
  { name: "Komunitas Suportif", desc: "Berikan 20 tanggapan positif di forum", icon: Users, earned: false, rarity: "Rare", progress: 45 },
  { name: "Penjaga Fajar", desc: "Lakukan refleksi pagi sebelum jam 6", icon: Sparkles, earned: false, rarity: "Epic", progress: 20 },
  { name: "Pemikir Kritis", desc: "Dapatkan skor NLP 95%+ di 5 jurnal", icon: Target, earned: false, rarity: "Epic", progress: 60 },
  { name: "Katalisator", desc: "Postingan komunitas di-upvote 100+ kali", icon: Flame, earned: false, rarity: "Legendary", progress: 12 },
]

const leaderboard = [
  { rank: 1, name: "Ahmad Jarwo", points: 4200, level: "Emerald Node", avatar: "https://i.pravatar.cc/150?u=ahmad", univ: "Universitas Indonesia", trend: "+120", badges: 14, completion: 98 },
  { rank: 2, name: "Siti Aminah", points: 3850, level: "Platinum Node", avatar: "https://i.pravatar.cc/150?u=siti", univ: "Universitas Gadjah Mada", trend: "+85", badges: 12, completion: 92 },
  { rank: 3, name: "Budi Santoso", points: 3600, level: "Platinum Node", avatar: "https://i.pravatar.cc/150?u=budi", univ: "Institut Teknologi Bandung", trend: "+40", badges: 11, completion: 89 },
  { rank: 4, name: "Reza Pratama", points: 3400, level: "Gold Node", avatar: "https://i.pravatar.cc/150?u=reza", univ: "UPN Veteran Jawa Timur", trend: "-10", badges: 9, completion: 85 },
  { rank: 5, name: "Ananda Putri", points: 2840, level: "Gold Node", avatar: "https://i.pravatar.cc/150?u=ananda", isUser: true, univ: "Universitas Airlangga", trend: "+250", badges: 8, completion: 78 },
  { rank: 6, name: "Dimas Anggara", points: 2750, level: "Gold Node", avatar: "https://i.pravatar.cc/150?u=dimas", univ: "Universitas Padjadjaran", trend: "+15", badges: 8, completion: 76 },
  { rank: 7, name: "Sarah Mutia", points: 2600, level: "Silver Node", avatar: "https://i.pravatar.cc/150?u=sarah", univ: "Universitas Brawijaya", trend: "+50", badges: 6, completion: 70 },
  { rank: 8, name: "Hafiz Kurniawan", points: 2450, level: "Silver Node", avatar: "https://i.pravatar.cc/150?u=hafiz", univ: "Universitas Diponegoro", trend: "+110", badges: 6, completion: 65 },
]

const xpHistory = [
  { date: "9 Mei 06:10", action: "Deteksi Mood Pagi", category: "Biometrik", xp: "+15" },
  { date: "8 Mei 21:30", action: "Jurnal: Refleksi Sabar", category: "Literasi", xp: "+50" },
  { date: "8 Mei 14:00", action: "Komentar Positif di Forum", category: "Sosial", xp: "+5" },
  { date: "7 Mei 07:45", action: "Membaca Tafsir Al-Insyirah", category: "Spiritual", xp: "+20" },
  { date: "6 Mei 22:15", action: "Login Beruntun (Hari 5)", category: "Disiplin", xp: "+30" },
]

const activeChallenges = [
  { title: "Pekan Sedekah Senyum", desc: "Gunakan AI Deteksi Mood dengan hasil 'Bahagia' selama 3 hari beruntun.", progress: 2, target: 3, reward: 150, timeleft: "2 Hari Lagi" },
  { title: "Pemikir Kritis", desc: "Tulis jurnal dengan kedalaman sentimen lebih dari 80%.", progress: 0, target: 1, reward: 200, timeleft: "12 Jam Lagi" },
  { title: "Katalisator Forum", desc: "Mulai thread diskusi yang mendapat setidaknya 10 komentar.", progress: 7, target: 10, reward: 300, timeleft: "4 Hari Lagi" },
]

const skillTree = [
  { skill: "Dimensi Sabar", level: 8, max: 10, xp: 850, desc: "Ketahanan dalam menghadapi tekanan akademik" },
  { skill: "Dimensi Syukur", level: 6, max: 10, xp: 620, desc: "Apresiasi terhadap kemudahan dan berkah harian" },
  { skill: "Empati Sosial", level: 4, max: 10, xp: 410, desc: "Dukungan aktif terhadap rekan sebaya di forum" },
  { skill: "Tawakkal", level: 7, max: 10, xp: 730, desc: "Kepasrahan aktif setelah upaya optimal terpenuhi" },
]

const storeItems = [
  { id: 1, title: "Voucher Belanja Gramedia", points: "2,500 XP", desc: "Redeem untuk buku pengembangan diri gratis.", type: "Voucher", icon: ShoppingBag },
  { id: 2, title: "Sponsor Beasiswa UKT Teman", points: "5,000 XP", desc: "Donasi untuk dana pendidikan rekan mahasiswa.", type: "CSR", icon: Gift },
  { id: 3, title: "Sertifikasi Konselor Sebaya", points: "4,000 XP", desc: "Akses ujian sertifikasi psikologi kampus berlisensi.", type: "Akademik", icon: Award },
]
</script>

<template>
  <div class="min-h-screen bg-slate-50 pt-40 pb-32 font-sans relative overflow-hidden">
    <!-- Academic Grid Decoration -->
    <div class="absolute inset-0 bg-[radial-gradient(#cbd5e1_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-30 pointer-events-none -z-10"></div>
    <div class="absolute top-1/4 -right-40 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-float pointer-events-none -z-10"></div>

    <div class="container-custom space-y-8">
      
      <!-- HEADER -->
      <header class="bg-white border border-gray-150 p-8 shadow-sm flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 rounded-xl relative overflow-hidden animate-fade-in">
         <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-800 to-green-400"></div>
         <div class="space-y-2">
            <div class="flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2">
               <Award :size="16" /> Modul Gamifikasi & Prestasi Nasional
            </div>
            <h2 class="text-2xl md:text-3xl font-black text-gray-900 uppercase tracking-tight font-sans">Papan Peringkat JAGUAR</h2>
            <p class="text-xs text-gray-500 mt-1 font-sans">Kompetisi resiliensi yang sehat berbasis data analitik dan aktivitas kebaikan antar universitas.</p>
         </div>
         <div class="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center w-full lg:w-auto font-sans">
            <div class="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-4 py-2.5 border border-gray-200 rounded-lg">
               <Activity :size="14" class="text-emerald-500 animate-pulse" /> Musim 1: 22 Hari Lagi
            </div>
            <div class="flex gap-2">
               <button class="px-5 py-2.5 bg-white border border-gray-200 text-gray-700 text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors rounded-lg shadow-sm">NASIONAL</button>
               <button class="px-5 py-2.5 bg-emerald-800 text-white text-xs font-bold uppercase tracking-widest hover:bg-emerald-950 transition-colors rounded-lg shadow-md">KAMPUS SAYA</button>
            </div>
         </div>
      </header>

      <!-- REWARDS SHOP & TOURNAMENT -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
         
         <!-- Reward Shop -->
         <div class="bg-white border border-gray-150 p-8 shadow-sm rounded-xl space-y-6">
            <div class="border-b border-gray-100 pb-3 flex justify-between items-center font-sans">
               <h3 class="text-xs font-bold text-gray-800 uppercase tracking-wider">Penukaran Poin JAGUAR</h3>
               <span class="text-[9px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full">Saldo: 4,250 XP</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
               <div v-for="item in storeItems" :key="item.id" class="border border-gray-150 p-4 rounded-xl text-center group cursor-pointer hover:border-emerald-500 transition-all bg-gray-50 flex flex-col justify-between items-center min-h-[160px]">
                  <div class="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-850 group-hover:bg-emerald-800 group-hover:text-white transition-all shadow-inner border border-emerald-100">
                     <component :is="item.icon" :size="18" />
                  </div>
                  <div class="space-y-1 mt-3 font-sans">
                     <p class="text-[10px] font-black text-gray-850 leading-tight">{{ item.title }}</p>
                     <p class="text-[8px] text-gray-400 leading-tight mt-0.5">{{ item.desc }}</p>
                  </div>
                  <span class="text-[10px] text-emerald-700 font-bold mt-2 font-sans">{{ item.points }}</span>
               </div>
            </div>
         </div>

         <!-- Tournament Box -->
         <div class="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white p-8 shadow-sm rounded-xl relative overflow-hidden flex flex-col justify-between">
            <div class="absolute inset-0 bg-gradient-to-br from-emerald-650/10 to-transparent" />
            <div class="relative z-10 space-y-3 font-sans">
               <h3 class="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.2em] mb-4 border-b border-white/10 pb-2">Turnamen Nasional</h3>
               <p class="text-xl font-bold leading-tight mb-2">Liga Resiliensi Antar Universitas 2026</p>
               <p class="text-xs text-emerald-100/80 leading-relaxed max-w-md">Berkompetisi dengan mahasiswa se-Indonesia untuk melatih kestabilan mental harian melalui bimbingan teratur.</p>
            </div>
            <button class="text-[10px] font-bold text-emerald-300 uppercase tracking-widest flex items-center gap-2 mt-6 hover:text-white transition-colors font-sans">PELAJARI LIGA <ArrowRight :size="12"/></button>
         </div>
      </div>

      <!-- MAIN CONTENT SPLIT -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
         
         <!-- LEFT: LEADERBOARD TABLE -->
         <section class="lg:col-span-8 space-y-8">
            <div class="bg-white border border-gray-150 shadow-sm overflow-hidden rounded-xl">
               <div class="p-6 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center">
                  <h3 class="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2 font-sans">
                     <Trophy :size="20" class="text-amber-500" /> Top 10 Resiliensi Nasional
                  </h3>
                  <div class="flex items-center gap-3 font-sans">
                     <span class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Kategori:</span>
                     <select v-model="selectedCategory" class="bg-white border border-gray-250 text-xs font-semibold text-gray-700 py-1.5 px-3 rounded-lg outline-none cursor-pointer">
                        <option value="total">Total XP</option>
                        <option value="badges">Lencana Terbanyak</option>
                        <option value="sentiment">Sentimen Tertinggi</option>
                     </select>
                  </div>
               </div>
               
               <div class="overflow-x-auto">
                  <table class="w-full text-left border-collapse text-xs font-sans">
                     <thead>
                        <tr class="bg-gray-50 border-b border-gray-200 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                           <th class="p-4 pl-6 w-16 text-center">Rank</th>
                           <th class="p-4">Mahasiswa / Universitas</th>
                           <th class="p-4">Status Node</th>
                           <th class="p-4 text-center">Badges</th>
                           <th class="p-4">Penyelesaian</th>
                           <th class="p-4 text-right pr-6">Total XP</th>
                        </tr>
                      </thead>
                     <tbody class="divide-y divide-gray-100 text-gray-650">
                        <tr 
                          v-for="(item, i) in leaderboard" 
                          :key="i"
                          :class="[
                            'hover:bg-slate-50 transition-colors cursor-pointer',
                            item.isUser ? 'bg-emerald-50 border-l-4 border-l-emerald-600' : ''
                          ]"
                        >
                           <td class="p-4 pl-6 text-center">
                              <span v-if="item.rank === 1" class="flex justify-center text-amber-500"><Crown :size="20" /></span>
                              <span v-else :class="['text-xs font-black', item.rank <= 3 ? 'text-amber-500' : 'text-gray-400']">
                                 {{ item.rank }}
                              </span>
                           </td>
                           <td class="p-4">
                              <div class="flex items-center gap-3">
                                 <img :src="item.avatar" alt="Avatar" class="w-9 h-9 object-cover rounded-lg border border-gray-150 shadow-sm" />
                                 <div>
                                    <h4 :class="['text-xs font-bold', item.isUser ? 'text-emerald-800' : 'text-gray-800']">
                                       {{ item.name }} <span v-if="item.isUser" class="text-[8px] bg-emerald-700 text-white px-2 py-0.5 rounded-full ml-1.5 font-bold uppercase tracking-widest">Anda</span>
                                    </h4>
                                    <p class="text-[9px] text-gray-400 font-semibold mt-0.5">{{ item.univ }}</p>
                                 </div>
                              </div>
                           </td>
                           <td class="p-4">
                              <span :class="['text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 border rounded-full', item.level.includes('Emerald') ? 'bg-emerald-50 text-emerald-800 border-emerald-100' : item.level.includes('Platinum') ? 'bg-slate-50 text-slate-700 border-slate-250' : item.level.includes('Gold') ? 'bg-amber-50 text-amber-800 border-amber-100' : 'bg-gray-50 text-gray-600 border-gray-250']">
                                 {{ item.level }}
                              </span>
                           </td>
                           <td class="p-4 text-center font-bold text-gray-700">
                              {{ item.badges }}
                           </td>
                           <td class="p-4">
                              <div class="flex items-center gap-2">
                                 <div class="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden w-16">
                                    <div class="h-full bg-emerald-600" :style="{ width: `${item.completion}%` }"></div>
                                 </div>
                                 <span class="text-[9px] text-gray-400 font-bold">{{ item.completion }}%</span>
                              </div>
                           </td>
                           <td class="p-4 text-right pr-6">
                              <div class="flex flex-col items-end">
                                 <span class="text-sm font-black text-gray-850">{{ item.points.toLocaleString() }}</span>
                                 <span :class="['text-[9px] font-bold flex items-center gap-1 mt-0.5', item.trend.startsWith('+') ? 'text-emerald-500' : 'text-rose-500']">
                                    <ArrowUpRight v-if="item.trend.startsWith('+')" :size="10" />
                                    {{ item.trend }} XP
                                 </span>
                              </div>
                           </td>
                        </tr>
                     </tbody>
                  </table>
               </div>
               <div class="p-4 bg-gray-50 border-t border-gray-150 text-center">
                  <button class="text-xs font-bold text-emerald-800 hover:text-emerald-950 uppercase tracking-widest font-sans">Muat Peringkat Lengkap 100 Besar...</button>
               </div>
            </div>

            <!-- RPG Skill Tree / Resilience Dimensions -->
            <div class="bg-white border border-gray-150 shadow-sm p-6 rounded-xl space-y-6">
               <h3 class="text-xs font-bold text-gray-850 uppercase tracking-wider mb-6 flex items-center gap-2 border-b border-gray-100 pb-3 font-sans">
                  <Target :size="18" class="text-emerald-700 animate-pulse" /> Matriks Keterampilan Resiliensi (RPG)
               </h3>
               <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div v-for="(skill, i) in skillTree" :key="i" class="p-4 bg-gray-55 border border-gray-150 rounded-xl relative overflow-hidden group hover:border-emerald-500 transition-colors flex flex-col justify-between min-h-[160px]">
                     <div class="relative z-10 space-y-2 font-sans">
                        <h4 class="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{{ skill.skill }}</h4>
                        <p class="text-[9px] text-gray-400 leading-tight">{{ skill.desc }}</p>
                        <div class="text-2xl font-black text-emerald-800 my-2">LV {{ skill.level }}</div>
                     </div>
                     <div class="w-full relative z-10 font-sans mt-4">
                        <div class="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                           <div class="h-full bg-emerald-600" :style="{ width: `${(skill.xp / 1000) * 100}%` }"></div>
                        </div>
                        <p class="text-[9px] text-gray-450 mt-2 font-bold">{{ skill.xp }} / 1000 XP</p>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         <!-- RIGHT: CHALLENGES & EARNED BADGES -->
         <aside class="lg:col-span-4 space-y-6">
            
            <!-- XP Log History -->
            <div class="bg-white border border-gray-150 p-6 rounded-xl shadow-sm space-y-5">
               <h3 class="text-xs font-bold text-gray-850 uppercase tracking-wider border-b border-gray-100 pb-3 flex items-center gap-2 font-sans">
                  <History :size="16" class="text-emerald-700" /> Riwayat Perolehan XP
               </h3>
               <div class="space-y-4">
                  <div v-for="(log, i) in xpHistory" :key="i" class="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-150 hover:border-emerald-500 transition-all font-sans">
                     <div class="space-y-1">
                        <h4 class="text-xs font-bold text-gray-700">{{ log.action }}</h4>
                        <p class="text-[9px] text-gray-400 font-bold uppercase tracking-wider">{{ log.date }} • {{ log.category }}</p>
                     </div>
                     <span class="text-xs font-black text-emerald-650">{{ log.xp }} XP</span>
                  </div>
               </div>
            </div>

            <!-- Active Challenges -->
            <div class="bg-white border border-gray-150 p-6 rounded-xl shadow-sm space-y-5">
               <h3 class="text-xs font-bold text-gray-850 uppercase tracking-wider border-b border-gray-100 pb-3 flex items-center gap-2 font-sans">
                  <Crosshair :size="16" class="text-emerald-700" /> Tantangan Aktif
               </h3>
               <div class="space-y-4 font-sans">
                  <div v-for="(ch, i) in activeChallenges" :key="i" class="p-4 border border-gray-150 rounded-xl bg-gray-50 space-y-3 hover:border-emerald-500 transition-all">
                     <div class="flex justify-between items-start">
                        <h4 class="text-xs font-bold text-gray-850">{{ ch.title }}</h4>
                        <span class="text-[8px] font-bold text-white bg-amber-500 px-2 py-0.5 rounded-full uppercase tracking-wider">{{ ch.timeleft }}</span>
                     </div>
                     <p class="text-[10px] text-gray-400 leading-relaxed">{{ ch.desc }}</p>
                     <div class="space-y-1 pt-2">
                        <div class="flex justify-between text-[9px] text-gray-400 font-bold">
                           <span>Progres: {{ ch.progress }}/{{ ch.target }}</span>
                           <span class="text-emerald-700 font-bold">+{{ ch.reward }} XP</span>
                        </div>
                        <div class="w-full h-1 bg-gray-250 rounded-full overflow-hidden">
                           <div class="h-full bg-emerald-600" :style="{ width: `${(ch.progress/ch.target)*100}%` }"></div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            <!-- Badges Collection (Bento style grid) -->
            <div class="bg-white border border-gray-150 p-8 shadow-sm rounded-xl space-y-6">
               <div class="flex justify-between items-center border-b border-gray-100 pb-3 mb-4 font-sans">
                  <h3 class="text-xs font-bold text-gray-850 uppercase tracking-wider">Koleksi Lencana</h3>
                  <span class="text-[9px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full">3/8 Didapat</span>
               </div>
               <div class="grid grid-cols-2 gap-4">
                  <div 
                    v-for="badge in badges" 
                    :key="badge.name" 
                    :class="[
                      'p-4 border rounded-xl text-center relative overflow-hidden flex flex-col justify-between items-center min-h-[140px] group transition-all',
                      badge.earned ? 'bg-emerald-50/20 border-emerald-200 hover:shadow-md' : 'bg-gray-50/50 border-gray-100 opacity-60'
                    ]"
                  >
                     <div class="space-y-2 font-sans">
                        <div :class="['w-10 h-10 rounded-full mx-auto flex items-center justify-center border shadow-sm group-hover:scale-105 transition-transform', badge.earned ? 'bg-emerald-50 border-emerald-250 text-emerald-700' : 'bg-gray-100 border-gray-200 text-gray-450']">
                           <component :is="badge.icon" :size="18" />
                        </div>
                        <h4 class="text-[9px] font-bold text-gray-800 leading-tight uppercase line-clamp-1 mt-2">{{ badge.name }}</h4>
                        <p class="text-[8px] text-gray-400 leading-tight line-clamp-2">{{ badge.desc }}</p>
                     </div>
                     <span :class="['text-[7px] font-bold px-1.5 py-0.5 rounded-full mt-2 uppercase tracking-wider', badge.rarity === 'Legendary' ? 'bg-purple-100 text-purple-700' : badge.rarity === 'Epic' ? 'bg-amber-100 text-amber-700' : badge.rarity === 'Rare' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600']">
                        {{ badge.rarity }}
                     </span>
                  </div>
               </div>
            </div>

         </aside>
      </div>

    </div>
  </div>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.5s ease-out forwards;
}
</style>
