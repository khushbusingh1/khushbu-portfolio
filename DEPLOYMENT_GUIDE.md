# GitHub Pages Deployment Guide

## 📦 Prerequisites
- Git installed on your system
- GitHub account
- Node.js and npm installed

## 🚀 Complete Deployment Steps

### 1. Install GitHub Pages Package
```bash
cd /home/sanjsingh/work/llm/khushbu-portfolio/react-portfolio
npm install --save-dev gh-pages
```

### 2. Build the Project
```bash
npm run build
```

### 3. Initialize Git (if not already done)
```bash
cd /home/sanjsingh/work/llm/khushbu-portfolio
git init
git add .
git commit -m "Initial commit - React portfolio"
```

### 4. Connect to GitHub Repository
```bash
# If you haven't added the remote yet
git remote add origin https://github.com/khushbusingh1/khushbu-portfolio.git

# Verify remote is set
git remote -v
```

### 5. Push to Main Branch
```bash
# Push your code to main branch first
git branch -M main
git push -u origin main
```

### 6. Deploy to GitHub Pages
```bash
cd react-portfolio
npm run deploy
```

This will:
- Build your project
- Create a `gh-pages` branch
- Push the built files to that branch
- Your site will be live at: https://khushbusingh1.github.io/khushbu-portfolio

### 7. Configure GitHub Pages (One-time setup)
1. Go to your repository: https://github.com/khushbusingh1/khushbu-portfolio
2. Click on **Settings** tab
3. Scroll down to **Pages** section in the left sidebar
4. Under **Source**, select **Deploy from a branch**
5. Under **Branch**, select **gh-pages** and **/ (root)**
6. Click **Save**

## 🔄 Updating Your Site

Whenever you make changes:

```bash
# 1. Make your changes
# 2. Commit them
git add .
git commit -m "Update: description of changes"
git push origin main

# 3. Deploy to GitHub Pages
cd react-portfolio
npm run deploy
```

## 🌐 Your Live URLs

- **GitHub Pages**: https://khushbusingh1.github.io/khushbu-portfolio
- **Repository**: https://github.com/khushbusingh1/khushbu-portfolio

## ⚠️ Important Notes

1. **Wait Time**: After deploying, it may take 5-10 minutes for changes to appear
2. **Cache**: Clear browser cache if you don't see updates
3. **HTTPS**: GitHub Pages automatically provides HTTPS
4. **Custom Domain**: You can add a custom domain in GitHub Pages settings

## 🛠️ Troubleshooting

### If deployment fails:
1. Make sure you have push access to the repository
2. Check that `gh-pages` package is installed
3. Ensure `package.json` has the correct homepage URL
4. Try clearing npm cache: `npm cache clean --force`

### If site shows 404:
1. Wait 10 minutes after first deployment
2. Check GitHub Pages settings (should be set to gh-pages branch)
3. Verify the repository name matches the homepage in package.json

### If assets don't load:
1. Check that `vite.config.js` has `base: './'`
2. Ensure all asset paths use relative URLs
3. Clear browser cache

## 📝 Quick Commands Reference

```bash
# Local development
npm run dev

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy

# Check deployment status
git branch -a  # Should show origin/gh-pages
```

## 🎉 Success Indicators

You'll know deployment is successful when:
1. Terminal shows "Published" message
2. A `gh-pages` branch appears in your GitHub repository
3. GitHub Pages shows "Your site is published" in settings
4. Your site is accessible at the GitHub Pages URL

---

Last updated: January 2025
