<template>
  <div>
    <div class="grid grid-4 mb-14">
      <div class="card stat-card"><div class="stat-label">{{ $t('stat.activeTrips') }}</div><div class="stat-value">{{ store.activeTripsCount }}</div></div>
      <div class="card stat-card"><div class="stat-label">{{ $t('stat.totalReg') }}</div><div class="stat-value">{{ store.registrations.length }}</div></div>
      <div class="card stat-card"><div class="stat-label">{{ $t('stat.upcoming') }}</div><div class="stat-value">{{ store.upcomingTrips.length }}</div></div>
      <div class="card stat-card"><div class="stat-label">{{ $t('stat.pendingDraws') }}</div><div class="stat-value">{{ store.pendingDrawsCount }}</div></div>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <div class="section-title mb-12">{{ $t('admin.recentReg') }}</div>
        <table style="width:100%"><tbody>
          <tr v-for="r in recentRegs" :key="r.id">
            <td style="padding:8px 0"><strong style="font-size:12px">{{ r.empName }}</strong><div class="text-muted text-sm">{{ r.empId }}</div></td>
            <td style="padding:8px 6px;font-size:12px">{{ getTrip(r.tripId)?.name }}</td>
            <td style="padding:8px 6px" class="text-muted">{{ r.date }}</td>
            <td style="padding:8px 0;text-align:end"><StatusBadge :registration="r" /></td>
          </tr>
        </tbody></table>
      </div>
      <div class="card">
        <div class="section-title mb-12">{{ $t('dash.upcoming') }}</div>
        <div class="flex flex-col gap-10">
          <div v-for="tr in store.upcomingTrips.slice(0,4)" :key="tr.id" class="flex items-center gap-10" style="padding:8px;border-radius:var(--r-sm);background:var(--bg-soft)">
            <div :style="{ width:'40px',height:'40px',borderRadius:'var(--r-sm)',backgroundImage:`url(${tr.image})`,backgroundSize:'cover',backgroundPosition:'center',flexShrink:0 }"></div>
            <div style="flex:1;min-width:0"><div style="font-weight:600;font-size:12px">{{ tr.name }}</div><div class="text-muted text-sm">{{ tr.destination }} · {{ tr.date }}</div></div>
            <StatusBadge :trip-status="tr.status" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '@/stores/app'
import StatusBadge from '@/components/ui/StatusBadge.vue'
const store = useAppStore()
const getTrip = (id) => store.trips.find(t => t.id === id)
const recentRegs = computed(() => [...store.registrations].reverse().slice(0, 5))
</script>