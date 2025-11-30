<script setup></script>

<template>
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
              to="/admin"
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
          to="/admin"
          class="block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
          @click="mobileMenuOpen = false"
        >
          Admin
        </NuxtLink>
      </div>
    </div>
  </nav>
</template>

<style scoped></style>
