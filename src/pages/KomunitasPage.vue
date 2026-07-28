<script setup>
import { ref } from 'vue'
import { 
  Search, Heart, MessageCircle, Share2, Filter, ShieldCheck, Flame, 
  TrendingUp, BookOpen, Users, Eye, ArrowUp, Clock, Tag, MessageSquare, 
  Calendar, MapPin, BarChart2, CheckSquare, Plus, MoreHorizontal, Globe, 
  Map as MapIcon, Info, ArrowUpRight, Navigation, Zap, Shield
} from 'lucide-vue-next'

const stats = [
  { label: "Anggota Aktif", value: "14,205", trend: "+12%" },
  { label: "Topik Diskusi", value: "3,892", trend: "+5%" },
  { label: "Interaksi 24J", value: "12.4K", trend: "+18%" },
  { label: "Donasi Sosial", value: "Rp 42.5jt", trend: "+25%" }
]

const liveActivities = [
  "Siti Aminah baru saja menjawab pertanyaan di Forum Pakar",
  "Rizky Firmansyah mencapai level Platinum Resiliensi",
  "Donasi Sosial untuk Panti Asuhan Al-Ikhlas terkumpul 85%",
  "BEM UPN Veteran Jatim merilis agenda Bakti Digital",
]

const posts = [
  { 
    id: 1, 
    user: "Dr. Hidayat, M.Psi", 
    avatar: "https://i.pravatar.cc/150?u=doc", 
    time: "2 jam yang lalu", 
    category: "Pakar Menjawab", 
    title: "Mengelola Burnout Akademik dengan Pendekatan Qur'ani", 
    content: "Tekanan tugas dan skripsi seringkali membuat mahasiswa mengalami kelelahan mental (burnout). Mari kita bedah bagaimana konsep tawakkal dan sabar dalam Islam bukan berarti diam, melainkan strategi resiliensi aktif. Pada studi kasus mahasiswa semester akhir di jurnal UI 2025, ditemukan korelasi kuat antara ibadah malam dan ketenangan pengerjaan tugas akhir.",
    likes: 428, 
    comments: 86,
    views: "1.2K",
    isVerified: true,
    tags: ["Burnout", "Psikologi", "Tawakkal"],
    poll: null,
    attachment: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800"
  },
  { 
    id: 2, 
    user: "BEM UPN Veteran Jatim", 
    avatar: "https://i.pravatar.cc/150?u=bem", 
    time: "5 jam yang lalu", 
    category: "Aksi Sosial", 
    title: "VOTING TERBUKA: Penyaluran Dana CSR JAGUAR Bulan Mei", 
    content: "Sebagai bentuk manifestasi Hablum Minannas, kami BEM Universitas Terpadu ingin menggalang suara rekan-rekan untuk prioritas penyaluran dana sosial bulan ini. Mohon partisipasinya untuk memilih opsi di bawah:",
    likes: 312, 
    comments: 45,
    views: "890",
    isVerified: true,
    tags: ["Sosial", "Voting", "CSR"],
    poll: {
      totalVotes: 1420,
      options: [
        { label: "Bantuan UKT Mahasiswa Terdampak", votes: 65, selected: true },
        { label: "Perbaikan Fasilitas Sanitasi Kampus", votes: 20, selected: false },
        { label: "Bantuan Modal Usaha Mahasiswa (BUMM)", votes: 15, selected: false }
      ]
    },
    attachment: "https://images.unsplash.com/photo-1559027615-cd2671c15d82?q=80&w=800"
  },
  { 
    id: 3, 
    user: "Ahmad Jarwo", 
    avatar: "https://i.pravatar.cc/150?u=ahmad", 
    time: "1 hari yang lalu", 
    category: "Refleksi Ayat", 
    title: "Sharing: Perjalanan Menemukan Ketenangan Lewat Tahajjud Saat Skripsi", 
    content: "Bulan lalu adalah titik terendah saya dalam perkuliahan. Skripsi mandek, masalah keluarga datang bertubi-tubi. Saya mulai mencoba merutinkan tahajjud seperti yang disarankan fitur AI JAGUAR. Luar biasa dampaknya pada mental saya...",
    likes: 856, 
    comments: 124,
    views: "3.4K",
    isVerified: false,
    tags: ["Tahajjud", "Sharing", "Skripsi"],
    poll: null,
    attachment: "https://images.unsplash.com/photo-1507692049790-de58290a4334?q=80&w=800"
  }
]

