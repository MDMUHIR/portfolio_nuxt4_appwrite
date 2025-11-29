# API Reference - Blog & Projects Composables

## useBlogPosts Composable

Location: `app/composables/useBlogPosts.js`

### State

```javascript
const blogPosts = ref([]); // Array of all blog posts
const currentPost = ref(null); // Currently loaded blog post
const loading = ref(false); // Loading state
const error = ref(null); // Error message
```

### Methods

#### fetchBlogPosts()

Fetch all blog posts from Appwrite.

**Signature:**

```javascript
fetchBlogPosts(): Promise<Document[]>
```

**Parameters:** None

**Returns:** Array of blog post documents

**Example:**

```javascript
const { fetchBlogPosts, blogPosts } = useBlogPosts();

await fetchBlogPosts();
console.log(blogPosts.value); // Array of all posts
```

**Error Handling:**

```javascript
const { error } = useBlogPosts();
if (error.value) {
  console.error("Failed to fetch posts:", error.value);
}
```

---

#### fetchBlogPostById(id)

Fetch a single blog post by ID.

**Signature:**

```javascript
fetchBlogPostById(id: string): Promise<Document>
```

**Parameters:**

- `id` (string): Blog post document ID

**Returns:** Single blog post document

**Example:**

```javascript
const { fetchBlogPostById, currentPost } = useBlogPosts();

await fetchBlogPostById("post-id-123");
console.log(currentPost.value.title); // Post title
```

---

#### createBlogPost(postData)

Create a new blog post with optional image.

**Signature:**

```javascript
createBlogPost(postData: BlogPostInput): Promise<Document>
```

**Parameters:**

```javascript
interface BlogPostInput {
  title: string              // Required
  slug?: string              // Optional, auto-generated if empty
  excerpt: string            // Required
  content: string            // Required
  author?: string            // Optional
  image?: File               // Optional File object
  tags?: string[]            // Optional array
  status?: 'published' | 'draft'  // Optional, default: 'published'
}
```

**Returns:** Created blog post document

**Example:**

```javascript
const { createBlogPost } = useBlogPosts();

const newPost = await createBlogPost({
  title: "Getting Started with Vue 3",
  excerpt: "A beginner guide to Vue 3 fundamentals",
  content: "Full blog content...",
  author: "John Doe",
  image: fileInput.files[0],
  tags: ["vue", "javascript", "tutorial"],
  status: "published",
});

console.log(newPost.$id); // New post ID
```

**Error Handling:**

```javascript
try {
  await createBlogPost(postData);
} catch (error) {
  console.error("Failed to create post:", error.message);
}
```

---

#### updateBlogPost(id, postData)

Update an existing blog post.

**Signature:**

```javascript
updateBlogPost(id: string, postData: BlogPostInput): Promise<Document>
```

**Parameters:**

- `id` (string): Blog post document ID
- `postData` (object): Updated blog post data (same as createBlogPost)

**Returns:** Updated blog post document

**Example:**

```javascript
const { updateBlogPost } = useBlogPosts();

const updated = await updateBlogPost("post-id-123", {
  title: "Updated Title",
  excerpt: "Updated excerpt",
  content: "Updated content",
  tags: ["vue", "updated"],
  status: "draft",
});
```

---

#### deleteBlogPost(id)

Delete a blog post and its associated image.

**Signature:**

```javascript
deleteBlogPost(id: string): Promise<boolean>
```

**Parameters:**

- `id` (string): Blog post document ID

**Returns:** Boolean indicating success

**Example:**

```javascript
const { deleteBlogPost } = useBlogPosts();

if (confirm("Delete this post?")) {
  await deleteBlogPost("post-id-123");
  console.log("Post deleted");
}
```

---

#### getImageUrl(imageFileId)

Generate a preview URL for a blog post image.

**Signature:**

```javascript
getImageUrl(imageFileId: string | null): string | null
```

**Parameters:**

- `imageFileId` (string): File ID from Appwrite Storage

**Returns:** Image preview URL or null

**Example:**

