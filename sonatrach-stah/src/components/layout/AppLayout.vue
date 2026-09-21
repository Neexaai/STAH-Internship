<template>
  <div class="app-layout">
    <aside class="sidebar">
      <div class="brand">
        <img src="@/assets/images/logo.png" alt="SONATRACH" class="brand-logo">
        <div class="brand-text">
          <div class="brand-title">SONATRACH</div>
          <div class="brand-sub">{{ $t('sidebar.sub') }}</div>
        </div>
      </div>
      <nav class="nav-list">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-item"
          :class="{ active: isActive(item.to) }"
        >
          <span v-html="item.icon"></span>
          <span class="nav-label">{{ $t(item.label) }}</span>
        </router-link>
      </nav>
      <div class="sidebar-footer">
        <img 
          :src="store.role === 'admin' ? userAdminLogo : userLogo" 
          :alt="store.role === 'admin' ? 'Admin' : 'User'" 
          class="role-logo"
        >
        <div class="user-info">
          <div class="user-name">{{ store.employee.name }}</div>
          <div class="user-role">{{ store.role === 'admin' ? $t('login.admin') : $t('login.employee') }}</div>
        </div>
      </div>
    </aside>
    
    <div class="main-area">
      <header class="topbar">
        <div class="page-title">{{ pageTitleText }}</div>
        <div class="topbar-spacer"></div>
        <div class="lang-switch">
          <button v-for="l in ['ar','fr','en']" :key="l" :class="{ active: store.lang === l }" @click="changeLang(l)">{{ l.toUpperCase() }}</button>
        </div>
        <button class="icon-btn theme-btn" @click="store.toggleTheme()" title="Theme">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
        </button>
        <button class="icon-btn logout-btn" @click="handleLogout" title="Logout">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
        </button>
      </header>
      
      <main class="content">
        <router-view />
      </main>
    </div>
    
    <AppModal />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores/app'
import AppModal from '@/components/ui/AppModal.vue'

// Import role-specific logos
import userLogo from '@/assets/images/user-logo.png'
import userAdminLogo from '@/assets/images/admin-logo.png'

const store = useAppStore()
const route = useRoute()
const router = useRouter()
const { locale, t } = useI18n()

const icons = {
  dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>',
  trips: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7"/></svg>',
  reg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  profile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  draw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></svg>',
  winners: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>',
  logs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>'
}

const employeeNav = [
  { to: '/dashboard', label: 'nav.dashboard', icon: icons.dashboard },
  { to: '/trips', label: 'nav.trips', icon: icons.trips },
  { to: '/registrations', label: 'nav.registrations', icon: icons.reg },
  { to: '/profile', label: 'nav.profile', icon: icons.profile }
]

const adminNav = [
  { to: '/admin/dashboard', label: 'nav.dashboard', icon: icons.dashboard },
  { to: '/admin/trips', label: 'nav.manageTrips', icon: icons.trips },
  { to: '/admin/registrations', label: 'nav.manageRegistrations', icon: icons.reg },
  { to: '/admin/draw', label: 'nav.draw', icon: icons.draw },
  { to: '/admin/winners', label: 'nav.winners', icon: icons.winners },
  { to: '/admin/logs', label: 'nav.logs', icon: icons.logs }
]

const navItems = computed(() => store.role === 'employee' ? employeeNav : adminNav)

const titleMap = {
  '/dashboard': 'nav.dashboard', 
  '/trips': 'nav.trips', 
  '/registrations': 'nav.registrations', 
  '/profile': 'nav.profile',
  '/admin/dashboard': 'nav.dashboard', 
  '/admin/trips': 'nav.manageTrips', 
  '/admin/registrations': 'nav.manageRegistrations',
  '/admin/draw': 'nav.draw', 
  '/admin/winners': 'nav.winners', 
  '/admin/logs': 'nav.logs'
}

const pageTitleText = computed(() => {
  const base = route.path.replace(/\/\d+$/, '')
  const key = titleMap[base] || titleMap[route.path] || 'nav.dashboard'
  return t(key)
})

function isActive(path) {
  if (path === '/dashboard' && store.role === 'admin') return false
  if (path === '/admin/dashboard' && store.role === 'employee') return false
  return route.path === path || route.path.startsWith(path + '/')
}

function changeLang(l) {
  store.setLang(l)
  locale.value = l
}