const upcomingEvents = [
  { title: "Seminar Resiliensi Akademik", date: "12 Mei, 19:00 WIB", type: "Gedung Giri Santika", lat: "-7.333", lng: "112.789" },
  { title: "Gathering Komunitas JAGUAR Jatim", date: "15 Mei, 08:00 WIB", type: "Creative Space UPN", lat: "-7.334", lng: "112.788" },
  { title: "Workshop NLP for Mental Health", date: "20 Mei, 13:00 WIB", type: "Lab Informatika Lt. 2", lat: "-7.335", lng: "112.787" }
]

const activeUsers = [
  { name: "Siti Aminah", role: "Peer Counselor", points: "4.2K XP", status: "Online", avatar: "https://i.pravatar.cc/150?u=siti" },
  { name: "Rizky Firmansyah", role: "Contributor", points: "3.8K XP", status: "Offline", avatar: "https://i.pravatar.cc/150?u=rizky" },
  { name: "Anisa Fitri", role: "Active Member", points: "2.1K XP", status: "Online", avatar: "https://i.pravatar.cc/150?u=anisa" },
]

const trendingTopics = [
  { tag: "#ResiliensiMahasiswa", count: "1.2K diskusi" },
  { tag: "#TawakkalSkripsi", count: "850 diskusi" },
  { tag: "#TahajjudChallenge", count: "640 diskusi" },
  { tag: "#BantuUKT", count: "420 diskusi" }
]
</script>

