<script setup>
import { ref } from "vue";

const mobileMenuOpen = ref(false);
</script>

<template>
  <div class="min-h-screen bg-slate-900 flex flex-col">
    <!-- Navigation -->
    <nav
      class="sticky top-0 z-50 bg-slate-950 bg-opacity-95 backdrop-blur border-b border-slate-800"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <NuxtLink
            to="/"
            class="flex items-center gap-2 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 hover:from-blue-300 hover:to-purple-400 transition-all"
          >
            <span
              class="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold"
            >
              P
            </span>
            Portfolio
          </NuxtLink>

          <!-- Desktop Menu -->
          <div class="hidden md:flex items-center gap-8">
            <NuxtLink
              to="/"
              class="text-slate-300 hover:text-white transition-colors font-medium"
              active-class="text-blue-400"
            >
              Home
            </NuxtLink>
            <NuxtLink
              to="/projects"
              class="text-slate-300 hover:text-white transition-colors font-medium"
              active-class="text-blue-400"
            >
              Projects
            </NuxtLink>
            <NuxtLink
              to="/blog"
              class="text-slate-300 hover:text-white transition-colors font-medium"
              active-class="text-blue-400"
            >
              Blog
            </NuxtLink>
            <NuxtLink
              to="/about"
              class="text-slate-300 hover:text-white transition-colors font-medium"
              active-class="text-blue-400"
            >
              About
            </NuxtLink>
            <div
              class="flex items-center gap-4 ml-4 pl-4 border-l border-slate-700"
            >
              <NuxtLink
                to="/admin/blog"
                class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Admin
              </NuxtLink>
            </div>
          </div>

          <!-- Mobile Menu Button -->
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="md:hidden flex flex-col gap-1.5 cursor-pointer"
          >
            <span
              :class="[
                'w-6 h-0.5 bg-slate-300 transition-all duration-300',
                mobileMenuOpen ? 'rotate-45 translate-y-2' : '',
              ]"
            ></span>
            <span
              :class="[
                'w-6 h-0.5 bg-slate-300 transition-all duration-300',
                mobileMenuOpen ? 'opacity-0' : '',
              ]"
            ></span>
            <span
              :class="[
                'w-6 h-0.5 bg-slate-300 transition-all duration-300',
                mobileMenuOpen ? '-rotate-45 -translate-y-2' : '',
              ]"
            ></span>
          </button>
        </div>

        <!-- Mobile Menu -->
        <div
          v-if="mobileMenuOpen"
          class="md:hidden pb-4 space-y-2 border-t border-slate-800"
        >
          <NuxtLink
            to="/"
            class="block px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            @click="mobileMenuOpen = false"
          >
            Home
          </NuxtLink>
          <NuxtLink
            to="/projects"
            class="block px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            @click="mobileMenuOpen = false"
          >
            Projects
          </NuxtLink>
          <NuxtLink
            to="/blog"
            class="block px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            @click="mobileMenuOpen = false"
          >
            Blog
          </NuxtLink>
          <NuxtLink
            to="/about"
            class="block px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            @click="mobileMenuOpen = false"
          >
            About
          </NuxtLink>
          <NuxtLink
            to="/admin/blog"
            class="block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
            @click="mobileMenuOpen = false"
          >
            Admin
          </NuxtLink>
        </div>
      </div>
    </nav>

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
