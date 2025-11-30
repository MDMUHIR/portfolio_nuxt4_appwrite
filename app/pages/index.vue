<script setup>
// Page metadata
definePageMeta({
  layout: "default",
});

const { profile, loading, fetchProfile } = useProfile();

onMounted(() => {
  fetchProfile();
});
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
  >
    <!-- <pre>{{ profile }}</pre> -->
    <!-- Hero Section -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <!-- Content -->
        <div class="space-y-6">
          <!-- <h1>{{ profile.name }}</h1> -->
          <h1 class="text-5xl md:text-6xl font-bold text-white leading-tight">
            Hi, I'm a
            <span
              class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500"
            >
              Front-end & AI Agent Developer
            </span>
          </h1>
          <p class="text-xl text-slate-300 leading-relaxed"> {{ profile.bio }}
            <!-- I craft beautiful, functional, and user-centric web experiences.
            Specializing in Vue, Nuxt, and modern web technologies. -->
          </p>
          <div class="flex flex-wrap gap-4 pt-6">
            <NuxtLink
              to="/projects"
              class="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              View My Work
            </NuxtLink>
            <NuxtLink
              to="/blog"
              class="border-2 border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white font-bold px-8 py-3 rounded-lg transition-all duration-200"
            >
              Read My Blog
            </NuxtLink>
          </div>
        </div>

        <!-- Hero Image/Shape -->
        <div class="hidden md:flex items-center justify-center">
          <div class="relative w-80 h-80">
            <div
              class="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl transform rotate-6 opacity-75"
            ></div>
            <div
              class="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl transform -rotate-6 opacity-75"
            ></div>
            <div
              class="relative w-full h-full bg-slate-800 rounded-2xl flex items-center justify-center"
            >
              <!-- <div class="text-center">
                <div class="text-6xl mb-4">💻</div>
                <p class="text-white font-bold">Web Developer</p>
              </div> -->
              <div v-if="!loading">
                <img :src="profile.image" :alt="profile.name" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Featured Projects Preview -->
    <div class="bg-slate-800 bg-opacity-50 py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-4xl font-bold text-white mb-4">Featured Projects</h2>
        <p class="text-slate-300 mb-12">Check out some of my recent work</p>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div
            v-for="i in 3"
            :key="i"
            class="bg-slate-700 rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <div
              class="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center"
            >
              <span class="text-white text-4xl">🎨</span>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-white mb-2">Project {{ i }}</h3>
              <p class="text-slate-400 mb-4">
                Amazing project description goes here.
              </p>
              <NuxtLink
                to="/projects"
                class="inline-block text-blue-400 hover:text-blue-300 font-semibold"
              >
                Learn More →
              </NuxtLink>
            </div>
          </div>
        </div>

        <div class="text-center">
          <NuxtLink
            to="/projects"
            class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-lg transition-all duration-200"
          >
            View All Projects
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Blog Preview -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h2 class="text-4xl font-bold text-white mb-4">Latest Articles</h2>
      <p class="text-slate-300 mb-12">
        Insights and tutorials about web development
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div
          v-for="i in 2"
          :key="i"
          class="bg-slate-800 rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300"
        >
          <div
            class="h-40 bg-gradient-to-r from-green-500 to-blue-600 flex items-center justify-center"
          >
            <span class="text-white text-4xl">📝</span>
          </div>
          <div class="p-6">
            <h3 class="text-xl font-bold text-white mb-2">
              Article Title {{ i }}
            </h3>
            <p class="text-slate-400 mb-4">
              Great article snippet about web development...
            </p>
            <div class="flex items-center justify-between">
              <span class="text-sm text-slate-500">Nov 29, 2025</span>
              <NuxtLink
                to="/blog"
                class="text-blue-400 hover:text-blue-300 font-semibold"
                >Read →</NuxtLink
              >
            </div>
          </div>
        </div>
      </div>

      <div class="text-center">
        <NuxtLink
          to="/blog"
          class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-lg transition-all duration-200"
        >
          Read All Articles
        </NuxtLink>
      </div>
    </div>

    <!-- CTA Section -->
    <div class="bg-gradient-to-r from-blue-600 to-purple-600 py-20">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl font-bold text-white mb-6">
          Ready to work together?
        </h2>
        <p class="text-xl text-blue-100 mb-8">
          Let's create something amazing together
        </p>
        <a
          href="mailto:your.email@example.com"
          class="inline-block bg-white text-blue-600 font-bold px-8 py-4 rounded-lg hover:bg-blue-50 transition-all duration-200 transform hover:scale-105"
        >
          Get In Touch
        </a>
      </div>
    </div>
  </div>
</template>
