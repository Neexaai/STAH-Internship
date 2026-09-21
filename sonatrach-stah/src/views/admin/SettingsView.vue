<template>
  <div class="card" style="max-width:680px">
    <div class="section-title mb-14">{{ $t('admin.settingsTitle') }}</div>
    <div class="field">
      <label>{{ $t('admin.chanceParam') }}</label>
      <input class="input" type="number" v-model.number="form.chanceParameter" min="0" max="100">
      <div class="text-muted text-sm mt-6">0 – 100</div>
    </div>
    <div class="field">
      <label>{{ $t('admin.exclusionPeriod') }}</label>
      <input class="input" type="number" v-model.number="form.exclusionPeriodYears" min="0">
      <div class="text-muted text-sm mt-6">Years</div>
    </div>
    <div class="mt-16">
      <button class="btn btn-primary" @click="save">{{ $t('admin.saveChanges') }}</button>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores/app'

const store = useAppStore()
const { t } = useI18n()
const form = reactive({ ...store.settings })

function save() {
  store.saveSettings({ ...form })
  store.toast(t('admin.changesSaved'), 'success')
}
</script>