import { Client, Databases, ID } from "appwrite";

/**
 * Appwrite Database Setup Script
 *
 * This script creates the necessary database structure for the portfolio application.
 * Run this once to set up your Appwrite instance.
 *
 * Prerequisites:
 * 1. Have an Appwrite instance running
 * 2. Create a new database through the console (note the Database ID)
 * 3. Update the configuration below with your credentials
 */

// Configuration - UPDATE THESE VALUES
const APPWRITE_ENDPOINT = "https://sgp.cloud.appwrite.io/v1";
const APPWRITE_PROJECT_ID = "6927347e00295b76fc7e";
const DATABASE_ID = "portfolio_db"; // Create this database first in Appwrite console

// Initialize Client
const client = new Client();
client.setEndpoint(APPWRITE_ENDPOINT).setProject(APPWRITE_PROJECT_ID);

const databases = new Databases(client);

/**
 * Setup Blog Posts Collection
 */
async function setupBlogPostsCollection() {
  try {
    console.log("Setting up Blog Posts collection...");

    const collection = await databases.createCollection(
      DATABASE_ID,
      "blog_posts",
      "Blog Posts",
      [
        {
          key: "title",
          type: "string",
          size: 255,
          required: true,
          array: false,
        },
        {
          key: "slug",
          type: "string",
          size: 255,
          required: false,
          array: false,
        },
        {
          key: "excerpt",
          type: "string",
          size: 1000,
          required: true,
          array: false,
        },
        {
          key: "content",
          type: "string",
          size: 10000,
          required: true,
          array: false,
        },
        {
          key: "author",
          type: "string",
          size: 255,
          required: false,
          array: false,
        },
        {
          key: "imageId",
          type: "string",
          size: 255,
          required: false,
          array: false,
        },
        {
          key: "tags",
          type: "string",
          size: 255,
          required: false,
          array: true,
        },
        {
          key: "status",
          type: "string",
          size: 50,
          required: false,
          array: false,
        },
      ]
    );

    console.log("✓ Blog Posts collection created successfully!");
    return collection;
  } catch (error) {
    if (error.code === 409) {
      console.log("✓ Blog Posts collection already exists");
    } else {
      console.error("Error creating Blog Posts collection:", error.message);
      throw error;
    }
  }
}

/**
 * Setup Projects Collection
 */
async function setupProjectsCollection() {
  try {
    console.log("Setting up Projects collection...");

    const collection = await databases.createCollection(
      DATABASE_ID,
      "projects",
      "Projects",
      [
        {
          key: "title",
          type: "string",
          size: 255,
          required: true,
          array: false,
        },
        {
          key: "slug",
          type: "string",
          size: 255,
          required: false,
          array: false,
        },
        {
          key: "shortDescription",
          type: "string",
          size: 1000,
          required: true,
          array: false,
        },
        {
          key: "description",
          type: "string",
          size: 10000,
          required: true,
          array: false,
        },
        {
          key: "category",
          type: "string",
          size: 100,
          required: false,
          array: false,
        },
        {
          key: "thumbnailId",
          type: "string",
          size: 255,
          required: false,
          array: false,
        },
        {
          key: "imageIds",
          type: "string",
          size: 255,
          required: false,
          array: true,
        },
        {
          key: "technologies",
          type: "string",
          size: 255,
          required: false,
          array: true,
        },
        {
          key: "liveUrl",
          type: "string",
          size: 500,
          required: false,
          array: false,
        },
        {
          key: "githubUrl",
          type: "string",
          size: 500,
          required: false,
          array: false,
        },
        {
          key: "featured",
          type: "boolean",
          required: false,
          array: false,
        },
        {
          key: "status",
          type: "string",
          size: 50,
          required: false,
          array: false,
        },
      ]
    );

    console.log("✓ Projects collection created successfully!");
    return collection;
  } catch (error) {
    if (error.code === 409) {
      console.log("✓ Projects collection already exists");
    } else {
      console.error("Error creating Projects collection:", error.message);
      throw error;
    }
  }
}

/**
 * Main setup function
 */
async function setupDatabase() {
  try {
    console.log("\n🚀 Starting Appwrite Database Setup...\n");

    // Create collections
    await setupBlogPostsCollection();
    await setupProjectsCollection();

    console.log("\n✅ Database setup completed successfully!");
    console.log("\n📝 Next steps:");
    console.log("1. Update DATABASE_ID in app/utils/appwrite.js");
    console.log("2. Create a 'portfolio_images' bucket in Appwrite Storage");
    console.log("3. Set proper permissions on your collections");
    console.log("4. Run 'npm run dev' to start development server\n");
  } catch (error) {
    console.error("\n❌ Setup failed:", error.message);
    process.exit(1);
  }
}

// Run setup
setupDatabase();
