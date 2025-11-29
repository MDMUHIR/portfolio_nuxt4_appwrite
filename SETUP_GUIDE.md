# Portfolio Website - Nuxt 4 + Appwrite Integration Guide

A full-featured portfolio website with CMS capabilities for managing blog posts and project showcases using Nuxt 4 and Appwrite.

## 🚀 Features

- **Blog Management**: Create, read, update, and delete blog posts with featured images
- **Project Showcase**: Display portfolio projects with galleries and links
- **Admin Panel**: Dedicated admin interface for managing content
- **Responsive Design**: Mobile-friendly design with Tailwind CSS
- **Image Storage**: Appwrite storage integration for hosting images
- **Fast & Modern**: Built with Nuxt 4, Vue 3, and TypeScript support

## 📋 Prerequisites

Before you start, you need:

- Node.js 16+ and npm/yarn
- Appwrite account with cloud instance
- Your Appwrite Project ID and Endpoint

## 🔧 Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Appwrite

You'll need to set up the following in your Appwrite console:

#### a) Create a Database

1. Go to Appwrite Console → Databases
2. Create a new database named `portfolio_db`
3. Note the Database ID

#### b) Create Collections

**Blog Posts Collection:**

- Name: `blog_posts`
- Attributes:
  - `title` (String, Required)
  - `slug` (String)
  - `content` (String, Required)
  - `excerpt` (String, Required)
  - `imageId` (String) - File ID from storage
  - `author` (String)
  - `tags` (Array of Strings)
  - `status` (String, Enum: published/draft)

**Projects Collection:**

- Name: `projects`
- Attributes:
  - `title` (String, Required)
  - `slug` (String)
  - `shortDescription` (String, Required)
  - `description` (String, Required)
  - `category` (String)
  - `thumbnailId` (String)
  - `imageIds` (Array of Strings)
  - `technologies` (Array of Strings)
  - `liveUrl` (String)
  - `githubUrl` (String)
  - `featured` (Boolean)
  - `status` (String, Enum: completed/in-progress/planned)

#### c) Create a Storage Bucket

1. Go to Appwrite Console → Storage
2. Create a new bucket named `portfolio_images`
3. Enable file uploads (set appropriate permissions)
4. Increase maximum file size if needed

### 3. Update Configuration

Update `app/utils/appwrite.js` with your credentials:

```javascript
export const DATABASE_ID = "your-database-id"; // From Appwrite Console
export const BUCKET_ID = "portfolio_images";
```

The Endpoint and Project ID are already configured:

- Endpoint: `https://sgp.cloud.appwrite.io/v1`
- Project ID: `6927347e00295b76fc7e`

### 4. Enable API Keys (Optional)

For production, you might want to use API Keys instead of anonymous access:

1. Go to Appwrite Console → Settings → API Keys
2. Create a new API key with appropriate permissions
3. Update the client initialization if needed

## 📁 Project Structure

```
app/
├── pages/
│   ├── index.vue              # Home page
│   ├── about.vue              # About page
│   ├── blog/
│   │   ├── index.vue          # Blog list
│   │   └── [slug].vue         # Blog post detail
│   ├── projects/
│   │   ├── index.vue          # Projects showcase
│   │   └── [slug].vue         # Project detail
│   └── admin/
│       ├── blog.vue           # Blog admin panel
│       └── projects.vue       # Projects admin panel
├── layouts/
│   └── default.vue            # Main layout with navigation
├── composables/
│   ├── useBlogPosts.js        # Blog CRUD composable
│   └── useProjects.js         # Projects CRUD composable
├── utils/
│   └── appwrite.js            # Appwrite client setup
└── assets/
    └── css/
        └── main.css           # Global styles
```

## 🔑 Key Features Explained

### Blog Posts Management (`useBlogPosts.js`)

**CRUD Operations:**

- `fetchBlogPosts()` - Get all blog posts
- `fetchBlogPostById(id)` - Get single blog post
- `createBlogPost(data)` - Create new blog post with image
- `updateBlogPost(id, data)` - Update existing blog post
- `deleteBlogPost(id)` - Delete blog post and associated image
- `getImageUrl(imageId)` - Get image preview URL

**Features:**

- Automatic slug generation
- Image upload and management
- Tag system
- Draft/Published status
- Author tracking
- Timestamps

