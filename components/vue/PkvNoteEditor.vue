<template>
  <div :class="['pkv-note-editor', stateClass]">
    <input
      ref="inputRef"
      v-model="inputValue"
      class="pkv-note-editor__input"
      :placeholder="placeholder"
      :readonly="!isEditing"
      @click="onInputClick"
      @keydown="onKeydown"
    />
    <button
      v-if="showEdit"
      class="pkv-note-editor__btn pkv-note-editor__btn--edit"
      title="Edit"
      @click="enterEditMode"
    >
      &#x270E;
    </button>
    <button
      v-if="showDelete"
      class="pkv-note-editor__btn pkv-note-editor__btn--del"
      title="Delete"
      @click="onDelete"
    >
      &times;
    </button>
    <button
      v-if="isEditing"
      class="pkv-note-editor__btn pkv-note-editor__btn--save"
      title="Save"
      @click="onSave"
    >
      &#x2713;
    </button>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue';

const props = defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Add a note...' }
});
const emit = defineEmits(['update:modelValue', 'save', 'delete']);

const inputRef = ref(null);
const inputValue = ref(props.modelValue);
const originalValue = ref(props.modelValue);
const isEditing = ref(false);

watch(
  () => props.modelValue,
  (val) => {
    inputValue.value = val;
    originalValue.value = val;
  }
);

const hasNote = computed(() => !!inputValue.value.trim());

const stateClass = computed(() => {
  if (isEditing.value) return 'pkv-note-editor--editing';
  if (hasNote.value) return 'pkv-note-editor--has-note pkv-note-editor--readonly';
  return 'pkv-note-editor--empty';
});

const showEdit = computed(() => hasNote.value && !isEditing.value);
const showDelete = computed(() => hasNote.value && !isEditing.value);

function onInputClick() {
  if (!hasNote.value) enterEditMode();
}

function enterEditMode() {
  isEditing.value = true;
  originalValue.value = inputValue.value;
  nextTick(() => inputRef.value?.focus());
}

function onSave() {
  const newValue = inputValue.value.trim();
  inputValue.value = newValue;
  originalValue.value = newValue;
  emit('update:modelValue', newValue);
  emit('save', newValue);
  isEditing.value = false;
}

function onDelete() {
  inputValue.value = '';
  originalValue.value = '';
  emit('update:modelValue', '');
  emit('delete');
  isEditing.value = false;
}

function onKeydown(e) {
  if (e.key === 'Enter') {
    onSave();
  } else if (e.key === 'Escape') {
    inputValue.value = originalValue.value;
    isEditing.value = false;
  }
}
</script>

<style>
@import '../vanilla/note-editor/note-editor.css';
</style>
