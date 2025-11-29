<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Header -->
      <div class="mb-12">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">
          Portfolio
        </h1>
        <p class="text-xl text-slate-300">
          Showcasing my best projects and work
        </p>
      </div>

      <!-- Category Filter -->
      <div class="mb-12 flex flex-wrap gap-3">
        <button
          @click="selectedCategory = 'all'"
          :class="[
            'px-6 py-2 rounded-lg font-semibold transition-colors duration-200',
            selectedCategory === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600',
          ]"
        >
          All Projects
        </button>
        <button
          v-for="category in categories"
          :key="category"
          @click="selectedCategory = category"
          :class="[
            'px-6 py-2 rounded-lg font-semibold transition-colors duration-200 capitalize',
            selectedCategory === category
              ? 'bg-blue-600 text-white'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600',
          ]"
        >
          {{ category }}
        </button>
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
        class="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-6 text-red-200"
      >
        <p>Error loading projects: {{ error }}</p>
      </div>

      <!-- Projects Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="project in filteredProjects"
          :key="project.$id"
          class="group bg-slate-800 rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
        >
          <!-- Thumbnail -->
          <div
            v-if="getImageUrl(project.thumbnailId)"
            class="h-48 bg-slate-700 overflow-hidden relative"
          >
            <img
              :src="getImageUrl(project.thumbnailId)"
              :alt="project.title"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div
              v-if="project.featured"
              class="absolute top-3 right-3 bg-yellow-500 text-slate-900 px-3 py-1 rounded-full text-xs font-bold"
            >
              Featured
            </div>
          </div>
          <div
            v-else
            class="h-48 bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center"
          >
            <span class="text-white text-opacity-50">No Image</span>
          </div>

          <!-- Content -->
          <div class="p-6">
            <!-- Category Badge -->
            <div class="mb-3">
              <span
                class="text-xs bg-purple-500 bg-opacity-20 text-purple-300 px-3 py-1 rounded-full capitalize"
              >
                {{ project.category }}
              </span>
            </div>

            <!-- Title -->
            <h2 class="text-xl font-bold text-white mb-2">
              {{ project.title }}
            </h2>

            <!-- Description -->
            <p class="text-slate-400 mb-4 line-clamp-2">
              {{ project.shortDescription }}
            </p>

            <!-- Technologies -->
            <div
              v-if="project.technologies && project.technologies.length"
              class="mb-4 flex flex-wrap gap-2"
            >
              <span
                v-for="tech in project.technologies.slice(0, 3)"
                :key="tech"
                class="text-xs bg-blue-500 bg-opacity-20 text-blue-300 px-2 py-1 rounded"
              >
                {{ tech }}
              </span>
              <span
                v-if="project.technologies.length > 3"
                class="text-xs bg-slate-600 bg-opacity-50 text-slate-300 px-2 py-1 rounded"
              >
                +{{ project.technologies.length - 3 }} more
              </span>
            </div>

            <!-- Links -->
            <div class="flex gap-3">
              <NuxtLink
                :to="`/projects/${project.slug}`"
                class="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors duration-200"
              >
                View Details
              </NuxtLink>
              <a
                v-if="project.liveUrl"
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="flex-1 text-center bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors duration-200"
              >
                Live Demo
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div
        v-if="!loading && filteredProjects.length === 0"
        class="text-center py-12"
      >
        <p class="text-slate-400 text-lg">
          No projects found in this category.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useProjects } from "~/composables/useProjects";

const { projects, loading, error, fetchProjects, getImageUrl } = useProjects();

const selectedCategory = ref("all");
const categories = computed(() => {
  const cats = new Set(projects.value.map((p) => p.category));
  return Array.from(cats).filter((c) => c);
});

const filteredProjects = computed(() => {
  if (selectedCategory.value === "all") {
    return projects.value;
  }
  return projects.value.filter((p) => p.category === selectedCategory.value);
});

onMounted(() => {
  fetchProjects();
});
</script>
