# Deployment Guide - LivishOS Portfolio v2.0

This project is built with **Vite + React + Tailwind CSS v4**. Below are the instructions to deploy your Linux-themed terminal portfolio to popular hosting platforms.

## Prerequisites

Ensure you have run the build command to generate the production files:

```bash
npm run build
```

This will create a `dist` folder containing your static website.

---

## Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy Vite apps with zero configuration.

### Method A: Vercel CLI

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. Follow the prompts. Vercel automatically detects Vite configuration.

### Method B: GitHub Integration

1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com) and sign in.
3. Click "New Project" and import your GitHub repository.
4. Vercel will automatically detect the framework and configure build settings.
5. Click "Deploy" and your site will be live in seconds!

**Your site will be available at**: `https://your-project-name.vercel.app`

---

## Option 2: Netlify

### Method A: Netlify CLI

1. **Install Netlify CLI**:
   ```bash
   npm install netlify-cli -g
   ```

2. **Deploy**:
   ```bash
   netlify deploy
   ```

3. Follow the prompts:
   - **Publish directory**: `dist`

4. For production deployment:
   ```bash
   netlify deploy --prod
   ```

### Method B: GitHub Integration

1. Push your code to GitHub.
2. Log in to [Netlify](https://www.netlify.com).
3. Click "New site from Git" → Choose your repository.
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click "Deploy site"

**Your site will be available at**: `https://your-site-name.netlify.app`

---

## Option 3: GitHub Pages

1. **Install gh-pages**:
   ```bash
   npm install gh-pages --save-dev
   ```

2. **Update `vite.config.js`**:
   Set the base URL to your repository name:
   ```js
   // vite.config.js
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'
   import tailwindcss from '@tailwindcss/vite'

   export default defineConfig({
     base: '/your-repo-name/',  // Add this line
     plugins: [react(), tailwindcss()],
   })
   ```

3. **Add deploy scripts to `package.json`**:
   ```json
   "scripts": {
     "dev": "vite",
     "build": "vite build",
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

**Your site will be available at**: `https://your-username.github.io/your-repo-name/`

---

## Option 4: Cloudflare Pages

1. Push your code to GitHub.
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/).
3. Click "Create a project" → Connect to Git.
4. Select your repository.
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
6. Click "Save and Deploy"

**Your site will be available at**: `https://your-project.pages.dev`

---

## Option 5: Manual Deployment (Any Static Host)

You can host the `dist` folder on any static file server:

- **Apache/Nginx**: Upload contents of `dist` to your server's `public_html` or root directory.
- **Hostinger/cPanel**: Use File Manager to upload `dist` contents.
- **AWS S3**: Upload `dist` folder and enable static website hosting.

---

## Environment Variables (If Needed)

If you need to use environment variables:

1. Create a `.env` file in the root:
   ```
   VITE_API_URL=https://your-api.com
   ```

2. Access in your code:
   ```js
   const apiUrl = import.meta.env.VITE_API_URL
   ```

3. For production, add environment variables in your hosting platform's dashboard.

---

## Post-Deployment Checklist

- ✅ Test all terminal commands (`all`, `about`, `skills`, `exp`, `project`, `contact`, `neofetch`)
- ✅ Verify responsive design on mobile devices
- ✅ Check that all links (email, phone, LinkedIn) work correctly
- ✅ Test scrolling and terminal input functionality
- ✅ Verify the green terminal theme displays correctly

---

## Troubleshooting

**Issue**: Blank page after deployment
- **Solution**: Check if `base` in `vite.config.js` is set correctly for your hosting platform.

**Issue**: Tailwind styles not loading
- **Solution**: Ensure `@tailwindcss/vite` plugin is installed and configured in `vite.config.js`.

**Issue**: 404 errors on refresh
- **Solution**: Configure your hosting platform for SPA routing (most platforms do this automatically).

---

## Need Help?

- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com/)

---

**Happy Deploying! 🚀**
