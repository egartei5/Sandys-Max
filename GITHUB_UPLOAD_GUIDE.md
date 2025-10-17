# How to Upload Sandy's Max to GitHub

## Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and log in
2. Click the **+** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `sandys-max-website` (or your preferred name)
   - **Description**: "Modern e-commerce website for Sandy's Max handbags"
   - **Privacy**: Choose Public or Private
   - **DO NOT** check "Initialize with README" (we already have one)
   - **DO NOT** add .gitignore (we already have one)
5. Click **"Create repository"**

## Step 2: Copy Your Repository URL

After creating the repository, you'll see a page with setup instructions. Copy the repository URL, which looks like:
```
https://github.com/YOUR-USERNAME/sandys-max-website.git
```

## Step 3: Initialize Git in Your Project

Open your terminal and run these commands one by one:

```bash
cd sandys-max-improved
git init
```

## Step 4: Configure Git (First Time Only)

If you haven't set up Git before, configure your name and email:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 5: Add All Files

```bash
git add .
```

This adds all files except those listed in `.gitignore` (like node_modules).

## Step 6: Create Your First Commit

```bash
git commit -m "Initial commit: Sandy's Max e-commerce website"
```

## Step 7: Connect to GitHub

Replace `YOUR-USERNAME` and `REPO-NAME` with your actual GitHub username and repository name:

```bash
git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git
```

## Step 8: Push to GitHub

```bash
git branch -M main
git push -u origin main
```

## Step 9: Verify Upload

1. Go to your GitHub repository page
2. Refresh the page
3. You should see all your files uploaded!

---

## Future Updates

When you make changes to your website later, use these commands:

```bash
# Check what files changed
git status

# Add changed files
git add .

# Commit with a message describing the changes
git commit -m "Description of what you changed"

# Push to GitHub
git push
```

---

## Common Issues & Solutions

### Issue 1: "Permission denied"
- Make sure you're logged into GitHub
- You may need to set up SSH keys or use a Personal Access Token

### Issue 2: "Repository already exists"
- If you get this error, skip Step 7 and go directly to Step 8

### Issue 3: "Nothing to commit"
- This means all your files are already committed
- Just use `git push` to upload

---

## What Gets Uploaded

✅ **Included:**
- All source code (src/)
- Configuration files
- README.md
- Package files (package.json, etc.)

❌ **Excluded (via .gitignore):**
- node_modules/ (too large, can be reinstalled)
- .next/ (build files, regenerated)
- .env files (sensitive data)
- Build artifacts

---

## Need Help?

If you encounter any issues:
1. Read the error message carefully
2. Copy the error and search on Google
3. Contact GitHub support or ask on Stack Overflow
