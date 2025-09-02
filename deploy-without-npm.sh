#!/bin/bash

# GitHub Pages Deployment Script (No npm required)
# This script deploys pre-built files to GitHub Pages

echo "🚀 GitHub Pages Deployment (No npm required)"
echo "============================================"

# Check if we're in the right directory
if [ ! -d "react-portfolio/dist" ]; then
    echo "❌ Error: dist folder not found!"
    echo "Make sure you ran 'npm run build' before zipping the folder."
    exit 1
fi

# Initialize git if needed
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
fi

# Configure git user (update these with your details)
echo "👤 Configuring git user..."
git config user.name "Khushbu Singh"
git config user.email "khushboo99992@gmail.com"

# Add all files
echo "📝 Adding files to git..."
git add .

# Commit
echo "💾 Creating commit..."
git commit -m "Deploy portfolio to GitHub Pages"

# Add remote if not exists
if ! git remote | grep -q "origin"; then
    echo "🔗 Adding GitHub remote..."
    git remote add origin https://github.com/khushbusingh1/khushbu-portfolio.git
fi

# Push to main branch
echo "⬆️ Pushing to main branch..."
git branch -M main
git push -u origin main --force

# Deploy dist folder to gh-pages
echo "🌐 Deploying to GitHub Pages..."
git subtree push --prefix react-portfolio/dist origin gh-pages

echo ""
echo "✅ Deployment complete!"
echo "🌍 Your site will be live at: https://khushbusingh1.github.io/khushbu-portfolio"
echo "⏰ Note: It may take 5-10 minutes for changes to appear."
