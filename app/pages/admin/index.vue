<script setup>
definePageMeta({
  layout: "admin",
  middleware: "admin",
});

const { user, logout } = useAuth();

const handleLogout = async () => {
  try {
    await logout();
    await navigateTo("/admin/login");
  } catch (err) {
    console.error("Logout error:", err);
  }
};
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 px-4 sm:px-6 lg:px-8"
  >
    <div class="max-w-7xl mx-auto">
      <!-- Header Section -->
      <div
        class="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-10"
      >
        <div class="mb-8 sm:mb-0">
          <h1 class="text-4xl sm:text-5xl font-bold text-white mb-3">
            Admin Dashboard
          </h1>
          <p class="text-slate-400 text-lg">
            Manage user profile and system settings
          </p>
        </div>

        <div class="text-right sm:w-80">
          <div
            class="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50"
          >
            <div class="space-y-2 mb-4">
              <p class="text-sm text-slate-400">Logged in as:</p>
              <p class="text-white font-semibold text-lg" v-if="user">
                {{ user.name || "Unnamed User" }}
              </p>
              <p class="text-slate-300" v-if="user">
                {{ user.email }}
              </p>
            </div>
            <button
              @click="handleLogout"
              class="w-full bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-slate-900 text-white font-semibold px-6 py-2.5 rounded-xl transition-all duration-200 flex items-center justify-center"
            >
              <svg
                class="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <!-- User Information Card -->
      <div v-if="user" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Profile Card -->
        <div class="lg:col-span-1">
          <div
            class="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50"
          >
            <h2 class="text-xl font-semibold text-white mb-6">
              Profile Information
            </h2>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-slate-400 mb-2"
                  >Full Name</label
                >
                <p class="text-white font-medium">
                  {{ user.name || "Not specified" }}
                </p>
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-400 mb-2"
                  >Email Address</label
                >
                <p class="text-slate-300 break-all">{{ user.email }}</p>
              </div>
              <div class="flex items-center justify-between">
                <label class="text-sm font-medium text-slate-400"
                  >Email Verified</label
                >
                <span
                  class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
                  :class="
                    user.emailVerification
                      ? 'bg-emerald-900/50 text-emerald-400 border border-emerald-800/50'
                      : 'bg-rose-900/50 text-rose-400 border border-rose-800/50'
                  "
                >
                  {{ user.emailVerification ? "Verified" : "Unverified" }}
                </span>
              </div>
              <div class="flex items-center justify-between">
                <label class="text-sm font-medium text-slate-400"
                  >Account Status</label
                >
                <span
                  class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
                  :class="
                    user.status
                      ? 'bg-emerald-900/50 text-emerald-400 border border-emerald-800/50'
                      : 'bg-rose-900/50 text-rose-400 border border-rose-800/50'
                  "
                >
                  {{ user.status ? "Active" : "Inactive" }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Main Content Area -->
        <div class="lg:col-span-2">
          <div
            class="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50"
          >
            <h2 class="text-2xl font-semibold text-white mb-6">
              Dashboard Overview
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div
                class="bg-slate-700/30 rounded-xl p-6 border border-slate-700/50"
              >
                <h3 class="text-slate-300 font-medium mb-2">User Roles</h3>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="label in user.labels"
                    :key="label"
                    class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-900/50 text-blue-400 border border-blue-800/50"
                  >
                    {{ label }}
                  </span>
                </div>
              </div>
              <div
                class="bg-slate-700/30 rounded-xl p-6 border border-slate-700/50"
              >
                <h3 class="text-slate-300 font-medium mb-2">Last Activity</h3>
                <p class="text-slate-400">
                  Last accessed:
                  {{
                    user.accessedAt
                      ? new Date(user.accessedAt).toLocaleString()
                      : "Never"
                  }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty state when no user data is available -->
      <div v-else class="text-center py-20">
        <div class="text-slate-400">
          <p class="text-2xl font-medium text-white mb-4">
            No user information available
          </p>
          <p class="text-lg">
            User data will be displayed here once authenticated.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
