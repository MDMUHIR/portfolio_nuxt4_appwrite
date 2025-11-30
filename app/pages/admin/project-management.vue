<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Header -->
      <div class="mb-12">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">
          Projects Admin
        </h1>
        <p class="text-xl text-slate-300">
          Create, edit, and manage your portfolio projects
        </p>
      </div>

      <!-- Create New Project Button -->
      <button
        @click="toggleForm"
        class="mb-8 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
      >
        {{ showForm ? "✕ Close Form" : "+ New Project" }}
      </button>

      <!-- Form -->
      <div v-if="showForm" class="bg-slate-800 rounded-lg p-8 mb-8 shadow-xl">
        <h2 class="text-2xl font-bold text-white mb-6">
          {{ editingProject ? "Edit Project" : "Create New Project" }}
        </h2>

        <form @submit.prevent="saveProject" class="space-y-6">
          <!-- Title -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-white font-semibold mb-2">Title *</label>
              <input
                v-model="formData.title"
                type="text"
                placeholder="Project title"
                class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <!-- Slug -->
            <div>
              <label class="block text-white font-semibold mb-2">Slug</label>
              <input
                v-model="formData.slug"
                type="text"
                placeholder="project-url-slug"
                class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <!-- Short Description -->
          <div>
            <label class="block text-white font-semibold mb-2"
              >Short Description *</label
            >
            <textarea
              v-model="formData.shortDescription"
              placeholder="Brief project description for preview"
              rows="2"
              class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            ></textarea>
          </div>

          <!-- Full Description -->
          <div>
            <label class="block text-white font-semibold mb-2"
              >Full Description *</label
            >
            <textarea
              v-model="formData.description"
              placeholder="Detailed project description"
              rows="8"
              class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
              required
            ></textarea>
          </div>

          <!-- Thumbnail -->
          <div>
            <label class="block text-white font-semibold mb-2"
              >Thumbnail Image</label
            >
            <input
              type="file"
              accept="image/*"
              @change="handleThumbnailUpload"
              class="block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
            />
            <div v-if="formData.thumbnail" class="mt-2 text-slate-300">
              ✓ Thumbnail selected: {{ formData.thumbnail.name }}
            </div>
          </div>

          <!-- Gallery Images -->
          <div>
            <label class="block text-white font-semibold mb-2"
              >Gallery Images</label
            >
            <input
              type="file"
              accept="image/*"
              multiple
              @change="handleGalleryUpload"
              class="block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
            />
            <div
              v-if="formData.images && formData.images.length > 0"
              class="mt-2 text-slate-300"
            >
              ✓ {{ formData.images.length }} image(s) selected
            </div>
          </div>

          <!-- Category -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-white font-semibold mb-2"
                >Category</label
              >
              <input
                v-model="formData.category"
                type="text"
                placeholder="e.g., web, mobile, design"
                class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <!-- Status -->
            <div>
              <label class="block text-white font-semibold mb-2">Status</label>
              <select
                v-model="formData.status"
                class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="completed">Completed</option>
                <option value="in-progress">In Progress</option>
                <option value="planned">Planned</option>
              </select>
            </div>
          </div>

          <!-- Technologies -->
          <div>
            <label class="block text-white font-semibold mb-2"
              >Technologies (comma-separated)</label
            >
            <input
              v-model="technologiesInput"
              type="text"
              placeholder="Vue, Nuxt, Tailwind, Node.js"
              class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <!-- URLs -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-white font-semibold mb-2"
                >Live URL</label
              >
              <input
                v-model="formData.liveUrl"
                type="url"
                placeholder="https://project.com"
                class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label class="block text-white font-semibold mb-2"
                >GitHub URL</label
              >
              <input
                v-model="formData.githubUrl"
                type="url"
                placeholder="https://github.com/user/repo"
                class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <!-- Featured -->
          <div>
            <label class="flex items-center gap-3 cursor-pointer">
              <input
                v-model="formData.featured"
                type="checkbox"
                class="w-4 h-4 rounded bg-slate-700 border-slate-600"
              />
              <span class="text-white font-semibold"
                >Mark as Featured Project</span
              >
            </label>
          </div>

          <!-- Buttons -->
          <div class="flex gap-4">
            <button
              type="submit"
              class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
            >
              {{ editingProject ? "Update Project" : "Create Project" }}
            </button>
            <button
              type="button"
              @click="resetForm"
              class="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12">
        <div
          class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"
        ></div>
        <p class="text-slate-300 mt-4">Loading projects...</p>
      </div>

      <!-- Error State -->
      <div
        v-else-if="error"
        class="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-6 text-red-200 mb-8"
      >
        <p>Error: {{ error }}</p>
      </div>

      <!-- Projects List -->
      <div v-else class="space-y-4">
        <h2 class="text-2xl font-bold text-white mb-6">Your Projects</h2>
        <div
          v-if="projects.length === 0"
          class="text-center py-8 text-slate-400"
        >
          <p>No projects yet. Create your first project!</p>
        </div>

        <div
          v-for="project in projects"
          :key="project.$id"
          class="bg-slate-800 rounded-lg p-6 flex justify-between items-start"
        >
          <div class="flex-1">
            <div class="flex items-center gap-3 mb-2">
              <h3 class="text-xl font-bold text-white">{{ project.title }}</h3>
              <span
                v-if="project.featured"
                class="bg-yellow-500 text-slate-900 px-2 py-1 rounded text-xs font-bold"
              >
                Featured
              </span>
            </div>
            <p class="text-slate-400 mb-2 line-clamp-2">
              {{ project.shortDescription }}
            </p>
            <div class="flex items-center gap-4 text-sm text-slate-500">
              <span class="capitalize">{{ project.category }}</span>
              <span>{{ formatDate(project.$createdAt) }}</span>
              <span
                :class="[
                  'px-3 py-1 rounded-full capitalize',
                  project.status === 'completed'
                    ? 'bg-green-500 bg-opacity-20 text-green-300'
                    : project.status === 'in-progress'
                    ? 'bg-blue-500 bg-opacity-20 text-blue-300'
                    : 'bg-yellow-500 bg-opacity-20 text-yellow-300',
                ]"
              >
                {{ project.status }}
              </span>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-2 ml-4">
            <button
              @click="editProject(project)"
              class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors duration-200"
            >
              Edit
            </button>
            <button
              @click="deleteProjectConfirm(project.$id)"
              class="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors duration-200"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useProjects } from "~/composables/useProjects";

