<script setup>
import { ref } from "vue";

definePageMeta({
  layout: "default",
});

const email = ref("");
const password = ref("");
const loading = ref(false);
const error = ref("");

const { account } = useAppwrite();

const { login } = useAuth();

// const handleLogin = async () => {
//   if (!email.value || !password.value) {
//     error.value = "Please enter email and password";
//     return;
//   }

//   loading.value = true;
//   error.value = "";

//   try {
//     // First, try to delete any existing session to prevent "session is active" error
//     try {
//       await account.deleteSession("current");
//       // Give the server time to process the deletion
//       await new Promise((resolve) => setTimeout(resolve, 500));
//     } catch (deleteErr) {
//       // If there's no session or other error, that's okay - continue
//       console.log("Session deletion info:", deleteErr.message);
//     }

//     // Now create the new session
//     await account.createEmailPasswordSession(email.value, password.value);

//     // Redirect to admin dashboard
//     navigateTo("/admin");
//   } catch (err) {
//     // Check if it's a rate limit error
//     if (
//       err.code === 429 ||
//       err.message.includes("rate limit") ||
//       err.message.includes("Too Many Requests")
//     ) {
//       error.value =
//         "Too many login attempts. Please wait a minute before trying again.";
//     } else if (err.message.includes("Invalid credentials")) {
//       error.value = "Invalid email or password. Please try again.";
//     } else if (err.message.includes("session is active")) {
//       error.value =
//         "A session is already active. Please try again in a moment.";
//     } else {
//       error.value =
//         err.message || "Login failed. Please check your credentials.";
//     }
//     console.error("Login error:", err);
//   } finally {
//     loading.value = false;
//   }
// };
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4"
  >
    <div class="w-full max-w-md">
      <!-- Logo/Title -->
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold text-white mb-2">Admin Login</h1>
        <p class="text-slate-400">Access your portfolio dashboard</p>
      </div>

      <!-- Error Message -->
      <div
        v-if="error"
        class="mb-6 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg text-red-300 text-sm"
      >
        {{ error }}
      </div>

      <!-- Login Form -->
      <div
        class="bg-slate-800 bg-opacity-50 backdrop-blur rounded-lg p-8 border border-slate-700"
      >
        <form @submit.prevent="login(email, password)" class="space-y-6">
          <!-- Email Field -->
          <div>
            <label class="block text-sm font-medium text-white mb-2">
              Email Address
            </label>
            <input
              v-model="email"
              type="email"
              placeholder="you@example.com"
              required
              class="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <!-- Password Field -->
          <div>
            <label class="block text-sm font-medium text-white mb-2">
              Password
            </label>
            <input
              v-model="password"
              type="password"
              placeholder="••••••••"
              required
              class="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white font-bold px-6 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100"
          >
            <span v-if="!loading">Sign In</span>
            <span v-else>Signing in...</span>
          </button>
        </form>

        <!-- Help Text -->
        <div
          class="mt-6 p-4 bg-slate-700 bg-opacity-50 rounded-lg border border-slate-600"
        >
          <p class="text-sm text-slate-300">
            <strong>Demo credentials:</strong> Use your Appwrite account email
            and password to login.
          </p>
        </div>
      </div>

      <!-- Back Link -->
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

<style scoped>
/* Additional styles if needed */
</style>
