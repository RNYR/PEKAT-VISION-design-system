<template>
  <div class="pkv-tabs">
    <div class="pkv-tabs__list" role="tablist">
      <button
        v-for="(tab, i) in tabs"
        :key="i"
        :class="['pkv-tabs__tab', { 'pkv-tabs__tab--active': i === activeIndex }]"
        role="tab"
        :aria-selected="i === activeIndex"
        @click="switchTo(i)"
      >
        {{ tab.label }}
      </button>
    </div>
    <div
      v-for="(tab, i) in tabs"
      :key="i"
      :class="['pkv-tabs__panel', { 'pkv-tabs__panel--active': i === activeIndex }]"
      role="tabpanel"
    >
      {{ tab.content }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  tabs: { type: Array, required: true },
  modelValue: { type: Number, default: 0 }
});
const emit = defineEmits(['update:modelValue']);

const activeIndex = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
});

function switchTo(index) {
  if (index < 0 || index >= props.tabs.length) return;
  activeIndex.value = index;
}
</script>

<style>
@import '../vanilla/tabs/tabs.css';
</style>
