<template>
  <div>
    <div class="section-head">
      <div>
        <div class="section-title">{{ $t('reg.title') }}</div>
        <div class="section-sub">{{ $t('reg.statusNote') }}</div>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th>{{ $t('reg.trip') }}</th><th>{{ $t('trip.destination') }}</th><th>{{ $t('trip.type') }}</th>
          <th>{{ $t('trip.date') }}</th><th>{{ $t('reg.date') }}</th><th>{{ $t('reg.status') }}</th>
        </tr></thead>
        <tbody>
          <tr v-if="!store.myRegistrations.length"><td colspan="6" class="table-empty">{{ $t('common.noResults') }}</td></tr>
          <tr v-for="r in store.myRegistrations" :key="r.id">
            <td><strong>{{ getTrip(r.tripId)?.name }}</strong></td>
            <td class="text-muted">{{ getTrip(r.tripId)?.destination }}</td>
            <td>{{ $t('filter.' + getTrip(r.tripId)?.type) }}</td>
            <td>{{ getTrip(r.tripId)?.date }}</td>
            <td>{{ r.date }}</td>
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