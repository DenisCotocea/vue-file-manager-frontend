<script setup lang="ts">
import api from '../services/apiService';
import type { ApiFile } from '../services/apiService';

const props = defineProps<{
  files: ApiFile[]
}>();

const emit = defineEmits<{
  (e: 'file-deleted'): void,
  (e: 'delete-error', message: string): void
}>();

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleString();
}

function getDownloadUrl(id: number): string {
  return api.getDownloadUrl(id);
}

/**
 * Formats bytes into a human-readable string (KB, MB).
 */
function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

async function handleDelete(file: ApiFile): Promise<void> {
  if (!confirm(`Are you sure you want to delete "${file.name}"?`)) {
    return;
  }

  try {
    await api.deleteFile(file.id);
    emit('file-deleted');
  } catch (err: any) {
    console.error(err);
    emit('delete-error', `Failed to delete ${file.name}.`);
  }
}
</script>

<template>
  <section class="file-list">
    <h3 class="text-xl font-semibold text-gray-900 mb-4">Uploaded Files</h3>

    <div v-if="!props.files.length" class="text-center text-gray-500 italic py-12 border rounded-lg bg-gray-50">
      No files have been uploaded yet.
    </div>

    <div v-else class="overflow-x-auto border border-gray-200 rounded-lg">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
        <tr>
          <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
          <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Upload Date</th>
          <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
          <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
        </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
        <tr v-for="file in props.files" :key="file.id" class="hover:bg-gray-50">

          <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
            {{ file.name }}
            <div class="text-xs text-gray-500">{{ file.mime_type }}</div>
          </td>

          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
            {{ formatDate(file.uploaded_at) }}
          </td>

          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
            {{ formatBytes(file.size_in_bytes) }}
          </td>

          <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
            <a
              :href="getDownloadUrl(file.id)"
              class="inline-flex items-center gap-x-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              target="_blank"
            >
              Download
            </a>
            <button
              @click="handleDelete(file)"
              class="inline-flex items-center gap-x-1.5 rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              Delete
            </button>
          </td>
        </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
