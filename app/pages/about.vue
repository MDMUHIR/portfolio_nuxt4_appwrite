<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Header -->
      <div class="mb-12">
        <h1 class="text-5xl font-bold text-white mb-4">About Me</h1>
        <p class="text-xl text-slate-300">Get to know me better</p>
      </div>

      <!-- Main Content -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Sidebar -->
        <div class="md:col-span-1">
          <div class="bg-slate-800 rounded-lg p-8 sticky top-24">
            <div class="text-center mb-8">
              <div
                class="w-32 h-32 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4"
              >
                <span class="text-6xl">👨‍💻</span>
              </div>
              <h2 class="text-2xl font-bold text-white">Your Name</h2>
              <p class="text-blue-400 font-semibold">Full-Stack Developer</p>
            </div>

            <!-- Skills -->
            <div class="mb-8">
              <h3 class="text-lg font-bold text-white mb-4">Skills</h3>
              <div class="space-y-2">
                <div class="flex flex-wrap gap-2">
                  <span
                    class="bg-blue-500 bg-opacity-20 text-blue-300 px-3 py-1 rounded-full text-sm"
                    >Vue.js</span
                  >
                  <span
                    class="bg-blue-500 bg-opacity-20 text-blue-300 px-3 py-1 rounded-full text-sm"
                    >Nuxt</span
                  >
                  <span
                    class="bg-purple-500 bg-opacity-20 text-purple-300 px-3 py-1 rounded-full text-sm"
                    >React</span
                  >
                  <span
                    class="bg-green-500 bg-opacity-20 text-green-300 px-3 py-1 rounded-full text-sm"
                    >Node.js</span
                  >
                  <span
                    class="bg-yellow-500 bg-opacity-20 text-yellow-300 px-3 py-1 rounded-full text-sm"
                    >JavaScript</span
                  >
                  <span
                    class="bg-pink-500 bg-opacity-20 text-pink-300 px-3 py-1 rounded-full text-sm"
                    >Tailwind CSS</span
                  >
                </div>
              </div>
            </div>

            <!-- Contact -->
            <div>
              <h3 class="text-lg font-bold text-white mb-4">Connect</h3>
              <div class="space-y-2">
                <a
                  href="mailto:your.email@example.com"
                  class="block text-blue-400 hover:text-blue-300 transition-colors"
                >
                  📧 Email
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="block text-blue-400 hover:text-blue-300 transition-colors"
                >
                  🐙 GitHub
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="block text-blue-400 hover:text-blue-300 transition-colors"
                >
                  💼 LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Main Content -->
        <div class="md:col-span-2 space-y-8">
          <!-- About Section -->
          <section class="bg-slate-800 rounded-lg p-8">
            <h2 class="text-2xl font-bold text-white mb-4">Who I Am</h2>
            <p class="text-slate-300 leading-relaxed mb-4">
              I'm a passionate full-stack developer with over 5 years of
              experience building web applications. I love creating elegant
              solutions to complex problems and helping businesses achieve their
              goals through technology.
            </p>
            <p class="text-slate-300 leading-relaxed">
              My journey in web development started with a curiosity about how
              things work on the internet. Since then, I've honed my skills in
              modern frontend frameworks, backend development, and everything in
              between.
            </p>
          </section>

          <!-- Experience Section -->
          <section class="bg-slate-800 rounded-lg p-8">
            <h2 class="text-2xl font-bold text-white mb-6">Experience</h2>
            <div class="space-y-6">
              <div class="border-l-4 border-blue-500 pl-6">
                <h3 class="text-lg font-bold text-white">Senior Developer</h3>
                <p class="text-blue-400 font-semibold">Tech Company Inc.</p>
                <p class="text-slate-400 text-sm">2022 - Present</p>
                <p class="text-slate-300 mt-2">
                  Leading development of customer-facing applications using
                  Vue.js and Node.js
                </p>
              </div>

              <div class="border-l-4 border-purple-500 pl-6">
                <h3 class="text-lg font-bold text-white">
                  Full-Stack Developer
                </h3>
                <p class="text-purple-400 font-semibold">Startup Co.</p>
                <p class="text-slate-400 text-sm">2020 - 2022</p>
                <p class="text-slate-300 mt-2">
                  Built and maintained multiple web applications using modern
                  tech stack
                </p>
              </div>

              <div class="border-l-4 border-pink-500 pl-6">
                <h3 class="text-lg font-bold text-white">Junior Developer</h3>
                <p class="text-pink-400 font-semibold">Digital Agency</p>
                <p class="text-slate-400 text-sm">2019 - 2020</p>
                <p class="text-slate-300 mt-2">
                  Developed responsive websites and web applications for various
                  clients
                </p>
              </div>
            </div>
          </section>

          <!-- Education Section -->
          <section class="bg-slate-800 rounded-lg p-8">
            <h2 class="text-2xl font-bold text-white mb-6">Education</h2>
            <div class="space-y-6">
              <div>
                <h3 class="text-lg font-bold text-white">
                  Bachelor of Science in Computer Science
                </h3>
                <p class="text-blue-400 font-semibold">University Name</p>
                <p class="text-slate-400 text-sm">2018 - 2019</p>
              </div>

              <div>
                <h3 class="text-lg font-bold text-white">
                  Full-Stack Web Development Bootcamp
                </h3>
                <p class="text-purple-400 font-semibold">Code Academy</p>
                <p class="text-slate-400 text-sm">2018</p>
              </div>
            </div>
          </section>

          <!-- CTA -->
          <section
            class="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center"
          >
            <h2 class="text-2xl font-bold text-white mb-4">
              Ready to collaborate?
            </h2>
            <p class="text-blue-100 mb-6">
              Let's build something amazing together
            </p>
            <NuxtLink
              to="/projects"
              class="inline-block bg-white text-blue-600 font-bold px-6 py-3 rounded-lg hover:bg-blue-50 transition-all duration-200"
            >
              View My Projects
            </NuxtLink>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: "default",
});
</script>
