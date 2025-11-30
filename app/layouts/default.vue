<script setup>
import { ref } from "vue";

const mobileMenuOpen = ref(false);
</script>

<template>
  <div class="min-h-screen bg-slate-900 flex flex-col">
    <!-- Navigation -->
    <Navbar />
    <!-- Main Content -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-slate-950 border-t border-slate-800 py-8 mt-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <!-- About -->
          <div>
            <h3 class="text-lg font-bold text-white mb-4">Portfolio</h3>
            <p class="text-slate-400">
              Full-stack developer passionate about creating beautiful and
              functional web experiences.
            </p>
          </div>

          <!-- Quick Links -->
          <div>
            <h3 class="text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul class="space-y-2">
              <li>
                <NuxtLink
                  to="/"
                  class="text-slate-400 hover:text-white transition-colors"
                  >Home</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  to="/projects"
                  class="text-slate-400 hover:text-white transition-colors"
                  >Projects</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  to="/blog"
                  class="text-slate-400 hover:text-white transition-colors"
                  >Blog</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  to="/about"
                  class="text-slate-400 hover:text-white transition-colors"
                  >About</NuxtLink
                >
              </li>
            </ul>
          </div>

          <!-- Social Links -->
          <div>
            <h3 class="text-lg font-bold text-white mb-4">Connect</h3>
            <div class="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                class="text-slate-400 hover:text-blue-400 transition-colors text-2xl"
              >
                GitHub
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                class="text-slate-400 hover:text-blue-400 transition-colors text-2xl"
              >
                Twitter
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                class="text-slate-400 hover:text-blue-400 transition-colors text-2xl"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <!-- Bottom -->
        <div class="border-t border-slate-800 pt-8">
          <p class="text-center text-slate-500">
            &copy; 2025 Portfolio. All rights reserved. Built with Nuxt 4 &
            Appwrite.
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped></style>
