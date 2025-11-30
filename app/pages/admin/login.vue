<script setup>
import { ref } from "vue";

definePageMeta({
  layout: "default",
});

const email = ref("");
const password = ref("");
const errorMsg = ref("");

const { login, loading, error: authError } = useAuth();
const router = useRouter();

const handleLogin = async () => {
  errorMsg.value = "";

  if (!email.value || !password.value) {
    errorMsg.value = "Please enter email and password";
    return;
  }

  try {
    await login(email.value, password.value);

    if (authError.value) {
      errorMsg.value =
        authError.value.message ||
        "Login failed. Please check your credentials.";
      return;
    }

    await router.push("/admin");
  } catch (err) {
    errorMsg.value =
      err.message || "Login failed. Please check your credentials.";
  }
};
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4"
  >
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold text-white mb-2">Admin Login</h1>
        <p class="text-slate-400">Access your portfolio dashboard</p>
      </div>

      <div
        v-if="errorMsg"
        class="mb-6 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg text-red-300 text-sm"
      >
        {{ errorMsg }}
      </div>

      <div
        class="bg-slate-800 bg-opacity-50 backdrop-blur rounded-lg p-8 border border-slate-700"
      >
        <form @submit.prevent="handleLogin" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-white mb-2"
              >Email Address</label
            >
            <input
              v-model="email"
              type="email"
              required
              :disabled="loading"
              placeholder="you@example.com"
              class="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 disabled:opacity-50"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-white mb-2"
              >Password</label
            >
            <input
              v-model="password"
              type="password"
              required
              :disabled="loading"
              placeholder="••••••••"
              class="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 disabled:opacity-50"
            />
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white font-bold px-6 py-3 rounded-lg transition-all duration-200"
          >
            <span v-if="!loading">Sign In</span>
            <span v-else>Signing in...</span>
          </button>
        </form>
      </div>

      <div class="text-center mt-6">
        <NuxtLink
          to="/"
          class="text-slate-400 hover:text-slate-300 text-sm font-medium"
        >
          ← Back to home
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
