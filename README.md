# COMPLETE_SETUP_AND_DEPLOYMENT.md

# Task Manager - Complete Setup and Deployment Guide

**Created**: February 18, 2026
**Status**: Ready for Production
**Version**: 1.0.0

---

## Table of Contents

1. [Quick Start (5 minutes)](#quick-start)
2. [Full Local Setup](#full-local-setup)
3. [Deploy on Vercel](#deploy-on-vercel)
4. [Deploy on Netlify](#deploy-on-netlify)
5. [Verification Checklist](#verification-checklist)
6. [Troubleshooting](#troubleshooting)

---

## Quick Start

Get the app running locally in 5 minutes:

```bash
# 1. Navigate to project
cd task-manager

# 2. Install dependencies (first time only, ~1-2 min)
npm install

# 3. Start development server
npm run dev

# 4. Open browser
# Visit: http://localhost:3000

# 5. Test the app!
# Create a task, edit it, delete it, refresh page
# Data should persist!
```

**Done!** Your app is running locally.

---

## Full Local Setup

### Step 1: Install Prerequisites

**Windows/Mac/Linux:**

1. **Install Node.js 18.17+**
   - Download: https://nodejs.org
   - Choose LTS (Long Term Support)
   - Run installer with default options
   - Restart computer after installation

2. **Verify Installation**
   ```bash
   node --version
   # Should show: v18.17.0 or higher
   
   npm --version
   # Should show: 9.x or higher
   ```

3. **Install Git** (optional, for version control)
   - Download: https://git-scm.com
   - Run installer with default options

### Step 2: Get the Code

**Option A: Clone from GitHub** (if pushing to GitHub first)
```bash
git clone https://github.com/chanduking08/Task-Manager.git
cd task-manager
```

**Option B: Extract from ZIP**
```bash
# Extract task-manager.zip
# Open folder in terminal/command prompt
cd path/to/task-manager
```

### Step 3: Install Dependencies

```bash
npm install
```

This downloads packages to `node_modules/` folder (~400MB).

**Wait for completion** (2-5 minutes depending on internet)

### Step 4: Run Development Server

```bash
npm run dev
```

You'll see:
```
  ▲ Next.js 14.x.x
  - Local:        http://localhost:3000
  - Environments: .env.local
```

### Step 5: Open App

In browser, visit: **http://localhost:3000**

You should see:
- Task Manager heading
- Create Task form
- Empty task list
- Dashboard stats

**Your app is running!**

### Step 6: Test Features

**Create a Task:**
- Title: "Test Task"
- Description: "This is a test"
- Priority: High
- Click "Create Task"

**You should see:**
- Task appears in list
- Stats update (Total: 1)
- Status badge shows

**Edit Task:**
- Click "Edit" button
- Modify form fields
- Click "Update Task"

**Delete Task:**
- Click "Delete" button
- Confirm deletion
- Task disappears

**Refresh Page:**
- Press F5 or Cmd+R
- **Task should still be there!**
- This proves localStorage is working

### Step 7: Stop Development Server

To stop the app:
```bash
Ctrl + C  (Windows/Linux)
Cmd + C   (Mac)
```

---

## Deploy on Vercel (Recommended)

Vercel is made by Next.js creators and offers free tier with automatic deployments.

### Step 1: Create Vercel Account

1. Go to https://vercel.com
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Authorize Vercel to access GitHub
5. Complete account setup

### Step 2: Import Project

1. **Vercel Dashboard** → "Add New..." → "Project"
2. **Find your repository:**
   - Look for `task-manager` in the list
   - If not visible, click "Adjust GitHub App Permissions"
   - Select the `task-manager` repository
3. Click "Import"

### Step 3: Configure Project

Vercel auto-detects Next.js settings. You'll see:

```
Project Name: task-manager
Framework: Next.js
Root Directory: ./
Build Command: npm run build
Output Directory: .next
Install Command: npm install
```

**Leave everything as default** and click "Deploy"

### Step 4: Wait for Deployment

You'll see:
```
Building... (1-2 minutes)
Deployment Complete ✓
```

### Step 5: Get Your Live URL

Once deployed, you'll see:
```
Production: https://task-manager-xxx.vercel.app
```

**This is your live app!**

### Step 6: Verify Deployment

1. Click the Production URL
2. App should load (might take 10 seconds first time)
3. Test creating a task
4. Refresh page
5. Task should persist
6. Everything should work like local version

### Step 7: Automatic Deployments

From now on:
1. Make code changes locally
2. Test with `npm run dev`
3. Push to GitHub: `git push origin main`
4. Vercel automatically builds and deploys
5. Check Vercel Dashboard for deployment status

---

## Deploy on Netlify (Alternative)

If you prefer Netlify:

### Step 1: Build Locally

```bash
npm run build
```

This creates `.next` folder (optimized for production).

### Step 2: Create Netlify Account

1. Go to https://netlify.com
2. Click "Sign Up"
3. Choose "GitHub"
4. Authorize Netlify

### Step 3: Create New Site

**Option A: Connect GitHub (Recommended)**
1. Dashboard → "New site from Git"
2. Select GitHub
3. Choose `task-manager` repository
4. Configure build:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Click "Deploy site"

**Option B: Manual Upload**
1. Dashboard → "Drag to deploy"
2. Drag `.next` folder
3. Site instantly deployed

### Step 4: Get Live URL

Netlify generates:
```
https://task-manager-xxx.netlify.app
```

**App is live!**

---

## Verification Checklist

After deployment, verify everything works:

### Local Setup
- [ ] `npm install` completed
- [ ] `npm run dev` starts without errors
- [ ] App opens at http://localhost:3000
- [ ] Can create task
- [ ] Can edit task
- [ ] Can delete task
- [ ] Data persists after refresh
- [ ] Responsive on mobile view

### Vercel Deployment
- [ ] Vercel account created
- [ ] Project imported successfully
- [ ] Build completed successfully
- [ ] Production URL works
- [ ] App functionality works online
- [ ] Data persists on deployed version
- [ ] Responsive design works on mobile


### Ready for Submission
- [ ] GitHub URL ready: https://github.com/chanduking08/Task-Manager.git
- [ ] Vercel URL ready: https://task-manager-xxx.vercel.app
- [ ] Code is clean and well-organized
- [ ] All features working
- [ ] Documentation complete

---

## Troubleshooting

### Issue: "npm: command not found"

**Solution:** Node.js not installed
```bash
# Download and install from https://nodejs.org
node --version  # Should work after installation
```

### Issue: Port 3000 already in use

**Solution:** Use different port
```bash
npm run dev -- -p 3001
# App runs on http://localhost:3001
```

### Issue: Dependencies won't install

**Solution:** Clear cache and reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Tasks not persisting

**Solution:** Check localStorage
```bash
# Open browser DevTools (F12)
# Go to Application tab
# Check Local Storage
# You should see 'tasks' key with data
```

### Issue: Build fails on Vercel

**Solution:** Check locally first
```bash
npm run build
npm run type-check
# Fix any errors shown
git push origin main  # Vercel retries automatically
```

### Issue: "CORS error" or API errors

**Solution:** Next.js handles localhost automatically
- This usually means environment setup issue
- Try rebuilding: `npm run build`
- Check Node version: `node --version` (should be 18+)

### Issue: Can't push to GitHub

**Solution:** Check git configuration
```bash
# Verify git is installed
git --version

# Check remote
git remote -v

# Should show your repository URL

# Try push again
git push origin main
```

### Issue: App works locally but not on Vercel

**Common causes:**
1. Missing dependencies in package.json
2. TypeScript errors not caught locally
3. Environment variables missing
4. Build command incorrect

**Solution:**
```bash
# Test build locally
npm run build
npm start

# If works locally, push to GitHub
git push origin main

# Vercel rebuilds automatically
```