<template>
  <div class="pkv-pagination">
    <div class="pkv-pagination__left">
      <span class="pkv-pagination__label">Items per page:</span>
      <div class="pkv-pagination__controls">
        <button
          v-for="size in pageSizeOptions"
          :key="size"
          :class="['pkv-pagination__btn', { 'pkv-pagination__btn--active': size === pageSize }]"
          @click="changePageSize(size)"
        >
          {{ size }}
        </button>
      </div>
      <span class="pkv-pagination__info">
        Showing {{ startItem }}–{{ endItem }} of {{ totalItems }}
      </span>
    </div>
    <div class="pkv-pagination__right">
      <div class="pkv-pagination__controls">
        <button
          class="pkv-pagination__btn"
          :disabled="currentPage === 1"
          @click="goToPage(currentPage - 1)"
        >
          Prev
        </button>
        <button
          class="pkv-pagination__btn"
          :disabled="currentPage === totalPages"
          @click="goToPage(currentPage + 1)"
        >
          Next
        </button>
      </div>
      <div class="pkv-pagination__numbers">
        <template v-for="(page, i) in pageList" :key="i">
          <span v-if="page === '...'" class="pkv-pagination__ellipsis">...</span>
          <button
            v-else
            :class="['pkv-pagination__btn', { 'pkv-pagination__btn--active': page === currentPage }]"
            @click="goToPage(page)"
          >
            {{ page }}
          </button>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  currentPage: { type: Number, default: 1 },
  pageSize: { type: Number, default: 25 },
  totalItems: { type: Number, default: 0 },
  pageSizeOptions: { type: Array, default: () => [10, 25, 50, 100] }
});
const emit = defineEmits(['pageChange', 'pageSizeChange']);

const totalPages = computed(() => Math.ceil(props.totalItems / props.pageSize) || 1);
const startItem = computed(() => (props.currentPage - 1) * props.pageSize + 1);
const endItem = computed(() => Math.min(props.currentPage * props.pageSize, props.totalItems));

const pageList = computed(() => {
  const tp = totalPages.value;
  const cp = props.currentPage;
  if (tp <= 7) {
    return Array.from({ length: tp }, (_, i) => i + 1);
  }
  const pages = [1];
  if (cp > 3) pages.push('...');
  const rangeStart = Math.max(2, cp - 1);
  const rangeEnd = Math.min(tp - 1, cp + 1);
  for (let i = rangeStart; i <= rangeEnd; i++) pages.push(i);
  if (cp < tp - 2) pages.push('...');
  pages.push(tp);
  return pages;
});

function goToPage(page) {
  if (page < 1 || page > totalPages.value || page === props.currentPage) return;
  emit('pageChange', page);
}

function changePageSize(size) {
  if (size === props.pageSize) return;
  emit('pageSizeChange', size);
}
</script>

<style>
@import '../vanilla/pagination/pagination.css';
</style>
