import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  nitro: {
    prerender: {
      crawlLinks: false,
    },
  },
  vue: {
    compilerOptions: {
      isCustomElement: (tag) => tag.startsWith("ion-"),
    },
  },
  // Appwrite Runtime Configuration
  runtimeConfig: {
    // Server-side only
    appwriteApiKey: process.env.APPWRITE_API_KEY || "",
    // Public (available on client)
    public: {
      appwriteEndpoint:
        process.env.NUXT_PUBLIC_APPWRITE_ENDPOINT ||
        "https://cloud.appwrite.io/v1",
      appwriteProjectId: process.env.NUXT_PUBLIC_APPWRITE_PROJECT_ID || "",
      appwriteDatabaseId: process.env.NUXT_PUBLIC_APPWRITE_DATABASE_ID || "",
      appwriteBlogCollectionId:
        process.env.NUXT_PUBLIC_APPWRITE_BLOG_COLLECTION_ID || "blog_posts",
      appwriteProjectsCollectionId:
        process.env.NUXT_PUBLIC_APPWRITE_PROJECTS_COLLECTION_ID || "projects",
      appwriteProfilesCollectionId:
        process.env.NUXT_PUBLIC_APPWRITE_PROFILES_COLLECTION_ID || "profile",
      appwriteBucketId: process.env.NUXT_PUBLIC_APPWRITE_BUCKET_ID || "",
    },
  },
});
