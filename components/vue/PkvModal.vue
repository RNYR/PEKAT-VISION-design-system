<template>
  <div :class="['pkv-modal', { 'pkv-modal--show': modelValue }]" @click="onOverlayClick">
    <div class="pkv-modal__box" @click.stop>
      <h2 v-if="title" class="pkv-modal__title">{{ title }}</h2>
      <slot />
    </div>
  </div>
</template>

<script setup>
import { watch, onUnmounted } from 'vue';

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '' }
});
const emit = defineEmits(['update:modelValue']);

let previousBodyOverflow = '';
let previousBodyPaddingRight = '';

function lockBodyScroll() {
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  previousBodyOverflow = document.body.style.overflow;
  previousBodyPaddingRight = document.body.style.paddingRight;
  document.body.style.overflow = 'hidden';
  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  }
}

function unlockBodyScroll() {
  document.body.style.overflow = previousBodyOverflow;
  document.body.style.paddingRight = previousBodyPaddingRight;
}

function onOverlayClick() {
  emit('update:modelValue', false);
}

function onKeyDown(event) {
  if (event.key === 'Escape') {
    emit('update:modelValue', false);
  }
}

watch(
  () => props.modelValue,
  (isOpen) => {
    if (isOpen) {
      lockBodyScroll();
      document.addEventListener('keydown', onKeyDown);
    } else {
      unlockBodyScroll();
      document.removeEventListener('keydown', onKeyDown);
    }
  },
  { immediate: true }
);

onUnmounted(() => {
  unlockBodyScroll();
  document.removeEventListener('keydown', onKeyDown);
});
</script>

<style>
@import '../vanilla/modal/modal.css';
</style>