```javascript
const { getImageUrl } = useBlogPosts();

const imageUrl = getImageUrl(post.imageId);
if (imageUrl) {
  console.log(imageUrl); // https://sgp.cloud.appwrite.io/...
}
```

---

## useProjects Composable

Location: `app/composables/useProjects.js`

### State

```javascript
const projects = ref([]); // Array of all projects
const currentProject = ref(null); // Currently loaded project
const loading = ref(false); // Loading state
const error = ref(null); // Error message
```

### Methods

#### fetchProjects()

Fetch all projects from Appwrite.

**Signature:**

```javascript
fetchProjects(): Promise<Document[]>
```

**Parameters:** None

**Returns:** Array of project documents

**Example:**

```javascript
const { fetchProjects, projects } = useProjects();

await fetchProjects();
console.log(projects.value); // Array of all projects
```

---

#### fetchProjectById(id)

Fetch a single project by ID.

**Signature:**

```javascript
fetchProjectById(id: string): Promise<Document>
```

**Parameters:**

- `id` (string): Project document ID

**Returns:** Single project document

**Example:**

```javascript
const { fetchProjectById, currentProject } = useProjects();

await fetchProjectById("project-id-123");
console.log(currentProject.value.title); // Project title
```

---

#### createProject(projectData)

Create a new project with thumbnail and gallery images.

**Signature:**

```javascript
createProject(projectData: ProjectInput): Promise<Document>
```

**Parameters:**

```javascript
interface ProjectInput {
  title: string                          // Required
  slug?: string                          // Optional, auto-generated if empty
  shortDescription: string               // Required
  description: string                    // Required
  category?: string                      // Optional
  thumbnail?: File                       // Optional File object
  images?: File[]                        // Optional File array
  technologies?: string[]                // Optional array
  liveUrl?: string                       // Optional URL
  githubUrl?: string                     // Optional URL
  featured?: boolean                     // Optional, default: false
  status?: 'completed' | 'in-progress' | 'planned'  // Optional
}
```

**Returns:** Created project document

**Example:**

```javascript
const { createProject } = useProjects();

const newProject = await createProject({
  title: "E-Commerce Platform",
  shortDescription: "Modern e-commerce with Vue",
  description: "Full e-commerce platform built with Vue 3 and Node.js...",
  category: "web",
  thumbnail: thumbnailFile,
  images: [image1, image2, image3],
  technologies: ["Vue.js", "Node.js", "MongoDB", "Stripe"],
  liveUrl: "https://ecommerce-demo.com",
  githubUrl: "https://github.com/user/ecommerce",
  featured: true,
  status: "completed",
});
```

---

#### updateProject(id, projectData)

Update an existing project.

**Signature:**

```javascript
updateProject(id: string, projectData: ProjectInput): Promise<Document>
```

**Parameters:**

- `id` (string): Project document ID
- `projectData` (object): Updated project data

**Returns:** Updated project document

**Example:**

```javascript
const { updateProject } = useProjects();

const updated = await updateProject("project-id-123", {
  title: "Updated Title",
  featured: true,
  status: "in-progress",
});
```

---

#### deleteProject(id)

Delete a project and all associated images.

**Signature:**

```javascript
deleteProject(id: string): Promise<boolean>
```

**Parameters:**

- `id` (string): Project document ID

**Returns:** Boolean indicating success

**Example:**

```javascript
const { deleteProject } = useProjects();

if (confirm("Delete this project?")) {
  await deleteProject("project-id-123");
  console.log("Project deleted");
}
```

---

#### getImageUrl(imageFileId)

Generate a preview URL for a project image.

**Signature:**

```javascript
getImageUrl(imageFileId: string | null): string | null
```

**Parameters:**

- `imageFileId` (string): File ID from Appwrite Storage

**Returns:** Image preview URL or null

**Example:**

```javascript
const { getImageUrl } = useProjects();

const thumbnailUrl = getImageUrl(project.thumbnailId);
const galleryUrls = project.imageIds.map((id) => getImageUrl(id));
```

