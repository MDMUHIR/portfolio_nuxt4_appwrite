import { Client, Databases, Storage, Account, ID, Query } from "appwrite";

// Initialize Appwrite Client
const client = new Client();

client
  .setEndpoint("https://fra.cloud.appwrite.io/v1")
  .setProject("692b5b7f00247b951cef");

// console.log("[APPWRITE] Client initialized");
// console.log("[APPWRITE] Endpoint: https://fra.cloud.appwrite.io/v1");
// console.log("[APPWRITE] Project ID: 692b5b7f00247b951cef");

// Initialize Services
export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export { ID, Query };

// Database and Table IDs
export const DATABASE_ID = "692b5be7000b84248b14";
export const TABLES = {
  PROFILES: "profile",
};

export const BUCKET_ID = "692b5c28001a8ac74c8f";

export default client;
