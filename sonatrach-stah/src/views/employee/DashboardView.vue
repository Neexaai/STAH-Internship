<template>
  <div>
    <div class="card mb-14">
      <div class="flex items-center justify-between" style="gap:14px;flex-wrap:wrap">
        <div>
          <h2 style="font-size:20px">{{ $t('dash.welcome') }} {{ store.employee.name }}</h2>
          <p class="text-muted" style="margin-top:4px;font-size:12px">{{ $t('dash.summary') }}</p>
        </div>
        <div class="flex gap-6">
          <span class="badge badge-info">{{ store.employee.department }}</span>
          <span class="badge badge-neutral">{{ store.employee.id }}</span>
        </div>
      </div>
    </div>

    <div class="grid grid-3 mb-14">
      <div class="card stat-card"><div class="stat-label">{{ $t('dash.available') }}</div><div class="stat-value">{{ store.openTrips.length }}</div></div>
      <div class="card stat-card"><div class="stat-label">{{ $t('dash.myReg') }}</div><div class="stat-value">{{ store.myRegistrations.length }}</div></div>
      <div class="card stat-card"><div class="stat-label">{{ $t('dash.upcoming') }}</div><div class="stat-value">{{ store.upcomingTrips.length }}</div></div>
    </div>

    <div class="section-head">
      <div><div class="section-title">{{ $t('dash.available') }}</div><div class="section-sub">{{ $t('trips.sub') }}</div></div>
      <router-link to="/trips" class="btn btn-ghost">{{ $t('dash.viewAll') }}</router-link>
    </div>
    <div class="grid grid-3">
      <div v-for="tr in store.openTrips.slice(0,3)" :key="tr.id" class="trip-card">
        <div class="trip-img" :style="{ backgroundImage: `url(${tr.image})` }">
          <div class="trip-type-badge">{{ $t('filter.' + tr.type) }}</div>
        </div>
        <div class="trip-body">
          <div class="trip-title">{{ tr.name }}</div>
          <div class="trip-dest">{{ tr.destination }}</div>
          <div class="trip-meta">
            <div><span>{{ $t('trip.date') }}</span><span>{{ tr.date }}</span></div>
            <div><span>{{ $t('trip.places') }}</span><span>{{ tr.places }}</span></div>
          </div>
        </div>
        <div class="trip-footer">
          <router-link :to="`/trips/${tr.id}`" class="btn btn-soft">{{ $t('admin.details') }}</router-link>
        </div>
      </div>
    </div>

    <div class="section-head">
      <div class="section-title">{{ $t('dash.myReg') }}</div>
      <router-link to="/registrations" class="btn btn-ghost">{{ $t('dash.viewAll') }}</router-link>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>{{ $t('reg.trip') }}</th><th>{{ $t('trip.destination') }}</th><th>{{ $t('trip.date') }}</th><th>{{ $t('reg.status') }}</th></tr></thead>
        <tbody>
          <tr v-if="!store.myRegistrations.length"><td colspan="4" class="table-empty">{{ $t('common.noResults') }}</td></tr>
          <tr v-for="r in store.myRegistrations" :key="r.id">
            <td><strong>{{ getTrip(r.tripId)?.name }}</strong></td>
            <td class="text-muted">{{ getTrip(r.tripId)?.destination }}</td>
            <td>{{ getTrip(r.tripId)?.date }}</td>
            <td><StatusBadge :registration="r" /></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { useAppStore } from '@/stores/app'
import StatusBadge from '@/components/ui/StatusBadge.vue'
const store = useAppStore()
const getTrip = (id) => store.trips.find(t => t.id === id)
</script>