<template>
  <div class="min-h-screen bg-slate-50 pt-40 pb-32 font-sans relative overflow-hidden">
    <!-- Academic Grid Pattern background -->
    <div class="absolute inset-0 bg-[radial-gradient(#cbd5e1_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-30 pointer-events-none -z-10"></div>
    
    <div class="container-custom">
      
      <!-- LIVE ACTIVITY TICKER -->
      <div class="bg-emerald-900 text-white py-3.5 px-6 rounded-xl mb-8 overflow-hidden relative shadow-md">
         <div class="flex items-center gap-4 whitespace-nowrap animate-marquee">
            <span v-for="act in [...liveActivities, ...liveActivities]" :key="act" class="text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
               <Zap :size="12" class="text-emerald-400 animate-pulse" /> {{ act }} <span class="mx-8 opacity-25">|</span>
            </span>
         </div>
      </div>

      <!-- FORUM METRIC CARDS -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
         <div v-for="s in stats" :key="s.label" class="bg-white border border-gray-150 p-6 shadow-sm rounded-xl hover:border-emerald-500 transition-all duration-300">
            <p class="text-[9px] font-bold text-gray-400 uppercase tracking-widest font-sans">{{ s.label }}</p>
            <p class="text-2xl font-black text-gray-900 font-sans mt-1.5">{{ s.value }}</p>
            <p :class="['text-[10px] font-bold mt-1.5 font-sans', s.trend.startsWith('+') ? 'text-emerald-600' : 'text-rose-600']">{{ s.trend }} dari bln lalu</p>
         </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
         
         <!-- LEFT COLUMN: NAV & MAPS -->
         <aside class="lg:col-span-3 space-y-6">
            <!-- Navigation -->
            <div class="bg-white border border-gray-150 p-6 shadow-sm rounded-xl">
               <h3 class="text-xs font-bold text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-3 mb-4 font-sans">Eksplorasi Forum</h3>
               <nav class="space-y-1 font-sans font-bold">
                  <button class="w-full text-left px-4 py-3 bg-emerald-800 text-white text-xs rounded-lg shadow-md">SEMUA FORUM</button>
                  <button class="w-full text-left px-4 py-3 text-xs text-gray-650 hover:bg-gray-50 hover:text-emerald-850 rounded-lg transition-colors">PAKAR MENJAWAB</button>
                  <button class="w-full text-left px-4 py-3 text-xs text-gray-655 hover:bg-gray-50 hover:text-emerald-850 rounded-lg transition-colors">AKSI SOSIAL</button>
                  <button class="w-full text-left px-4 py-3 text-xs text-gray-655 hover:bg-gray-50 hover:text-emerald-850 rounded-lg transition-colors">SHARING ALUMNI</button>
               </nav>
            </div>

            <!-- GOOGLE MAPS INTEGRATION -->
            <div class="bg-white border border-gray-150 shadow-sm rounded-xl overflow-hidden">
               <div class="p-4 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
                  <h3 class="text-xs font-bold text-gray-950 uppercase tracking-widest flex items-center gap-2 font-sans">
                     <MapIcon :size="16" class="text-emerald-700 animate-pulse" /> LOKASI KEGIATAN KAMPUS
                  </h3>
                  <button class="text-emerald-700 hover:text-emerald-950"><Navigation :size="14" /></button>
               </div>
               <div class="relative h-[300px]">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.3481498114253!2d112.78440787588237!3d-7.314749871923186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fac7a976d8ef%3A0x6339001306b83f3e!2sUPN%20Veteran%20Jawa%20Timur!5e0!3m2!1sid!2sid!4v1715260000000!5m2!1sid!2sid" 
                    width="100%" 
                    height="100%" 
                    style="border:0;" 
                    allowfullscreen="" 
                    loading="lazy" 
                    referrerpolicy="no-referrer-when-downgrade"
                  ></iframe>
                  <!-- Map Overlay Points -->
                  <div class="absolute top-4 left-4 bg-white/95 backdrop-blur-sm p-3 border border-gray-200 shadow-lg rounded-lg max-w-[170px] pointer-events-none">
                     <p class="text-[9px] font-bold text-emerald-800 uppercase mb-1 flex items-center gap-1">
                        <Zap :size="10" /> AKTIVITAS LURING
                     </p>
                     <div class="space-y-1.5 mt-2 text-gray-700 font-bold text-[9px] leading-tight">
                        <p>1. Giri Santika (Seminar)</p>
                        <p>2. Lab Informatika (Workshop)</p>
                        <p>3. Creative Space (Gathering)</p>
                     </div>
                  </div>
               </div>
               <div class="p-4 bg-gray-50 border-t border-gray-100">
                  <p class="text-[10px] text-gray-400 font-sans italic">Peta menunjukkan lokasi aktual kegiatan komunitas JAGUAR di sekitar kampus UPN Veteran Jatim.</p>
               </div>
            </div>

            <!-- Trending Topics -->
            <div class="bg-white border border-gray-150 p-6 rounded-xl">
               <h3 class="text-xs font-bold text-gray-800 uppercase tracking-widest border-b border-gray-100 pb-3 mb-4 font-sans">Topik Terhangat</h3>
               <div class="space-y-4">
                  <div v-for="t in trendingTopics" :key="t.tag" class="flex justify-between items-center group cursor-pointer font-sans">
                     <div>
                        <p class="text-xs font-bold text-gray-750 group-hover:text-emerald-800 transition-colors">{{ t.tag }}</p>
                        <p class="text-[9px] text-gray-400 uppercase font-bold mt-0.5">{{ t.count }}</p>
                     </div>
                     <ArrowUpRight :size="14" class="text-emerald-500" />
                  </div>
               </div>
            </div>
         </aside>

         <!-- MIDDLE FEED: PACKED WITH POSTS AND INTERACTIVE CARDS -->
         <main class="lg:col-span-6 space-y-6">
            <!-- Post Creation Box -->
            <div class="bg-white border border-gray-150 p-6 shadow-sm rounded-xl">
               <div class="flex gap-4">
                  <img src="https://i.pravatar.cc/150?u=ahmad" class="w-12 h-12 rounded-xl object-cover" alt="Jarwo" />
                  <div class="flex-1 font-sans">
                     <textarea placeholder="Bagikan refleksi, pertanyaan, atau aksi sosial Anda hari ini..." class="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs font-sans focus:ring-emerald-500 focus:border-emerald-500 transition-all resize-none h-28 outline-none"></textarea>
                     <div class="flex justify-between items-center mt-4">
                        <div class="flex gap-4">
                           <button class="flex items-center gap-2 text-xs font-bold text-gray-450 hover:text-emerald-850 transition-colors"><MapPin :size="16" /> Lokasi</button>
                           <button class="flex items-center gap-2 text-xs font-bold text-gray-455 hover:text-emerald-855 transition-colors"><Tag :size="16" /> Label</button>
                        </div>
                        <button class="px-6 py-2.5 bg-emerald-800 hover:bg-emerald-950 text-white font-bold text-xs uppercase tracking-widest rounded-lg shadow-md transition-colors">Kirim Postingan</button>
                     </div>
                  </div>
               </div>
            </div>

            <!-- Main Post List -->
            <article v-for="post in posts" :key="post.id" class="bg-white border border-gray-150 shadow-sm overflow-hidden rounded-xl group hover:border-emerald-500 transition-all duration-300">
               <div class="p-8">
                  <div class="flex justify-between items-start mb-6 font-sans">
                     <div class="flex gap-4">
                        <img :src="post.avatar" alt="Avatar" class="w-11 h-11 object-cover rounded-xl border border-gray-150" />
                        <div>
                           <h4 class="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                              {{ post.user }}
                              <span v-if="post.isVerified" class="text-[8px] bg-emerald-50 text-emerald-800 border border-emerald-100 px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">Verifikator AI</span>
                           </h4>
                           <p class="text-[9px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">{{ post.time }} • <span class="text-emerald-700">{{ post.category }}</span></p>
                        </div>
                     </div>
                     <button class="text-gray-400 hover:text-gray-600"><MoreHorizontal :size="18" /></button>
                  </div>

                  <div class="space-y-4 font-sans">
                     <h3 class="text-lg font-bold text-gray-900 leading-tight uppercase">{{ post.title }}</h3>
                     <p class="text-xs text-gray-600 leading-relaxed">{{ post.content }}</p>
                     
                     <!-- Interactive Poll Card -->
                     <div v-if="post.poll" class="bg-gray-50 border border-gray-200 p-6 rounded-xl space-y-4">
                        <div class="flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase border-b border-gray-150 pb-3 mb-2">
                           <span class="flex items-center gap-1.5 text-emerald-800"><CheckSquare :size="14" /> VOTE RESILIENSI</span>
                           <span>{{ post.poll.totalVotes }} Suara</span>
                        </div>
                        <div class="space-y-3 font-sans">
                           <div v-for="opt in post.poll.options" :key="opt.label" class="space-y-1.5 cursor-pointer group/opt">
                              <div class="flex justify-between text-xs font-bold text-gray-700">
                                 <span>{{ opt.label }}</span>
                                 <span class="text-emerald-850">{{ opt.votes }}%</span>
                              </div>
                              <div class="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                 <div class="h-full bg-emerald-600 group-hover/opt:bg-emerald-700 transition-colors" :style="{ width: `${opt.votes}%` }"></div>
                              </div>
                           </div>
                        </div>
                     </div>

                     <!-- Optional Attachment Image -->
                     <div v-if="post.attachment" class="relative rounded-xl overflow-hidden border border-gray-100 shadow-sm aspect-video">
                        <img :src="post.attachment" alt="Post media" class="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                     </div>

                     <!-- Post Tags -->
                     <div class="flex flex-wrap gap-2 pt-2">
                        <span v-for="t in post.tags" :key="t" class="text-[9px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
                           #{{ t }}
                        </span>
                     </div>
                  </div>
               </div>

               <!-- Post Action Footer -->
               <div class="bg-gray-50 border-t border-gray-100 px-8 py-4 flex justify-between items-center text-[11px] font-bold text-gray-450 font-sans">
                  <div class="flex items-center gap-6">
                     <button class="flex items-center gap-2 hover:text-emerald-750 transition-colors"><Heart :size="16" /> {{ post.likes }}</button>
                     <button class="flex items-center gap-2 hover:text-emerald-750 transition-colors"><MessageCircle :size="16" /> {{ post.comments }}</button>
                     <span class="flex items-center gap-1.5 text-gray-400 font-semibold"><Eye :size="16" /> {{ post.views }}</span>
                  </div>
                  <button class="flex items-center gap-1.5 hover:text-emerald-750 transition-colors"><Share2 :size="16" /> Bagikan</button>
               </div>
            </article>
         </main>

         <!-- RIGHT COLUMN: EVENTS & COUNSELORS -->
         <aside class="lg:col-span-3 space-y-6">
            <!-- Event Calendar Widget -->
            <div class="bg-white border border-gray-150 p-6 shadow-sm rounded-xl space-y-6">
               <h3 class="text-xs font-bold text-gray-800 uppercase tracking-wider border-b border-gray-100 pb-3 flex items-center gap-2 font-sans">
                  <Calendar :size="16" class="text-emerald-700" /> Kegiatan Mendatang
               </h3>
               <div class="space-y-4 font-sans">
                  <div v-for="ev in upcomingEvents" :key="ev.title" class="flex gap-4 p-3 bg-gray-50 border border-gray-150 rounded-xl hover:border-emerald-500 transition-all cursor-pointer">
                     <div class="w-10 h-10 bg-emerald-50 rounded-lg flex flex-col items-center justify-center shrink-0 border border-emerald-100 text-emerald-800 shadow-sm">
                        <MapPin :size="18" />
                     </div>
                     <div class="space-y-1 font-sans">
                        <h4 class="text-xs font-bold text-gray-800 leading-tight">{{ ev.title }}</h4>
                        <p class="text-[9px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">{{ ev.date }}</p>
                        <p class="text-[9px] text-emerald-700 font-bold uppercase tracking-wider">{{ ev.type }}</p>
                     </div>
                  </div>
               </div>
               <button class="w-full py-2.5 border border-gray-200 text-[10px] font-bold text-gray-650 uppercase tracking-widest hover:bg-gray-50 transition-colors rounded-lg font-sans">USULKAN EVENT BARU</button>
            </div>

            <!-- Active Peer Counselors -->
            <div class="bg-white border border-gray-150 p-6 shadow-sm rounded-xl space-y-6">
               <h3 class="text-xs font-bold text-gray-800 uppercase tracking-wider border-b border-gray-100 pb-3 flex items-center gap-2 font-sans">
                  <Users :size="16" class="text-emerald-700" /> Konselor Sebaya Aktif
               </h3>
               <div class="space-y-4 font-sans">
                  <div v-for="user in activeUsers" :key="user.name" class="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-150">
                     <div class="flex items-center gap-3">
                        <div class="relative w-9 h-9">
                           <img :src="user.avatar" alt="Counselor avatar" class="w-full h-full object-cover rounded-lg border border-gray-200 shadow-sm" />
                           <div :class="['absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border border-white', user.status === 'Online' ? 'bg-emerald-500' : 'bg-gray-400']" />
                        </div>
                        <div>
                           <h4 class="text-xs font-bold text-gray-800 leading-tight">{{ user.name }}</h4>
                           <p class="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{{ user.role }}</p>
                        </div>
                     </div>
                     <span class="text-[9px] font-bold text-emerald-750 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">{{ user.points }}</span>
                  </div>
               </div>
            </div>

            <!-- Corporate CSR Contribution Info Card -->
            <div class="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white p-6 shadow-sm rounded-xl relative overflow-hidden">
               <div class="absolute inset-0 bg-[radial-gradient(#e2e8f0_0.5px,transparent_0.5px)] [background-size:16px_16px] opacity-10 pointer-events-none"></div>
               <div class="relative z-10 space-y-4 font-sans">
                  <div class="flex items-center gap-2 border-b border-emerald-800/60 pb-3">
                     <Shield :size="16" class="text-emerald-400" />
                     <h3 class="text-[10px] font-bold uppercase tracking-widest text-emerald-250">Dana Donasi Sosial JAGUAR</h3>
                  </div>
                  <p class="text-[11px] leading-relaxed opacity-90">Setiap kebaikan dan pencapaian resiliensi kognitif dikonversikan menjadi dana donasi sosial beasiswa UPN Veteran Jatim untuk kesejahteraan sesama.</p>
                  <button class="w-full py-2.5 bg-white text-emerald-950 hover:bg-emerald-50 text-[10px] font-bold uppercase tracking-widest rounded-lg shadow-sm transition-colors mt-2">Daftar Kontribusi Sosial</button>
               </div>
            </div>
         </aside>
      </div>

    </div>
  </div>
</template>

<style scoped>
.animate-marquee {
  animation: marquee 30s linear infinite;
}
</style>
