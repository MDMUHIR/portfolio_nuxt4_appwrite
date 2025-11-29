<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Back Button -->
      <NuxtLink
        to="/blog"
        class="inline-flex items-center text-blue-400 hover:text-blue-300 mb-8 transition-colors"
      >
        ← Back to Blog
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
        <p>Error loading blog post: {{ error }}</p>
      </div>

      <!-- Blog Post Content -->
      <article
        v-else-if="currentPost"
        class="bg-slate-800 rounded-lg overflow-hidden shadow-2xl"
      >
        <!-- Featured Image -->
        <div
          v-if="getImageUrl(currentPost.imageId)"
          class="w-full h-96 overflow-hidden"
        >
          <img
            :src="getImageUrl(currentPost.imageId)"
            :alt="currentPost.title"
            class="w-full h-full object-cover"
          />
        </div>

        <!-- Content -->
        <div class="p-8 md:p-12">
          <!-- Meta Information -->
          <div
            class="flex flex-wrap items-center gap-4 mb-6 text-slate-400 text-sm"
          >
            <span class="flex items-center gap-2">
              <span class="w-2 h-2 bg-blue-500 rounded-full"></span>
              {{ currentPost.author }}
            </span>
            <span class="flex items-center gap-2">
              <span class="w-2 h-2 bg-blue-500 rounded-full"></span>
              {{ formatDate(currentPost.$createdAt) }}
            </span>
          </div>

          <!-- Title -->
          <h1 class="text-4xl md:text-5xl font-bold text-white mb-6">
            {{ currentPost.title }}
          </h1>

          <!-- Tags -->
          <div
            v-if="currentPost.tags && currentPost.tags.length"
            class="mb-8 flex flex-wrap gap-2"
          >
            <span
              v-for="tag in currentPost.tags"
              :key="tag"
              class="bg-blue-500 bg-opacity-20 text-blue-300 px-4 py-2 rounded-full text-sm font-medium"
            >
              #{{ tag }}
            </span>
          </div>

          <!-- Blog Content -->
          <div class="prose prose-invert max-w-none mb-8">
            <div class="text-slate-300 leading-relaxed whitespace-pre-wrap">
              {{ currentPost.content }}
            </div>
          </div>

          <!-- Edit Button (Admin) -->
          <div class="flex gap-4 mt-8 pt-8 border-t border-slate-700">
            <NuxtLink
              :to="`/admin/blog/${currentPost.$id}`"
              class="inline-block bg-yellow-600 hover:bg-yellow-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
            >
              Edit Post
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
import { useBlogPosts } from "~/composables/useBlogPosts";

const route = useRoute();
const { currentPost, loading, error, fetchBlogPostById, getImageUrl } =
  useBlogPosts();

onMounted(() => {
  // Extract slug from route params and find post by slug
  const slug = route.params.slug;
  // Note: You'll need to modify this to search by slug or use a different approach
  fetchBlogPostById(slug); // If using ID directly, otherwise implement slug-based lookup
});

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
</script>
