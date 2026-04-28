<template>
  <div
    ref="filterRef"
    :class="['pkv-filter-menu', { 'pkv-filter-menu--open': isOpen }]"
  >
    <button
      class="pkv-filter-menu__trigger"
      aria-label="Filter"
      :aria-expanded="isOpen"
      @click="toggle"
    >
      <slot name="trigger">☰</slot>
    </button>
    <div class="pkv-filter-menu__menu" @click="onMenuClick">
      <label
        v-for="opt in options"
        :key="opt.value"
        class="pkv-filter-menu__option"
      >
        <input
          type="checkbox"
          :value="opt.value"
          :checked="isChecked(opt.value)"
          @change="toggleValue(opt.value)"
        />
        <span>{{ opt.label }}</span>
      </label>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  options: { type: Array, required: true }
});
const emit = defineEmits(['change']);

const isOpen = ref(false);
const filterRef = ref(null);

const checkedSet = ref(
  new Set(props.options.filter((o) => o.checked).map((o) => o.value))
);

function isChecked(value) {
  return checkedSet.value.has(value);
}

function toggleValue(value) {
  const newSet = new Set(checkedSet.value);
  if (newSet.has(value)) {
    newSet.delete(value);
  } else {
    newSet.add(value);
  }
  checkedSet.value = newSet;
  emit('change', newSet);
}

function onMenuClick(event) {
  const option = event.target.closest('.pkv-filter-menu__option');
  if (!option) return;
  const checkbox = option.querySelector('input[type="checkbox"]');
  if (!checkbox) return;
  if (event.target !== checkbox) {
    event.preventDefault();
    toggleValue(checkbox.value);
  }
}

function toggle(event) {
  event.stopPropagation();
  isOpen.value = !isOpen.value;
}

function close() {
  isOpen.value = false;
}

function onDocumentClick(event) {
  if (filterRef.value && !filterRef.value.contains(event.target)) {
    close();
  }
}

function onKeydown(event) {
  if (event.key === 'Escape') close();
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick);
  document.addEventListener('keydown', onKeydown);
});

onUnmounted(() => {
  document.removeEventListener('click', onDocumentClick);
  document.removeEventListener('keydown', onKeydown);
});
</script>

<style>
@import '../vanilla/filter-menu/filter-menu.css';
</style>
