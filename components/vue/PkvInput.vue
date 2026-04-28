<template>
  <input
    :type="type"
    :class="['pkv-input', variant ? `pkv-input--${variant}` : '']"
    :placeholder="placeholder"
    :value="modelValue"
    @input="$emit('update:modelValue', $event.target.value)"
  />
</template>

<script setup>
defineProps({
  type: { type: String, default: 'text' },
  placeholder: { type: String, default: '' },
  modelValue: { type: String, default: '' },
  variant: { type: String, default: '' }
});
defineEmits(['update:modelValue']);
</script>

<style>
@import '../vanilla/input/input.css';
</style>
