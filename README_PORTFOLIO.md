# 🎯 Portfolio Website - Nuxt 4 + Appwrite

Complete portfolio website with blog and project showcase using Nuxt 4 and Appwrite.

## 🚀 Quick Start

```bash
npm install        # Install dependencies
npm run dev       # Start development server
```

Visit `http://localhost:3000/admin/blog` to create your first post!

## 📖 Documentation

| File                          | Content               | Time              |
| ----------------------------- | --------------------- | ----------------- |
| **QUICK_START.md**            | Fast setup (10 min)   | ⚡ Start here     |
| **SETUP_GUIDE.md**            | Complete instructions | 📚 Detailed guide |
| **API_REFERENCE.md**          | Code documentation    | 🔍 API docs       |
| **IMPLEMENTATION_SUMMARY.md** | What's built          | 📋 Overview       |
| **FILE_MANIFEST.md**          | File listing          | 📁 Files          |

👉 **Start with QUICK_START.md** for fastest setup!

## ✨ Features

✅ Blog post CRUD with images
✅ Project showcase with galleries
✅ Admin management panels
✅ Responsive design
✅ Dark theme
✅ Image storage integration
✅ Tag system
✅ Featured content

## 🛠 Tech Stack

- **Nuxt 4.2.1** - Frontend framework
- **Vue 3** - UI library
- **Tailwind CSS** - Styling
- **Appwrite** - Backend & storage

## 📱 Pages

- `/` - Home
- `/about` - About
- `/blog` - Blog list
- `/projects` - Projects
- `/admin/blog` - Blog admin
- `/admin/projects` - Projects admin

## ⚙️ Setup

1. Create Appwrite database `portfolio_db`
2. Create collections: `blog_posts`, `projects`
3. Create bucket: `portfolio_images`
4. Update `DATABASE_ID` in `app/utils/appwrite.js`

## 🚀 Build & Deploy

```bash
npm run build      # Production build
npm run preview    # Preview build
npm run generate   # Static site
```

## 📞 Need Help?

- Read **QUICK_START.md** for fast answers
- Read **SETUP_GUIDE.md** for detailed help
- Check **API_REFERENCE.md** for code docs

---

**Status:** ✅ Production Ready | **Version:** 1.0 | **Updated:** November 2025