function handleLogout() {
  store.logout()
  router.push('/')
}
</script>

<style scoped>
.app-layout { display: flex; min-height: 100vh; }
.sidebar { width: 240px; background: var(--bg-elev); border-inline-end: 1px solid var(--border); padding: 16px 12px; position: sticky; top: 0; height: 100vh; display: flex; flex-direction: column; gap: 2px; }
.brand { display: flex; align-items: center; gap: 10px; padding: 4px 8px 14px; border-bottom: 1px solid var(--border); margin-bottom: 8px; }
.brand-logo { width: 40px; height: 40px; object-fit: contain; border-radius: var(--r); flex-shrink: 0; }
.brand-title { font-size: 13px; font-weight: 700; letter-spacing: .3px; }
.brand-sub { font-size: 11px; color: var(--text-muted); }
.nav-list { display: flex; flex-direction: column; gap: 2px; flex: 1; }
.nav-item { display: flex; align-items: center; gap: 10px; padding: 9px 10px; border-radius: var(--r-sm); color: var(--text-muted); font-weight: 500; font-size: 13px; text-decoration: none; transition: all 0.2s ease; }
.nav-item:hover { background: var(--bg-soft); color: var(--text); transform: translateX(2px); }
[dir="rtl"] .nav-item:hover { transform: translateX(-2px); }
.nav-item.active { background: var(--primary-50); color: var(--primary); font-weight: 600; }
[data-theme="dark"] .nav-item.active { color: var(--accent); }
.nav-item span:first-child { width: 16px; height: 16px; flex-shrink: 0; display: flex; }
.nav-item span:first-child :deep(svg) { width: 16px; height: 16px; }
.sidebar-footer { margin-top: auto; padding: 10px 8px; border-top: 1px solid var(--border); display: flex; align-items: center; gap: 10px; }
.role-logo { 
  width: 36px; 
  height: 36px; 
  border-radius: var(--r-sm); 
  object-fit: cover;
  flex-shrink: 0;
  border: 1px solid var(--border);
}
.user-name { font-weight: 600; font-size: 12px; }
.user-role { font-size: 10px; color: var(--text-muted); }
.main-area { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.topbar { height: 52px; background: var(--bg-elev); border-bottom: 1px solid var(--border); display: flex; align-items: center; padding: 0 20px; gap: 10px; position: sticky; top: 0; z-index: 10; }
.page-title { font-size: 15px; font-weight: 700; }
.topbar-spacer { flex: 1; }
.icon-btn { width: 32px; height: 32px; border-radius: var(--r-sm); display: grid; place-items: center; color: var(--text-muted); border: 1px solid var(--border); background: var(--bg-elev); transition: all 0.2s ease; position: relative; overflow: hidden; }
.icon-btn::before { content: ''; position: absolute; inset: 0; background: currentColor; opacity: 0; transition: opacity 0.2s; }
.icon-btn:hover { transform: translateY(-1px); box-shadow: 0 2px 8px rgba(0,0,0,.08); }
.icon-btn:hover::before { opacity: 0.05; }
.theme-btn:hover { color: var(--primary); border-color: var(--primary); background: var(--primary-50); box-shadow: 0 2px 12px rgba(11,61,145,.15); }
.logout-btn:hover { color: var(--danger); border-color: var(--danger); background: var(--danger-50); box-shadow: 0 2px 12px rgba(220,38,38,.15); }
.lang-switch { display: flex; gap: 2px; background: var(--bg-soft); padding: 2px; border-radius: var(--r-sm); }
.lang-switch button { padding: 4px 8px; font-size: 11px; font-weight: 600; color: var(--text-muted); border-radius: var(--r-sm); transition: all 0.2s ease; }
.lang-switch button:hover { color: var(--text); background: var(--bg-elev); }
.lang-switch button.active { background: var(--bg-elev); color: var(--text); box-shadow: 0 1px 2px rgba(0,0,0,.06); }
.content { padding: 20px; max-width: 1360px; width: 100%; margin: 0 auto; }
@media (max-width: 900px) {
  .sidebar { width: 60px; padding: 12px 6px; }
  .nav-label, .brand-text, .user-info { display: none; }
  .brand { justify-content: center; padding: 4px 0 12px; }
  .sidebar-footer { justify-content: center; }
  .nav-item { justify-content: center; }
  .nav-item:hover { transform: none; }
}
</style>