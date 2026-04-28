<template>
  <div ref="rootRef" class="pkv-color-picker">
    <canvas ref="svCanvas" class="pkv-color-picker__sv" width="192" height="120"></canvas>
    <canvas ref="hueCanvas" class="pkv-color-picker__hue" width="192" height="16"></canvas>
    <div class="pkv-color-picker__preview-row">
      <div ref="previewRef" class="pkv-color-picker__preview"></div>
      <input ref="hexInput" class="pkv-color-picker__hex" type="text" maxlength="7" />
    </div>
    <div class="pkv-color-picker__actions">
      <button ref="applyRef" class="pkv-color-picker__apply">Apply</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { PkvColorPicker } from '../vanilla/color-picker/color-picker.js';

const props = defineProps({
  modelValue: { type: String, default: '' }
});
const emit = defineEmits(['update:modelValue', 'apply']);

const rootRef = ref(null);
const svCanvas = ref(null);
const hueCanvas = ref(null);
const previewRef = ref(null);
const hexInput = ref(null);
const applyRef = ref(null);

let picker = null;

onMounted(() => {
  picker = new PkvColorPicker(rootRef.value, {
    onApply: (color) => {
      emit('update:modelValue', color);
      emit('apply', color);
    }
  });
  if (props.modelValue) {
    picker.setColor(props.modelValue);
  }
});

watch(
  () => props.modelValue,
  (val) => {
    if (picker && val) {
      picker.setColor(val);
    }
  }
);
</script>

<style>
@import '../vanilla/color-picker/color-picker.css';
</style>
