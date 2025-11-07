import axios, { type AxiosResponse } from 'axios';

export interface ApiFile {
  id: number;
  name: string;
  mime_type: string;
  size_in_bytes: number;
  uploaded_at: string;
}

const API_URL = import.meta.env.VITE_API_BASE_URL;
const API_TOKEN = import.meta.env.VITE_API_TOKEN;

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Accept': 'application/json'
  }
});

export default {

  /**
   * Get the list of all files.
   * Response is wrapped in a 'data' object by Laravel.
   */
  getFiles(): Promise<AxiosResponse<{ data: ApiFile[] }>> {
    return apiClient.get('/files');
  },

  /**
   * Upload a new file.
   * @param {FormData} formData
   */
  uploadFile(formData: FormData): Promise<AxiosResponse<{ data: ApiFile }>> {
    return apiClient.post('/files', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${API_TOKEN}`
      }
    });
  },

  /**
   * Delete a file by its ID.
   * @param {number} id
   */
  deleteFile(id: number): Promise<AxiosResponse<{ message: string }>> {
    return apiClient.delete(`/files/${id}`, {
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`
      }
    });
  },

  /**
   * Helper to get the direct download URL (for public GET endpoint).
   * @param {number} id
   */
  getDownloadUrl(id: number): string {
    return `${API_URL}/files/${id}`;
  }
};