const {
  projects,
  loading,
  error,
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
} = useProjects();

const showForm = ref(false);
const editingProject = ref(null);
const technologiesInput = ref("");
const formData = reactive({
  title: "",
  slug: "",
  shortDescription: "",
  description: "",
  thumbnail: null,
  images: [],
  category: "web",
  status: "completed",
  technologies: [],
  liveUrl: "",
  githubUrl: "",
  featured: false,
  thumbnailId: null,
  imageIds: [],
});

const toggleForm = () => {
  showForm.value = !showForm.value;
  if (!showForm.value) {
    resetForm();
  }
};

const handleThumbnailUpload = (event) => {
  const file = event.target.files?.[0];
  if (file) {
    formData.thumbnail = file;
  }
};

const handleGalleryUpload = (event) => {
  const files = event.target.files;
  if (files) {
    formData.images = Array.from(files);
  }
};

const saveProject = async () => {
  try {
    if (editingProject.value) {
      await updateProject(editingProject.value.$id, {
        ...formData,
        technologies: technologiesInput.value
          .split(",")
          .map((t) => t.trim())
          .filter((t) => t),
      });
    } else {
      await createProject({
        ...formData,
        technologies: technologiesInput.value
          .split(",")
          .map((t) => t.trim())
          .filter((t) => t),
      });
    }
    resetForm();
    showForm.value = false;
    await fetchProjects();
  } catch (err) {
    console.error("Error saving project:", err);
  }
};

const editProject = (project) => {
  editingProject.value = project;
  formData.title = project.title;
  formData.slug = project.slug;
  formData.shortDescription = project.shortDescription;
  formData.description = project.description;
  formData.category = project.category;
  formData.status = project.status;
  formData.liveUrl = project.liveUrl;
  formData.githubUrl = project.githubUrl;
  formData.featured = project.featured;
  formData.thumbnailId = project.thumbnailId;
  formData.imageIds = project.imageIds || [];
  technologiesInput.value = project.technologies?.join(", ") || "";
  showForm.value = true;
};

const resetForm = () => {
  editingProject.value = null;
  formData.title = "";
  formData.slug = "";
  formData.shortDescription = "";
  formData.description = "";
  formData.thumbnail = null;
  formData.images = [];
  formData.category = "web";
  formData.status = "completed";
  formData.technologies = [];
  formData.liveUrl = "";
  formData.githubUrl = "";
  formData.featured = false;
  formData.thumbnailId = null;
  formData.imageIds = [];
  technologiesInput.value = "";
};

const deleteProjectConfirm = async (id) => {
  if (confirm("Are you sure you want to delete this project?")) {
    try {
      await deleteProject(id);
      await fetchProjects();
    } catch (err) {
      console.error("Error deleting project:", err);
    }
  }
};

// Initial fetch
fetchProjects();

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};
</script>
