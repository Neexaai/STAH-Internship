<template>
  <Teleport to="body">
    <div v-if="store.modalOpen" class="modal-backdrop" @click.self="store.closeModal()">
      <div class="modal" :class="store.modalSize">
        <component :is="store.modalContent" @close="store.closeModal()" />
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { useAppStore } from '@/stores/app'
const store = useAppStore()
</script>