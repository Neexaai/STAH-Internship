<template>
  <div class="login-wrap">
    <div class="login-card">
      <div class="login-header">
        <div class="brand">
          <img src="@/assets/images/logo.png" alt="SONATRACH" class="brand-logo">
          <div>
            <div class="brand-title">SONATRACH · STAH</div>
            <div class="brand-sub">{{ $t('login.subtitle') }}</div>
          </div>
        </div>
        <div class="lang-switch">
          <button v-for="l in ['ar','fr','en']" :key="l" :class="{ active: store.lang === l }" @click="changeLang(l)">{{ l.toUpperCase() }}</button>
        </div>
      </div>
      
      <h1 class="login-title">{{ $t('login.title') }}</h1>
      <p class="login-sub">{{ $t('login.sub') }}</p>
      
      <div class="field">
        <label>{{ $t('login.employeeId') }}</label>
        <input class="input" v-model="empId" @keyup.enter="login">
      </div>
      <div class="field">
        <label>{{ $t('login.password') }}</label>
        <input class="input" type="password" v-model="password" @keyup.enter="login">
      </div>
      
      <button class="btn btn-primary btn-block mt-12" @click="login">
        {{ $t('login.continue') }}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
      </button>
      
      <div class="role-switch">
        <button :class="{ active: role === 'employee' }" @click="switchRole('employee')">{{ $t('login.employee') }}</button>
        <button :class="{ active: role === 'admin' }" @click="switchRole('admin')">{{ $t('login.admin') }}</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores/app'

const store = useAppStore()
const router = useRouter()
const { t, locale } = useI18n()

const empId = ref('EMP-001245')
const password = ref('emp123')
const role = ref('employee')

function switchRole(r) {
  role.value = r
  if (r === 'admin') {
    empId.value = 'ADMIN-001'
    password.value = 'admin123'
  } else {
    empId.value = 'EMP-001245'
    password.value = 'emp123'
  }
}

function changeLang(l) {
  store.setLang(l)
  locale.value = l
}

function login() {
  if (!empId.value.trim() || !password.value.trim()) {
    store.toast(t('login.fillAll'), 'error')
    return
  }
  
  store.login(empId.value.trim(), password.value.trim(), role.value)
  store.toast(t('dash.welcome') + ' ' + store.employee.name, 'success')
  router.push(role.value === 'admin' ? '/admin/dashboard' : '/dashboard')
}
</script>

<style scoped>
.login-wrap {
  min-height: 100vh;
  display: grid;
  place-items: center;
  position: relative;
  padding: 24px;
  overflow: hidden;
}
.login-wrap::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url('@/assets/images/login-bg.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  filter: blur(8px) brightness(0.7);
  transform: scale(1.1);
  z-index: 0;
}
.login-wrap::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.3);
  z-index: 1;
}
.login-card {
  width: 100%;
  max-width: 420px;
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: 32px 28px;
  box-shadow: 0 20px 60px rgba(0,0,0,.3);
  position: relative;
  z-index: 2;
}
.login-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 24px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}
.brand-logo {
  width: 48px;
  height: 48px;
  object-fit: contain;
  border-radius: var(--r);
}
.brand-title {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: .3px;
}
.brand-sub {
  font-size: 12px;
  color: var(--text-muted);
}
.lang-switch {
  display: flex;
  gap: 2px;
  background: var(--bg-soft);
  padding: 2px;
  border-radius: var(--r-sm);
}
.lang-switch button {
  padding: 4px 8px;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-muted);
  border-radius: var(--r-sm);
  transition: all 0.15s;
}
.lang-switch button:hover {
  color: var(--text);
}
.lang-switch button.active {
  background: var(--bg-elev);
  color: var(--text);
  box-shadow: 0 1px 2px rgba(0,0,0,.06);
}
.login-title {
  font-size: 18px;
  font-weight: 700;
  margin: 4px 0;
}
.login-sub {
  color: var(--text-muted);
  margin-bottom: 20px;
  font-size: 13px;
}
.role-switch {
  display: flex;
  background: var(--bg-soft);
  border-radius: var(--r-sm);
  padding: 3px;
  margin-top: 16px;
  gap: 3px;
}
.role-switch button {
  flex: 1;
  padding: 7px 10px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-muted);
  border-radius: var(--r-sm);
  transition: all 0.15s;
}
.role-switch button.active {
  background: var(--bg-elev);
  color: var(--text);
  box-shadow: 0 1px 2px rgba(0,0,0,.06);
}
.mt-12 {
  margin-top: 12px;
}
</style>