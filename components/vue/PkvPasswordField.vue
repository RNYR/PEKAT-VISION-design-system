<template>
  <div class="pkv-password-field">
    <input
      :type="visible ? 'text' : 'password'"
      class="pkv-password-field__input"
      :placeholder="placeholder"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <button
      type="button"
      class="pkv-password-field__toggle"
      :aria-label="visible ? 'Hide password' : 'Show password'"
      @click="visible = !visible"
    >
      {{ visible ? '🔒' : '👁' }}
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue';

defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: '' }
});
defineEmits(['update:modelValue']);

const visible = ref(false);
</script>

<style>
@import '../vanilla/password-field/password-field.css';
</style>
