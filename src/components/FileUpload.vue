<script setup lang="ts">
import { ref } from 'vue';
import api from '../services/apiService';

const emit = defineEmits<{
  (e: 'file-uploaded'): void
}>();

const selectedFile = ref<File | null>(null);
const isUploading = ref<boolean>(false);
const error = ref<string | null>(null);

function onFileChange(event: Event): void {
  const target = event.target as HTMLInputElement;
  if (target.files) {
    selectedFile.value = target.files[0];
    error.value = null;
  }
}

async function handleSubmit(): Promise<void> {
  if (!selectedFile.value) {
    error.value = 'Please select a file to upload.';
    return;
  }

  const maxSize = 10 * 1024 * 1024;
  if (selectedFile.value.size > maxSize) {
    error.value = 'File is too large. Max 10MB allowed.';
    return;
  }

  isUploading.value = true;
  error.value = null;
  const formData = new FormData();
  formData.append('file', selectedFile.value);

  try {
    await api.uploadFile(formData);
    emit('file-uploaded');
    selectedFile.value = null;
    const input = document.getElementById('file-input') as HTMLInputElement | null;
    if (input) {
      input.value = '';
    }
  } catch (err: any) {
    console.error(err);
    error.value = err.response?.data?.message || 'File upload failed.';
  } finally {
    isUploading.value = false;
  }
}
</script>

<template>
  <section class="upload-form mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
    <h3 class="text-xl font-semibold text-gray-900 mb-4">Upload New File</h3>
    <form @submit.prevent="handleSubmit">
      <div class="flex flex-col sm:flex-row sm:items-center gap-4">

        <label for="file-input" class="shrink-0 cursor-pointer rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
          Choose File
        </label>
        <input id="file-input" type="file" @change="onFileChange" class="hidden" />

        <span v-if="selectedFile" class="text-sm text-gray-600 truncate">
          {{ selectedFile.name }}
        </span>
        <span v-else class="text-sm text-gray-500">
          No file selected
        </span>

        <button
          type="submit"
          :disabled="isUploading || !selectedFile"
          class="ml-auto shrink-0 inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg v-if="isUploading" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          {{ isUploading ? 'Uploading...' : 'Upload' }}
        </button>
      </div>

      <div v-if="error" class="text-red-600 text-sm mt-3">
        {{ error }}
      </div>
    </form>
  </section>
</template>
