<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Header -->
      <div class="mb-12">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">Blog</h1>
        <p class="text-xl text-slate-300">
          Articles about web development, design, and technology
        </p>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12">
        <div
          class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"
        ></div>
        <p class="text-slate-300 mt-4">Loading blog posts...</p>
      </div>

      <!-- Error State -->
      <div
        v-else-if="error"
        class="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-6 text-red-200"
      >
        <p>Error loading blog posts: {{ error }}</p>
      </div>

      <!-- Blog Posts Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="post in blogPosts"
          :key="post.$id"
          class="bg-slate-800 rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
        >
          <!-- Post Image -->
          <div
            v-if="getImageUrl(post.imageId)"
            class="h-48 bg-slate-700 overflow-hidden"
          >
            <img
              :src="getImageUrl(post.imageId)"
              :alt="post.title"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div
            v-else
            class="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center"
          >
            <span class="text-white text-opacity-50">No Image</span>
          </div>

          <!-- Post Content -->
          <div class="p-6">
            <!-- Tags -->
            <div
              v-if="post.tags && post.tags.length"
              class="mb-3 flex flex-wrap gap-2"
            >
              <span
                v-for="tag in post.tags"
                :key="tag"
                class="text-xs bg-blue-500 bg-opacity-20 text-blue-300 px-3 py-1 rounded-full"
              >
                {{ tag }}
              </span>
            </div>

            <!-- Title -->
            <h2 class="text-xl font-bold text-white mb-2 line-clamp-2">
              {{ post.title }}
            </h2>

            <!-- Excerpt -->
            <p class="text-slate-400 mb-4 line-clamp-3">{{ post.excerpt }}</p>

            <!-- Meta -->
            <div
              class="flex items-center justify-between text-sm text-slate-500 mb-4"
            >
              <span>{{ post.author }}</span>
              <span>{{ formatDate(post.$createdAt) }}</span>
            </div>

            <!-- Read More Button -->
            <NuxtLink
              :to="`/blog/${post.slug}`"
              class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors duration-200"
            >
              Read More →
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="!loading && blogPosts.length === 0" class="text-center py-12">
        <p class="text-slate-400 text-lg">
          No blog posts yet. Check back soon!
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
// import { useBlogPosts } from "~/composables/useBlogPosts";

const { blogPosts, loading, error, fetchBlogPosts, getImageUrl } =
  useBlogPosts();

onMounted(() => {
  fetchBlogPosts();
});

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};
</script>
