# Cloudflare Pages Deployment Guide

## Important: Read This First

If you're seeing a "This page could not be found" error, follow these exact steps:

## Step 1: Prepare Your Files

1. Make sure you have a single `index.html` file (the one provided)
2. The file should be at the root level, not in any subdirectory

## Step 2: Deploy to Cloudflare Pages

### Option 1: Direct Upload (Recommended)

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Click on "Pages" in the left sidebar
3. Click "Create a project"
4. Select "Direct Upload"
5. Name your project (e.g., "quizerworld")
6. **IMPORTANT**: Upload ONLY the `index.html` file
7. Click "Deploy site"

### Option 2: Connect to Git Repository

If you're using a Git repository:

1. Make sure the `index.html` file is at the root of your repository
2. Connect your repository to Cloudflare Pages
3. Set the build command to: (leave empty)
4. Set the build output directory to: `.` (just a dot)
5. Click "Save and Deploy"

## Step 3: Verify Deployment

1. After deployment, Cloudflare will provide a URL (e.g., https://quizerworld.pages.dev)
2. Visit this URL to verify your site is working
3. If you still see "This page could not be found", try:
   - Clearing your browser cache
   - Using a private/incognito window
   - Checking the deployment logs in Cloudflare Dashboard

## Common Issues and Solutions

### Issue: "This page could not be found" error

Solution:
- Make sure index.html is at the root level
- Make sure the build output directory is set to `.` (just a dot)
- Try deploying with just the index.html file and nothing else

### Issue: Blank page or other errors

Solution:
- Check the browser console for errors
- Make sure the HTML file is valid
- Try a simpler HTML file with minimal content

## Contact Support

If you're still having issues, contact Cloudflare support with:
- Your project name
- The URL where you're seeing the error
- Screenshots of your deployment settings