---

## Appwrite Client Configuration

Location: `app/utils/appwrite.js`

### Exports

```javascript
// Client instance
export const client          // Appwrite Client

// Services
export const account         // Account service
export const databases       // Databases service
export const storage         // Storage service

// Utilities
export { ID, Query }         // Appwrite ID and Query utilities

// Configuration
export const DATABASE_ID     // Database identifier
export const COLLECTIONS    // Collection IDs object
export const BUCKET_ID      // Storage bucket identifier
```

### Usage Example

```javascript
import {
  databases,
  storage,
  DATABASE_ID,
  COLLECTIONS,
  BUCKET_ID,
  ID,
  Query,
} from "~/utils/appwrite";

// Fetch documents
const response = await databases.listDocuments(
  DATABASE_ID,
  COLLECTIONS.BLOG_POSTS,
  [Query.orderDesc("$createdAt")]
);

// Upload file
const file = await storage.createFile(BUCKET_ID, ID.unique(), fileObject);

// Get document
const doc = await databases.getDocument(
  DATABASE_ID,
  COLLECTIONS.BLOG_POSTS,
  docId
);
```

---

## Error Handling Examples

### Try-Catch Pattern

```javascript
const { createBlogPost, error } = useBlogPosts();

try {
  await createBlogPost(formData);
  console.log("Success!");
} catch (err) {
  console.error("Error:", err.message);
  // Handle error (show user message, etc.)
}
```

### Reactive Error Handling

```javascript
const { blogPosts, error, loading } = useBlogPosts();

// In template:
// <div v-if="error" class="error">{{ error }}</div>
// <div v-if="loading" class="spinner"></div>
// <div v-else>Content</div>
```

### Error Types

Common Appwrite errors:

- **401**: Unauthorized (permission denied)
- **404**: Resource not found
- **409**: Conflict (duplicate resource)
- **413**: Payload too large (file too big)
- **500**: Server error

---

## Performance Tips

1. **Debounce searches** when filtering
2. **Paginate large lists** using Query limits
3. **Cache images** with appropriate headers
4. **Lazy load images** in galleries
5. **Minimize re-renders** with proper ref usage

---

## Common Patterns

### Pagination

```javascript
const limit = 10;
const offset = page * limit;

const response = await databases.listDocuments(
  DATABASE_ID,
  COLLECTIONS.BLOG_POSTS,
  [Query.limit(limit), Query.offset(offset), Query.orderDesc("$createdAt")]
);
```

### Searching

```javascript
const response = await databases.listDocuments(
  DATABASE_ID,
  COLLECTIONS.BLOG_POSTS,
  [Query.search("title", searchTerm)]
);
```

### Filtering

```javascript
const response = await databases.listDocuments(
  DATABASE_ID,
  COLLECTIONS.PROJECTS,
  [Query.equal("status", "completed")]
);
```

---

## Data Validation

Always validate user input:

```javascript
// Client-side validation
function validateBlogPost(post) {
  if (!post.title?.trim()) throw new Error("Title required");
  if (!post.excerpt?.trim()) throw new Error("Excerpt required");
  if (!post.content?.trim()) throw new Error("Content required");
  if (post.image && post.image.size > 5242880) {
    throw new Error("Image too large (max 5MB)");
  }
  return true;
}
```

---

## TypeScript Support

Add TypeScript support by creating interface files:

```typescript
// composables/types.ts
export interface BlogPost {
  $id: string;
  $createdAt: string;
  $updatedAt: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  imageId: string;
  tags: string[];
  status: "published" | "draft";
}

export interface Project {
  $id: string;
  $createdAt: string;
  $updatedAt: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  category: string;
  thumbnailId: string;
  imageIds: string[];
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  status: "completed" | "in-progress" | "planned";
}
```

---

For more information, visit:

- [Appwrite SDK Docs](https://appwrite.io/docs/references)
- [Vue 3 Composables](https://vuejs.org/guide/extras/composition-api-faq.html)
- [Nuxt Docs](https://nuxt.com/docs)
