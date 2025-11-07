## Backend API

This frontend is designed to work with the [Laravel RESTful API Demo](https://github.com/DenisCotocea/laravel-restful-api-demo).

## 📦 Features

* **Modular Architecture:** Built with a "smart" parent (`App.vue`) and two "dumb" child components (`FileList.vue`, `FileUpload.vue`) for clean state management.
* **Reactive UI:** Uses the Vue 3 Composition API (`ref`, `onMounted`) for all state. The file list updates dynamically after any user action.
* **TypeScript:** Fully typed for robustness and maintainability, including a clear `ApiFile` interface.
* **Polished UI:** Styled with **Tailwind CSS** for a professional, responsive, and clean user experience.
* **Error Handling:** Provides user-friendly feedback for client-side validation (file size), API errors, and empty states.
* **Abstracted API:** All API logic is contained in a single `apiService.ts` file, keeping components clean.

---

## 🚀 Getting Started

### 1. Prerequisites

* The [Laravel RESTful API Demo](https://github.com/DenisCotocea/laravel-restful-api-demo) must be running (e.g., at `http://127.0.0.1:8000`).

### 2. Setup & Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/DenisCotocea/vue-file-manager-frontend.git
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment:**
    Create a `.env` file in the root of the project. You must provide the URL of your **running Laravel API** and the API token you configured in the backend.

    ```env
    VITE_API_BASE_URL=http://127.0.0.1:8000/api
    VITE_API_TOKEN=artificially-token
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173` (or a similar port).
