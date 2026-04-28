<template>
  <div
    ref="dropdownRef"
    :class="[
      'pkv-dropdown',
      { 'pkv-dropdown--open': isOpen, 'pkv-dropdown--disabled': disabled }
    ]"
  >
    <div class="pkv-dropdown__trigger" @click="toggle">
      {{ displayLabel }}
    </div>
    <div class="pkv-dropdown__menu" @click="onItemClick">
      <template v-for="(opt, i) in options" :key="i">
        <div v-if="opt.separator" class="pkv-dropdown__separator" />
        <div v-else class="pkv-dropdown__item" :data-value="opt.value">
          {{ opt.label }}
        </div>
      </template>
      <div
        v-if="manageLabel || $slots.manage"
        class="pkv-dropdown__manage"
        @click.stop="onManage"
      >
        <slot name="manage">{{ manageLabel }}</slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  options: { type: Array, required: true },
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Select…' },
  disabled: { type: Boolean, default: false },
  manageLabel: { type: String, default: '' }
});
const emit = defineEmits(['update:modelValue', 'manage']);

const isOpen = ref(false);
const dropdownRef = ref(null);

const displayLabel = computed(() => {
  const selected = props.options.find(
    (o) => !o.separator && o.value === props.modelValue
  );
  return selected ? selected.label : props.placeholder;
});

function toggle(event) {
  event.stopPropagation();
  if (props.disabled) return;
  isOpen.value = !isOpen.value;
}

function close() {
  isOpen.value = false;
}

function onItemClick(event) {
  const item = event.target.closest('.pkv-dropdown__item');
  if (!item) return;
  const value = item.dataset.value;
  const text = item.textContent;
  isOpen.value = false;
  emit('update:modelValue', value);
}

function onManage() {
  isOpen.value = false;
  emit('manage');
}

function onDocumentClick(event) {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    close();
  }
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick);
});

onUnmounted(() => {
  document.removeEventListener('click', onDocumentClick);
});
</script>

<style>
@import '../vanilla/dropdown/dropdown.css';
</style>
