<template>
  <div>
    <div class="section-head"><div class="section-title">{{ $t('admin.logTitle') }}</div></div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>{{ $t('admin.dateTime') }}</th><th>{{ $t('admin.user') }}</th><th>{{ $t('admin.action') }}</th><th>{{ $t('admin.relatedTrip') }}</th></tr></thead>
        <tbody>
          <tr v-for="(l, i) in store.logs" :key="i">
            <td class="text-muted">{{ l.date }}</td>
            <td><strong>{{ l.user }}</strong></td>
            <td>{{ l.action }}</td>
            <td>{{ l.trip }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { useAppStore } from '@/stores/app'
const store = useAppStore()
</script>