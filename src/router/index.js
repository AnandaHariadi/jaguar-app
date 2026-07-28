import { createRouter, createWebHashHistory } from 'vue-router'
import LandingPage from '../pages/LandingPage.vue'
import DashboardPage from '../pages/DashboardPage.vue'
import MoodTrackerPage from '../pages/MoodTrackerPage.vue'
import JournalPage from '../pages/JournalPage.vue'
import GamifikasiPage from '../pages/GamifikasiPage.vue'
import KomunitasPage from '../pages/KomunitasPage.vue'

const routes = [
  { path: '/', component: LandingPage },
  { path: '/landing', component: LandingPage },
  { path: '/dashboard', component: DashboardPage },
  { path: '/mood', component: MoodTrackerPage },
  { path: '/journal', component: JournalPage },
  { path: '/gamifikasi', component: GamifikasiPage },
  { path: '/komunitas', component: KomunitasPage },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