### Projects Management (`useProjects.js`)

**CRUD Operations:**

- `fetchProjects()` - Get all projects
- `fetchProjectById(id)` - Get single project
- `createProject(data)` - Create new project with images
- `updateProject(id, data)` - Update existing project
- `deleteProject(id)` - Delete project and all images
- `getImageUrl(imageId)` - Get image preview URL

**Features:**

- Thumbnail and gallery images
- Multiple technology tags
- Live demo and GitHub links
- Featured projects
- Category system
- Status tracking (completed/in-progress/planned)

## 📖 Usage Examples

### Creating a Blog Post

```javascript
const { createBlogPost } = useBlogPosts();

const formData = {
  title: "Getting Started with Vue 3",
  excerpt: "A beginner guide to Vue 3",
  content: "Full blog content here...",
  author: "Your Name",
  tags: ["vue", "javascript", "tutorial"],
  image: fileInput.files[0], // File object
  status: "published",
};

await createBlogPost(formData);
```

### Creating a Project

```javascript
const { createProject } = useProjects();

const formData = {
  title: "Amazing Web App",
  shortDescription: "A web application for...",
  description: "Full description...",
  category: "web",
  technologies: ["Vue.js", "Node.js", "MongoDB"],
  thumbnail: fileInput.files[0], // File object
  images: galleryFiles, // Array of File objects
  liveUrl: "https://example.com",
  githubUrl: "https://github.com/user/repo",
  featured: true,
  status: "completed",
};

await createProject(formData);
```

## 🚀 Running the Application

### Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your portfolio

### Production Build

```bash
npm run build
npm run preview
```

### Generate Static Site

```bash
npm run generate
```

## 🎨 Customization

### Styling

- The project uses Tailwind CSS with dark theme
- Main colors: Blue (`from-blue-400 to-purple-500`)
- Edit `app/assets/css/main.css` for custom styles

### Branding

- Update logo in `layouts/default.vue`
- Change colors in component files
- Update social links in footer
- Modify about section text

### Navigation

- Add/remove menu items in `layouts/default.vue`
- Update page routes in `pages/`

## 🔐 Security Considerations

1. **API Keys**: Keep Appwrite API keys secure
2. **Permissions**: Set proper read/write permissions in Appwrite
3. **Validation**: Validate all input on client and server side
4. **File Uploads**: Restrict file types and sizes in Appwrite

## 📝 Environment Variables (Optional)

For production deployment, create `.env` file:

```
NUXT_PUBLIC_APPWRITE_ENDPOINT=https://sgp.cloud.appwrite.io/v1
NUXT_PUBLIC_APPWRITE_PROJECT_ID=6927347e00295b76fc7e
NUXT_PUBLIC_APPWRITE_DATABASE_ID=your-database-id
NUXT_PUBLIC_APPWRITE_BUCKET_ID=portfolio_images
```

Update `app/utils/appwrite.js` to use environment variables:

```javascript
const endpoint =
  process.env.NUXT_PUBLIC_APPWRITE_ENDPOINT ||
  "https://sgp.cloud.appwrite.io/v1";
const projectId =
  process.env.NUXT_PUBLIC_APPWRITE_PROJECT_ID || "6927347e00295b76fc7e";
```

## 🐛 Troubleshooting

### Images not loading

- Check if bucket permissions allow read access
- Verify imageId is stored correctly in database
- Ensure file exists in storage

### Blog/Projects not appearing

- Check if database and collections are created
- Verify database ID and collection names match
- Check browser console for API errors

### Form submission fails

- Check Appwrite console for error messages
- Verify file size is under limit
- Ensure all required fields are filled

## 📚 Useful Links

- [Nuxt Documentation](https://nuxt.com/docs)
- [Appwrite Documentation](https://appwrite.io/docs)
- [Vue 3 Guide](https://vuejs.org/)
- [Tailwind CSS](https://tailwindcss.com/)

## 🤝 Support

For issues or questions:

1. Check the troubleshooting section
2. Review Appwrite and Nuxt documentation
3. Check browser console for error messages
4. Verify configuration settings

## 📄 License

This project is open source and available under the MIT License.

---

**Ready to launch your portfolio?** Start by accessing the admin panels:

- Blog Admin: `/admin/blog`
- Projects Admin: `/admin/projects`

Happy coding! 🚀
