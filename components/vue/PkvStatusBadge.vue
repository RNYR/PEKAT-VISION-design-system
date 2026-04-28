<template>
  <span
    class="pkv-status-badge"
    :class="badgeClass"
    :style="customColor ? { background: customColor } : {}"
  >
    {{ label }}
  </span>
</template>

<script setup>
import { computed } from 'vue';

const STATUS_MAP = {
  Feasibility: 'feas',
  Development: 'devel',
  Sales: 'sales',
  Customer: 'onsite',
  Loaned: 'loaned'
};

const props = defineProps({
  label: { type: String, required: true },
  statusKey: { type: String, default: '' },
  customColor: { type: String, default: '' }
});

const badgeClass = computed(() => {
  const key = props.statusKey || STATUS_MAP[props.label] || 'custom';
  return `pkv-status-badge--${key}`;
});
</script>

<style>
@import '../vanilla/status-badge/status-badge.css';
</style>
