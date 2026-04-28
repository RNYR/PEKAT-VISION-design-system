<template>
  <div class="pkv-empty-state">
    <div class="pkv-empty-state__icon">{{ icon }}</div>
    <div class="pkv-empty-state__title">{{ title }}</div>
    <div class="pkv-empty-state__desc">{{ description }}</div>
    <div v-if="$slots.action" class="pkv-empty-state__action">
      <slot name="action" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  icon: { type: String, default: '' },
  title: { type: String, default: '' },
  description: { type: String, default: '' }
});
</script>

<style>
@import '../vanilla/empty-state/empty-state.css';
</style>
