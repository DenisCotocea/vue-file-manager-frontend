<script setup lang="ts">
import { ref, onMounted } from 'vue';
import api from './services/apiService';
import FileList from './components/FileList.vue';
import FileUpload from './components/FileUpload.vue';
import type { ApiFile } from './services/apiService';

const files = ref<ApiFile[]>([]);
const isLoading = ref<boolean>(false);
const error = ref<string | null>(null);

async function fetchFiles(): Promise<void> {
  isLoading.value = true;
  error.value = null;
  try {
    const response = await api.getFiles();
    files.value = response.data.data;
  } catch (err) {
    console.error(err);
    error.value = 'Failed to load files. Please try again.';
  } finally {
    isLoading.value = false;
  }
}

function handleError(message: string): void {
  error.value = message;
}

onMounted(fetchFiles);
</script>

<template>
  <div class="min-h-screen bg-gray-100 p-4 sm:p-8">
    <main class="max-w-5xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden">
      <div class="px-6 py-5 border-b border-gray-200">
        <h1 class="text-2xl font-bold text-gray-800">
          Artificially File Management
        </h1>
      </div>

      <div class="p-6">
        <FileUpload @file-uploaded="fetchFiles" />

        <div v-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative my-4" role="alert">
          <strong class="font-bold">Error: </strong>
          <span class="block sm:inline">{{ error }}</span>
        </div>

        <div v-if="isLoading" class="text-center py-12">
          <svg class="animate-spin h-8 w-8 text-indigo-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p class="mt-2 text-gray-600">Loading files...</p>
        </div>

        <FileList
          v-else
          :files="files"
          @file-deleted="fetchFiles"
          @delete-error="handleError"
        />
      </div>
    </main>
  </div>
</template>
