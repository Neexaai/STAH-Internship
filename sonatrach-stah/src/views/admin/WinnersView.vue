<template>
  <div>
    <div class="section-head">
      <div class="section-title">{{ $t('admin.winnerTitle') }}</div>
      <div class="flex gap-6">
        <button class="btn btn-ghost" @click="store.toast('Exported','success')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg> {{ $t('admin.export') }}</button>
        <button class="btn btn-primary" @click="openForm"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg> {{ $t('admin.addWinner') }}</button>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>{{ $t('reg.trip') }}</th><th>{{ $t('trip.type') }}</th><th>{{ $t('admin.winner') }}</th><th>{{ $t('admin.drawDate') }}</th><th>{{ $t('admin.recordedBy') }}</th></tr></thead>
        <tbody>
          <tr v-if="!store.winners.length"><td colspan="5" class="table-empty">{{ $t('common.noResults') }}</td></tr>
          <tr v-for="w in store.winners" :key="w.id">
            <td><strong>{{ getTrip(w.tripId)?.name }}</strong></td>
            <td>{{ $t('filter.' + getTrip(w.tripId)?.type) }}</td>
            <td><strong>{{ w.empName }}</strong><div class="text-muted text-sm">{{ w.empId }}</div></td>
            <td>{{ w.drawDate }}</td>
            <td>{{ w.recordedBy }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { defineComponent, h, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores/app'

const store = useAppStore()
const { t } = useI18n()
const getTrip = (id) => store.trips.find(t => t.id === id)

function openForm() {
  const WinnerForm = defineComponent({
    emits: ['close'],
    setup(_, { emit }) {
      const form = ref({ tripId: store.trips[0]?.id, empName: '', empId: '', drawDate: new Date().toISOString().slice(0, 10) })
      function save() {
        if (!form.value.empName || !form.value.empId) { store.toast('Fill all fields', 'error'); return }
        store.addWinner({ ...form.value, tripId: parseInt(form.value.tripId) })
        emit('close')
        store.toast(t('admin.saveResults') + ' ✓', 'success')
      }
      return () => h('div', [
        h('div', { class: 'modal-header' }, [h('div', { class: 'modal-title' }, t('admin.addWinner')), h('button', { class: 'icon-btn', onClick: () => emit('close') }, '✕')]),
        h('div', { class: 'modal-body' }, [
          h('div', { class: 'field' }, [h('label', t('reg.trip')), h('select', { class: 'select', value: form.value.tripId, onChange: e => form.value.tripId = e.target.value }, store.trips.map(tr => h('option', { value: tr.id }, tr.name)))]),
          h('div', { class: 'field' }, [h('label', t('admin.empName')), h('input', { class: 'input', value: form.value.empName, onInput: e => form.value.empName = e.target.value })]),
          h('div', { class: 'field' }, [h('label', t('admin.empId')), h('input', { class: 'input', value: form.value.empId, onInput: e => form.value.empId = e.target.value })]),
          h('div', { class: 'field' }, [h('label', t('admin.drawDate')), h('input', { class: 'input', type: 'date', value: form.value.drawDate, onInput: e => form.value.drawDate = e.target.value })])
        ]),
        h('div', { class: 'modal-footer' }, [h('button', { class: 'btn btn-ghost', onClick: () => emit('close') }, t('admin.cancel')), h('button', { class: 'btn btn-primary', onClick: save }, t('admin.saveResults'))])
      ])
    }
  })
  store.openModal(WinnerForm)
}
</script>