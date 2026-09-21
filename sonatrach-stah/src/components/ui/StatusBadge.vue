<template>
  <span class="badge" :class="badgeClass">{{ $t('status.' + statusKey) }}</span>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '@/stores/app'

const props = defineProps({
  registration: { type: Object, default: null },
  tripStatus: { type: String, default: '' }
})

const store = useAppStore()

const statusKey = computed(() => {
  if (props.registration) return store.getRegStatus(props.registration)
  return props.tripStatus
})

const badgeClass = computed(() => {
  const map = { open: 'badge-success', closed: 'badge-danger', submitted: 'badge-warning', accepted: 'badge-success', rejected: 'badge-danger' }
  return map[statusKey.value] || 'badge-neutral'
})
</script>