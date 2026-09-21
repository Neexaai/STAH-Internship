<template>
  <div>
    <div class="section-head">
      <div><div class="section-title">{{ $t('trips.title') }}</div><div class="section-sub">{{ $t('trips.sub') }}</div></div>
      <div class="tabs">
        <button v-for="f in ['all','national','international','religious']" :key="f" class="tab" :class="{ active: store.filter === f }" @click="store.filter = f">{{ $t('filter.' + f) }}</button>
      </div>
    </div>
    <div class="grid grid-3">
      <div v-if="!filtered.length" class="card text-center text-muted" style="grid-column:1/-1;padding:32px">{{ $t('common.noResults') }}</div>
      <div v-for="tr in filtered" :key="tr.id" class="trip-card">
        <div class="trip-img" :style="{ backgroundImage: `url(${tr.image})` }">
          <div class="trip-type-badge">{{ $t('filter.' + tr.type) }}</div>
        </div>
        <div class="trip-body">
          <div class="trip-title">{{ tr.name }}</div>
          <div class="trip-dest">{{ tr.destination }}</div>
          <div class="trip-meta">
            <div><span>{{ $t('trip.date') }}</span><span>{{ tr.date }}</span></div>
            <div><span>{{ $t('trip.deadline') }}</span><span>{{ tr.deadline }}</span></div>
            <div><span>{{ $t('trip.places') }}</span><span>{{ tr.places }}</span></div>
            <div><span>{{ $t('trip.status') }}</span><span><StatusBadge :trip-status="tr.status" /></span></div>
          </div>
        </div>
        <div class="trip-footer">
          <router-link :to="`/trips/${tr.id}`" class="btn btn-soft">{{ $t('admin.details') }}</router-link>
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
const filtered = computed(() => store.trips.filter(t => store.filter === 'all' || t.type === store.filter))
</script>