<template>
  <div :class="['pkv-card', variant ? `pkv-card--${variant}` : '']">
    <div v-if="title || $slots.default">
      <h2 v-if="title" class="pkv-card__title">{{ title }}</h2>
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({
  variant: { type: String, default: '' },
  title: { type: String, default: '' }
});
</script>

<style>
@import '../vanilla/card/card.css';
</style>
