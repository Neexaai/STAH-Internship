<template>
  <div v-if="trip">
    <button class="btn btn-ghost mb-14" @click="$router.push('/trips')">← {{ $t('detail.back') }}</button>
    <div class="detail-hero" :style="{ backgroundImage: `url(${trip.image})` }">
      <div class="detail-hero-content">
        <span class="badge badge-info" style="margin-bottom:6px">{{ $t('filter.' + trip.type) }}</span>
        <h2>{{ trip.name }}</h2>
        <p>{{ trip.destination }}</p>
      </div>
    </div>
    <div class="grid grid-2">
      <div class="card">
        <div class="section-title mb-12">{{ $t('trip.description') }}</div>
        <p class="text-muted" style="line-height:1.7;font-size:13px">{{ trip.description }}</p>
        <div class="mt-16">
          <button v-if="myReg" class="btn btn-ghost" disabled>{{ $t('trip.registered') }}</button>
          <button v-else-if="trip.status === 'closed'" class="btn btn-ghost" disabled>{{ $t('trip.closed') }}</button>
          <button v-else class="btn btn-primary" @click="register">{{ $t('trip.register') }}</button>
        </div>
      </div>
      <div class="card">
        <div class="section-title mb-12">{{ $t('admin.details') }}</div>
        <div class="info-row"><span class="label">{{ $t('trip.destination') }}</span><span class="value">{{ trip.destination }}</span></div>
        <div class="info-row"><span class="label">{{ $t('trip.type') }}</span><span class="value">{{ $t('filter.' + trip.type) }}</span></div>
        <div class="info-row"><span class="label">{{ $t('trip.date') }}</span><span class="value">{{ trip.date }}</span></div>
        <div class="info-row"><span class="label">{{ $t('trip.deadline') }}</span><span class="value">{{ trip.deadline }}</span></div>
        <div class="info-row"><span class="label">{{ $t('trip.places') }}</span><span class="value">{{ trip.places }} {{ $t('admin.winners') }}</span></div>
        <div class="info-row"><span class="label">{{ $t('trip.status') }}</span><span class="value"><StatusBadge :trip-status="trip.status" /></span></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, defineComponent, h } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores/app'
import StatusBadge from '@/components/ui/StatusBadge.vue'

const store = useAppStore()
const route = useRoute()
const { t } = useI18n()

const trip = computed(() => store.trips.find(t => t.id === parseInt(route.params.id)))
const myReg = computed(() => store.registrations.find(r => r.empId === store.employee.id && r.tripId === trip.value?.id))

function register() {
  store.registerForTrip(trip.value.id)
  const ConfirmModal = defineComponent({
    emits: ['close'],
    setup(_, { emit }) {
      return () => h('div', [
        h('div', { class: 'modal-header' }, [
          h('div', { class: 'modal-title' }, t('detail.confirmTitle')),
          h('button', { class: 'icon-btn', onClick: () => emit('close') }, '✕')
        ]),
        h('div', { class: 'modal-body text-center' }, [
          h('div', { style: 'width:56px;height:56px;border-radius:var(--r);background:var(--success-50);color:var(--success);display:grid;place-items:center;margin:0 auto 14px' }, '✓'),
          h('h3', { style: 'margin:0 0 6px;font-size:16px' }, trip.value.name),
          h('p', { class: 'text-muted', style: 'font-size:13px' }, t('detail.confirmMsg'))
        ]),
        h('div', { class: 'modal-footer' }, [
          h('button', { class: 'btn btn-primary', onClick: () => emit('close') }, t('detail.ok'))
        ])
      ])
    }
  })
  store.openModal(ConfirmModal)
  store.toast(t('detail.confirmTitle'), 'success')
}
</script>