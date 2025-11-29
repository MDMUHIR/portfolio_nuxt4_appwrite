<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Back Button -->
      <NuxtLink
        to="/projects"
        class="inline-flex items-center text-blue-400 hover:text-blue-300 mb-8 transition-colors"
      >
        ← Back to Portfolio
      </NuxtLink>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12">
        <div
          class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"
        ></div>
      </div>

      <!-- Error State -->
      <div
        v-else-if="error"
        class="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-6 text-red-200"
      >
        <p>Error loading project: {{ error }}</p>
      </div>

      <!-- Project Details -->
      <article
        v-else-if="currentProject"
        class="bg-slate-800 rounded-lg overflow-hidden shadow-2xl"
      >
        <!-- Featured Image -->
        <div
          v-if="getImageUrl(currentProject.thumbnailId)"
          class="w-full h-96 overflow-hidden"
        >
          <img
            :src="getImageUrl(currentProject.thumbnailId)"
            :alt="currentProject.title"
            class="w-full h-full object-cover"
          />
        </div>

        <!-- Content -->
        <div class="p-8 md:p-12">
          <!-- Header -->
          <div class="mb-8">
            <!-- Category Badge -->
            <div class="mb-4">
              <span
                class="inline-block text-sm bg-purple-500 bg-opacity-20 text-purple-300 px-4 py-2 rounded-full capitalize font-semibold"
              >
                {{ currentProject.category }}
              </span>
            </div>

            <!-- Title -->
            <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">
              {{ currentProject.title }}
            </h1>

            <!-- Meta -->
            <div
              class="flex flex-wrap items-center gap-6 text-slate-400 text-sm"
            >
              <span class="flex items-center gap-2">
                <span class="w-2 h-2 bg-blue-500 rounded-full"></span>
                Status: {{ currentProject.status }}
              </span>
              <span class="flex items-center gap-2">
                <span class="w-2 h-2 bg-blue-500 rounded-full"></span>
                {{ formatDate(currentProject.$createdAt) }}
              </span>
            </div>
          </div>

          <!-- Short Description -->
          <p class="text-xl text-slate-300 mb-8">
            {{ currentProject.shortDescription }}
          </p>

          <!-- Technologies -->
          <div
            v-if="
              currentProject.technologies && currentProject.technologies.length
            "
            class="mb-8"
          >
            <h3 class="text-lg font-semibold text-white mb-4">
              Technologies Used
            </h3>
            <div class="flex flex-wrap gap-3">
              <span
                v-for="tech in currentProject.technologies"
                :key="tech"
                class="bg-blue-500 bg-opacity-20 text-blue-300 px-4 py-2 rounded-lg font-medium"
              >
                {{ tech }}
              </span>
            </div>
          </div>

          <!-- Project Description -->
          <div class="mb-8">
            <h3 class="text-lg font-semibold text-white mb-4">
              About This Project
            </h3>
            <div class="text-slate-300 leading-relaxed whitespace-pre-wrap">
              {{ currentProject.description }}
            </div>
          </div>

          <!-- Gallery -->
          <div
            v-if="currentProject.imageIds && currentProject.imageIds.length > 0"
            class="mb-8"
          >
            <h3 class="text-lg font-semibold text-white mb-4">
              Project Gallery
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                v-for="imageId in currentProject.imageIds"
                :key="imageId"
                class="rounded-lg overflow-hidden"
              >
                <img
                  :src="getImageUrl(imageId)"
                  :alt="currentProject.title"
                  class="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>

          <!-- Links -->
          <div class="flex flex-wrap gap-4 pt-8 border-t border-slate-700">
            <a
              v-if="currentProject.liveUrl"
              :href="currentProject.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
            >
              🌐 Visit Live Site
            </a>
            <a
              v-if="currentProject.githubUrl"
              :href="currentProject.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-block bg-slate-700 hover:bg-slate-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
            >
              💻 View on GitHub
            </a>
            <NuxtLink
              :to="`/admin/projects/${currentProject.$id}`"
              class="inline-block bg-yellow-600 hover:bg-yellow-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
            >
              Edit Project
            </NuxtLink>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import { onMounted } from "vue";
import { useProjects } from "~/composables/useProjects";

const route = useRoute();
const { currentProject, loading, error, fetchProjectById, getImageUrl } =
  useProjects();

onMounted(() => {
  const slug = route.params.slug;
  fetchProjectById(slug); // Modify to support slug-based lookup if needed
});

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
</script>
