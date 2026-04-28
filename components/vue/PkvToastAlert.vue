<template>
  <!-- Renderless: toast notifications are injected into the DOM by the vanilla singleton -->
</template>

<script>
import { PkvToast } from '../vanilla/toast-alert/toast-alert.js';

const PkvToastAlert = {
  name: 'PkvToastAlert',
  methods: {
    success(message, duration = 3000) {
      return PkvToast.success(message, duration);
    },
    error(message, duration = 3000) {
      return PkvToast.error(message, duration);
    },
    info(message, duration = 3000) {
      return PkvToast.info(message, duration);
    }
  }
};

PkvToastAlert.success = PkvToast.success;
PkvToastAlert.error = PkvToast.error;
PkvToastAlert.info = PkvToast.info;

export default PkvToastAlert;
</script>

<style>
@import '../vanilla/toast-alert/toast-alert.css';
</style>
