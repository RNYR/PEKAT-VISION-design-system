<template>
  <table class="pkv-table">
    <thead>
      <tr>
        <th v-for="(header, i) in headers" :key="i" :class="colClasses[i]">
          {{ header }}
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, ri) in rows" :key="ri">
        <td v-for="(cell, ci) in row" :key="ci" :class="colClasses[ci]">
          {{ cell }}
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
defineProps({
  headers: { type: Array, required: true },
  rows: { type: Array, required: true },
  colClasses: { type: Array, default: () => [] }
});
</script>

<style>
@import '../vanilla/table/table.css';
</style>
