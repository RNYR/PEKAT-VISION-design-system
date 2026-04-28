<template>
  <button :class="['pkv-button', `pkv-button--${variant}`]" @click="$emit('click', $event)">
    <slot />
  </button>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'danger', 'secondary', 'subtle'].includes(v)
  }
});
defineEmits(['click']);
</script>

<style>
@import '../vanilla/button/button.css';
</style>
