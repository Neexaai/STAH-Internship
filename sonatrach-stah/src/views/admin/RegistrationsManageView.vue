<template>
  <div>
    <div class="section-head">
      <div class="section-title">{{ $t('nav.manageRegistrations') }}</div>
      <button class="btn btn-ghost" @click="store.toast('Exported to CSV','success')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg> {{ $t('admin.export') }}</button>
    </div>
    <div class="table-wrap">
      <div class="table-toolbar">
        <div class="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <input :placeholder="$t('admin.searchEmp')" v-model="store.adminSearch">
        </div>
      </div>
      <table>
        <thead><tr><th>{{ $t('admin.empName') }}</th><th>{{ $t('admin.empId') }}</th><th>{{ $t('reg.trip') }}</th><th>{{ $t('trip.type') }}</th><th>{{ $t('reg.date') }}</th><th>{{ $t('reg.status') }}</th><th>{{ $t('admin.actions') }}</th></tr></thead>
        <tbody>
          <tr v-if="!filtered.length"><td colspan="7" class="table-empty">{{ $t('common.noResults') }}</td></tr>
          <tr v-for="r in filtered" :key="r.id">
            <td><strong>{{ r.empName }}</strong></td>
            <td class="text-muted">{{ r.empId }}</td>
            <td>{{ getTrip(r.tripId)?.name }}</td>
            <td>{{ $t('filter.' + getTrip(r.tripId)?.type) }}</td>
            <td>{{ r.date }}</td>
            <td><StatusBadge :registration="r" /></td>
            <td><button class="btn btn-ghost" style="padding:5px 8px" @click="showDetail(r)">{{ $t('admin.details') }}</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed, defineComponent, h } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores/app'
import StatusBadge from '@/components/ui/StatusBadge.vue'

const store = useAppStore()
const { t } = useI18n()
const getTrip = (id) => store.trips.find(t => t.id === id)
const filtered = computed(() => {
  const q = store.adminSearch.toLowerCase()
  return store.registrations.filter(r => !q || r.empName.toLowerCase().includes(q) || r.empId.toLowerCase().includes(q) || getTrip(r.tripId)?.name.toLowerCase().includes(q))
})

function showDetail(r) {
  const tr = getTrip(r.tripId)
  const Detail = defineComponent({
    emits: ['close'],
    setup(_, { emit }) {
      return () => h('div', [
        h('div', { class: 'modal-header' }, [h('div', { class: 'modal-title' }, t('admin.registrationDetails')), h('button', { class: 'icon-btn', onClick: () => emit('close') }, '✕')]),
        h('div', { class: 'modal-body' }, [
          ['admin.empName', r.empName], ['admin.empId', r.empId], ['reg.trip', tr?.name], ['trip.destination', tr?.destination], ['trip.type', t('filter.' + tr?.type)], ['trip.date', tr?.date], ['reg.date', r.date]
        ].map(([k, v]) => h('div', { class: 'info-row' }, [h('span', { class: 'label' }, t(k)), h('span', { class: 'value' }, v)]))),
        h('div', { class: 'modal-footer' }, [h('button', { class: 'btn btn-primary', onClick: () => emit('close') }, t('common.close'))])
      ])
    }
  })
  store.openModal(Detail)
}
</script>