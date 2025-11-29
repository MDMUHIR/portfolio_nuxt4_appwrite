import { Client, Databases, Storage, Account, ID, Query } from "appwrite";

// Initialize Appwrite Client
const client = new Client();

client
  .setEndpoint("https://fra.cloud.appwrite.io/v1")
  .setProject("692b5b7f00247b951cef")
//   .setKey(
//     "standard_4484777673ad8890bfa3da4d2407558c7bb81b4935d9faffd6666c02783c500c02e91de0b5b81fb0f02d9d13cae0f2cbe81fd2b605432e6ea91199a05a9c7e438250a7266c47747c1f09d08bc46e500cfef8b34ec72ed27fa0d69ed3ac4e896c744e89f5267be89ab65d1032f9660432f5c49e2821d4aae4982ee826edcee7ef"
//   );

// Initialize Services
export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export { ID, Query };

// Database and Table IDs
export const DATABASE_ID = "692b5be7000b84248b14";
export const TABLES = {
  PROFILES: "profile",
//   PROJECTS: "projects",
//   BLOGS: "blogs",
};

export const BUCKET_ID = "692b5c28001a8ac74c8f"; // Create this in Appwrite

export default client;
