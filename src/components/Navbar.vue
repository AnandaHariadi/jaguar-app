<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Search, Globe, ChevronDown, Menu, X, User, Bell } from 'lucide-vue-next'

const isScrolled = ref(false)
const isMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))

const navLinks = [
  { name: 'TENTANG KAMI', path: '/landing' },
  { name: 'DASHBOARD', path: '/dashboard' },
  { name: 'DETEKSI MOOD', path: '/mood' },
  { name: 'JURNAL', path: '/journal' },
  { name: 'GAMIFIKASI', path: '/gamifikasi' },
  { name: 'KOMUNITAS', path: '/komunitas' },
]
</script>

<template>
  <header 
    :class="[
      'fixed top-0 left-0 w-full z-[100] transition-all duration-500',
      isScrolled ? 'translate-y-[-40px]' : 'translate-y-0'
    ]"
  >
    <!-- TOP BAR -->
    <div class="h-10 bg-emerald-900 flex items-center justify-between px-6 md:px-10 lg:px-20 text-white">
      <div class="flex items-center gap-6 text-[10px] font-bold tracking-widest uppercase opacity-90">
        <span class="flex items-center gap-2">
          <Globe :size="12" class="text-emerald-400" /> INDONESIA
        </span>
        <span class="hidden md:block opacity-30">|</span>
        <span class="hidden md:block">RESILIENSI AKADEMIK NASIONAL</span>
      </div>
      <div class="flex items-center gap-4 text-[10px] font-bold opacity-90">
        <span>SABTU, 9 MEI 2026</span>
      </div>
    </div>

    <!-- MAIN NAV (UNIFIED) -->
    <nav 
      :class="[
        'w-full bg-white transition-all duration-300 px-6 md:px-10 lg:px-20 flex items-center justify-between border-b border-gray-100 shadow-sm',
        isScrolled ? 'h-20 shadow-lg' : 'h-24'
      ]"
    >
      <!-- Logo Section -->
      <router-link to="/landing" class="flex items-center gap-4 group">
        <div class="relative h-12 md:h-14 overflow-hidden">
          <img 
            src="/logo.png" 
            alt="JAGUAR Logo" 
            class="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105"
            onerror="this.src='https://img.icons8.com/color/96/jaguar.png'"
          />
        </div>
        <div class="h-10 w-[1px] bg-gray-250 hidden md:block" />
        <div class="hidden md:flex flex-col">
          <span class="text-2xl font-black text-emerald-850 tracking-tighter leading-none font-sans">JAGUAR</span>
          <span class="text-[8px] font-bold text-emerald-600 uppercase tracking-[0.4em] mt-1.5 font-sans">RESILIENSI DIGITAL</span>
        </div>
      </router-link>

      <!-- Desktop Links -->
      <div class="hidden xl:flex items-center gap-8 h-full">
        <router-link 
          v-for="link in navLinks" 
          :key="link.path" 
          :to="link.path"
          class="h-full flex items-center text-[11px] font-sans font-bold text-gray-700 hover:text-emerald-800 uppercase tracking-widest relative group/link transition-colors"
          active-class="text-emerald-800 active-link"
        >
          {{ link.name }}
          <div class="absolute bottom-0 left-0 w-0 h-[3px] bg-emerald-600 transition-all duration-300 group-hover/link:w-full active-line" />
        </router-link>
      </div>

      <!-- Action Area (Search + Login) -->
      <div class="flex items-center gap-4 md:gap-8">
        <div class="hidden md:flex items-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus-within:border-emerald-500 focus-within:bg-white transition-all">
          <Search :size="16" class="text-gray-400" />
          <input type="text" placeholder="Cari..." class="bg-transparent border-none focus:ring-0 text-xs font-sans w-24 lg:w-40 placeholder:text-gray-450 outline-none" />
        </div>
        
        <div class="flex items-center gap-4">
          <button class="text-gray-400 hover:text-emerald-800 transition-colors relative md:hidden">
            <Search :size="20" />
          </button>
          
          <div class="h-6 w-[1px] bg-gray-200 hidden md:block" />
          
          <button class="flex items-center gap-2 group">
            <div class="w-9 h-9 rounded-lg bg-gray-55 border border-gray-200 flex items-center justify-center text-emerald-800 group-hover:bg-emerald-800 group-hover:text-white transition-all overflow-hidden shadow-sm">
              <User :size="18" />
            </div>
            <span class="text-xs font-bold text-gray-800 uppercase tracking-widest hidden lg:block font-sans">LOGIN</span>
          </button>
          
          <button class="xl:hidden text-gray-800" @click="isMenuOpen = !isMenuOpen">
            <Menu v-if="!isMenuOpen" :size="24" />
            <X v-else :size="24" />
          </button>
        </div>
      </div>
    </nav>

    <!-- Mobile Menu -->
    <transition name="slide">
      <div v-if="isMenuOpen" class="xl:hidden fixed inset-0 top-[144px] bg-white z-[90] p-10 flex flex-col gap-8 shadow-2xl overflow-y-auto">
        <router-link 
          v-for="link in navLinks" 
          :key="link.path" 
          :to="link.path"
          class="text-xl font-black text-gray-800 uppercase tracking-tighter border-b border-gray-100 pb-4 hover:text-emerald-800 transition-colors"
          @click="isMenuOpen = false"
        >
          {{ link.name }}
        </router-link>
        <button class="bg-emerald-850 hover:bg-emerald-950 text-white py-4 rounded-lg font-bold uppercase tracking-widest mt-4 text-xs font-sans shadow-md">
          MASUK KE AKUN
        </button>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.active-link .active-line {
  width: 100% !important;
}
.slide-enter-active, .slide-leave-active { transition: transform 0.5s ease; }
.slide-enter-from, .slide-leave-to { transform: translateX(100%); }
</style>
