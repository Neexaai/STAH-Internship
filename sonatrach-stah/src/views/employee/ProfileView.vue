<template>
  <div class="card" style="max-width:680px">
    <div class="flex items-center gap-14 mb-14">
      <div class="avatar">
        <svg v-if="store.role === 'admin'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 15l-2 5l9-9l-9-9l2 5z"/>
          <path d="M20.5 12.5L22 14l-1.5 1.5"/>
        </svg>
        <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
      </div>
      <div>
        <h2 style="font-size:18px">{{ store.employee.name }}</h2>
        <p class="text-muted" style="margin-top:3px;font-size:12px">{{ store.employee.id }} · {{ store.employee.department }}</p>
      </div>
    </div>
    <div class="info-row"><span class="label">{{ $t('login.employeeId') }}</span><span class="value">{{ store.employee.id }}</span></div>
    <div class="info-row"><span class="label">{{ $t('prof.department') }}</span><span class="value">{{ store.employee.department }}</span></div>
    <div class="info-row"><span class="label">{{ $t('prof.division') }}</span><span class="value">{{ store.employee.division }}</span></div>
    <div class="info-row"><span class="label">{{ $t('prof.recruitment') }}</span><span class="value">{{ store.employee.recruitmentDate }}</span></div>
    <div class="info-row"><span class="label">{{ $t('prof.years') }}</span><span class="value">{{ store.employee.yearsOfService }}</span></div>
  </div>
</template>

<script setup>
import { useAppStore } from '@/stores/app'
const store = useAppStore()
</script>

<style scoped>
.avatar { 
  width: 56px; 
  height: 56px; 
  border-radius: var(--r); 
  background: linear-gradient(135deg, #6ea8ff, #0b3d91); 
  color: #fff; 
  display: grid; 
  place-items: center; 
  font-weight: 700; 
  font-size: 18px;
  flex-shrink: 0;
}
</style>