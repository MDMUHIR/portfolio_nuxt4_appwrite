# Quick Start Guide - Portfolio Website

Get your portfolio website up and running in 10 minutes!

## ⚡ Quick Setup (Step-by-Step)

### Step 1: Prepare Appwrite Console (3 minutes)

1. Go to [Appwrite Console](https://cloud.appwrite.io)
2. Create a new database called `portfolio_db`

   - Click "Create Collection" and add these fields:

   **For Blog Posts Collection:**

   - `title` (String, 255 chars, Required)
   - `slug` (String, 255 chars)
   - `excerpt` (String, 1000 chars, Required)
   - `content` (String, 10000 chars, Required)
   - `author` (String, 255 chars)
   - `imageId` (String, 255 chars)
   - `tags` (String array)
   - `status` (String, 50 chars)

   **For Projects Collection:**

   - `title` (String, 255 chars, Required)
   - `slug` (String, 255 chars)
   - `shortDescription` (String, 1000 chars, Required)
   - `description` (String, 10000 chars, Required)
   - `category` (String, 100 chars)
   - `thumbnailId` (String, 255 chars)
   - `imageIds` (String array)
   - `technologies` (String array)
   - `liveUrl` (String, 500 chars)
   - `githubUrl` (String, 500 chars)
   - `featured` (Boolean)
   - `status` (String, 50 chars)

3. Create a Storage Bucket called `portfolio_images`

### Step 2: Update Configuration (1 minute)

Edit `app/utils/appwrite.js`:

```javascript
export const DATABASE_ID = "your-database-id"; // Replace with your Database ID from Appwrite console
```

That's it! Your credentials are already configured.

### Step 3: Install & Run (2 minutes)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit: `http://localhost:3000`

### Step 4: Start Creating Content (4 minutes)

Navigate to `/admin/blog` or `/admin/projects` and start adding:

**Blog Post Example:**

- Title: "My First Blog Post"
- Excerpt: "A brief description..."
- Content: "Full blog content here..."
- Select an image
- Add tags: javascript, vue, tutorial
- Publish!

**Project Example:**

- Title: "Amazing Web App"
- Short Description: "A web app that does X"
- Full Description: "Detailed explanation..."
- Category: web
- Technologies: Vue.js, Node.js, MongoDB
- Upload images
- Add links and mark as featured

## 📱 Available Pages

| URL                | Purpose                            |
| ------------------ | ---------------------------------- |
| `/`                | Home page with hero and previews   |
| `/about`           | About page with bio and experience |
| `/projects`        | Portfolio projects showcase        |
| `/projects/[slug]` | Project detail page                |
| `/blog`            | Blog posts list                    |
| `/blog/[slug]`     | Blog post detail page              |
| `/admin/blog`      | Blog management panel              |
| `/admin/projects`  | Projects management panel          |

## 🎨 Customization Tips

### Change Colors

Edit `app/layouts/default.vue` and component files. Replace:

- `from-blue-400 to-purple-500` with your gradient colors
- `bg-slate-*` with your preferred shades

### Update About Page

Edit `app/pages/about.vue`:

- Add your name, bio, skills
- Update experience section
- Add education details
- Change social links

### Update Footer

Edit `app/layouts/default.vue` footer section:

- Add your social media links
- Update contact info
- Change copyright text

### Update Home Page

Edit `app/pages/index.vue`:

- Personalize hero section
- Update featured projects section
- Customize CTA section
- Add your contact email

## 🔍 Testing the Admin Panel

### Create a Blog Post:

1. Go to `/admin/blog`
2. Click "+ New Blog Post"
3. Fill in the form
4. Upload an image
5. Click "Create Post"

### Create a Project:

1. Go to `/admin/projects`
2. Click "+ New Project"
3. Fill in details
4. Upload thumbnail and gallery images
5. Click "Create Project"

## ⚠️ Common Issues

### Images not showing?

- Check file is uploaded in Appwrite Storage
- Verify `BUCKET_ID` is correct in `appwrite.js`
- Check Appwrite Storage bucket permissions

### Form won't submit?

- Check browser console for errors
- Verify database collections exist
- Ensure all required fields are filled
- Check Appwrite console for permission errors

### 404 on admin pages?

- Verify file paths in `/app/pages/admin/`
- Check Nuxt routing is working
- Try clearing `.nuxt` folder and rebuilding

## 🚀 Next Steps

1. **Customize Branding**

   - Update logo and colors
   - Personalize about section
   - Add your information

2. **Add Content**

   - Write first blog post
   - Add projects to showcase
   - Upload portfolio images

3. **Deploy**

   - Build: `npm run build`
   - Deploy to Vercel, Netlify, or your host
   - Update Appwrite CORS settings

4. **SEO Optimization**
   - Add meta tags in pages
   - Create sitemap
   - Add robots.txt content

## 📚 Full Documentation

For detailed information, see `SETUP_GUIDE.md`

## 💡 Pro Tips

- **Draft posts**: Create posts without publishing first
- **Featured projects**: Mark important projects as featured
- **Tags**: Use consistent tags for better blog organization
- **Categories**: Organize projects by category for filtering
- **Thumbnails**: Use good quality images for project thumbnails
- **Descriptions**: Write clear, concise descriptions for SEO

## 🎯 What's Included

✅ Pre-built pages and layouts
✅ Appwrite integration (CRUD operations)
✅ Image upload and management
✅ Responsive design
✅ Admin management panels
✅ Tailwind CSS styling
✅ Modern Vue 3 + Nuxt 4

## 🤔 Need Help?

1. Check SETUP_GUIDE.md for detailed info
2. Review example pages in `/app/pages/`
3. Check composables in `/app/composables/`
4. Read Appwrite documentation: https://appwrite.io/docs
5. Read Nuxt documentation: https://nuxt.com/docs

---

**You're all set!** 🎉 Your portfolio website is ready. Go to `/admin/blog` and create your first post!
