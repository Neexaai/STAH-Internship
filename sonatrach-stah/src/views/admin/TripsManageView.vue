<template>
  <div>
    <div class="section-head">
      <div class="section-title">{{ $t('nav.manageTrips') }}</div>
      <button class="btn btn-primary" @click="openForm()"><span v-html="plusIcon"></span> {{ $t('admin.createTrip') }}</button>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>{{ $t('admin.tripName') }}</th><th>{{ $t('trip.destination') }}</th><th>{{ $t('trip.type') }}</th><th>{{ $t('trip.date') }}</th><th>{{ $t('trip.deadline') }}</th><th>{{ $t('trip.places') }}</th><th>{{ $t('admin.chanceParam') }}</th><th>{{ $t('trip.status') }}</th><th>{{ $t('admin.actions') }}</th></tr></thead>
        <tbody>
          <tr v-for="tr in store.trips" :key="tr.id">
            <td><strong>{{ tr.name }}</strong></td>
            <td class="text-muted">{{ tr.destination }}</td>
            <td>{{ $t('filter.' + tr.type) }}</td>
            <td>{{ tr.date }}</td>
            <td>{{ tr.deadline }}</td>
            <td>{{ tr.places }}</td>
            <td><span class="badge badge-info">{{ tr.chanceParameter }}</span></td>
            <td><StatusBadge :trip-status="tr.status" /></td>
            <td><button class="btn btn-ghost" style="padding:5px 8px" @click="openForm(tr)"><span v-html="editIcon"></span></button></td>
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
import StatusBadge from '@/components/ui/StatusBadge.vue'

const store = useAppStore()
const { t } = useI18n()
const plusIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>'
const editIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>'

function openForm(trip = null) {
  const TripForm = defineComponent({
    emits: ['close'],
    setup(_, { emit }) {
      const form = ref({
        name: trip?.name || '', 
        destination: trip?.destination || '', 
        type: trip?.type || 'national',
        date: trip?.date || '', 
        deadline: trip?.deadline || '', 
        places: trip?.places || 10,
        chanceParameter: trip?.chanceParameter || 5,
        exclusionPeriodYears: trip?.exclusionPeriodYears || 5
      })
      
      function save() {
        if (!form.value.name || !form.value.destination) { 
          store.toast('Fill required fields', 'error')
          return 
        }
        const data = { 
          ...form.value, 
          image: trip?.image || 'https://images.unsplash.com/photo-500x300?auto=format&fit=crop' 
        }
        if (trip) store.updateTrip(trip.id, data)
        else store.addTrip(data)
        emit('close')
        store.toast(t('admin.save') + ' ✓', 'success')
      }
      
      return () => h('div', [
        h('div', { class: 'modal-header' }, [
          h('div', { class: 'modal-title' }, trip ? t('admin.editTrip') : t('admin.createTrip')), 
          h('button', { class: 'icon-btn', onClick: () => emit('close') }, '✕')
        ]),
        h('div', { class: 'modal-body' }, [
          h('div', { class: 'field' }, [
            h('label', t('admin.tripName')), 
            h('input', { class: 'input', value: form.value.name, onInput: e => form.value.name = e.target.value })
          ]),
          h('div', { class: 'field' }, [
            h('label', t('admin.destination')), 
            h('input', { class: 'input', value: form.value.destination, onInput: e => form.value.destination = e.target.value })
          ]),
          h('div', { class: 'grid grid-2' }, [
            h('div', { class: 'field' }, [
              h('label', t('trip.type')), 
              h('select', { class: 'select', value: form.value.type, onChange: e => form.value.type = e.target.value }, [
                h('option', { value: 'national' }, t('filter.national')), 
                h('option', { value: 'international' }, t('filter.international')), 
                h('option', { value: 'religious' }, t('filter.religious'))
              ])
            ]),
            h('div', { class: 'field' }, [
              h('label', t('admin.places')), 
              h('input', { class: 'input', type: 'number', value: form.value.places, onInput: e => form.value.places = parseInt(e.target.value) })
            ])
          ]),
          h('div', { class: 'grid grid-2' }, [
            h('div', { class: 'field' }, [
              h('label', t('admin.date')), 
              h('input', { class: 'input', type: 'date', value: form.value.date, onInput: e => form.value.date = e.target.value })
            ]),
            h('div', { class: 'field' }, [
              h('label', t('admin.deadline')), 
              h('input', { class: 'input', type: 'date', value: form.value.deadline, onInput: e => form.value.deadline = e.target.value })
            ])
          ]),
          h('div', { class: 'grid grid-2' }, [
            h('div', { class: 'field' }, [
              h('label', t('admin.chanceParam')), 
              h('input', { class: 'input', type: 'number', value: form.value.chanceParameter, min: 0, max: 100, onInput: e => form.value.chanceParameter = parseInt(e.target.value) }),
              h('div', { class: 'text-muted text-sm mt-6' }, t('admin.chanceParamHelp'))
            ]),
            h('div', { class: 'field' }, [
              h('label', t('admin.exclusionPeriod')), 
              h('input', { class: 'input', type: 'number', value: form.value.exclusionPeriodYears, min: 0, onInput: e => form.value.exclusionPeriodYears = parseInt(e.target.value) }),
              h('div', { class: 'text-muted text-sm mt-6' }, t('admin.years'))
            ])
          ])
        ]),
        h('div', { class: 'modal-footer' }, [
          h('button', { class: 'btn btn-ghost', onClick: () => emit('close') }, t('admin.cancel')), 
          h('button', { class: 'btn btn-primary', onClick: save }, t('admin.save'))
        ])
      ])
    }
  })
  store.openModal(TripForm, 'modal-lg')
}
</script>