# 🚀 Quick Start: Upload to GitHub

You have **2 options** to upload your website to GitHub:

---

## ⚡ OPTION 1: Automated Script (Recommended - Easiest!)

### Step-by-Step:

**1. Create a GitHub Repository First:**
   - Go to https://github.com
   - Click the "+" icon → "New repository"
   - Name it: `sandys-max-website`
   - Choose Public or Private
   - **DON'T** check any boxes (no README, no .gitignore)
   - Click "Create repository"
   - **Copy the repository URL** (looks like: `https://github.com/username/sandys-max-website.git`)

**2. Run the Automated Script:**
   ```bash
   cd sandys-max-improved
   ./upload-to-github.sh
   ```

**3. Follow the prompts:**
   - Paste your repository URL when asked
   - Enter your name and email (first time only)
   - The script will do everything else automatically!

**4. Done!**
   Your website is now on GitHub! Visit your repository to see it.

---

## 🛠️ OPTION 2: Manual Commands

If you prefer to do it manually or the script doesn't work:

### Step-by-Step:

**1. Create GitHub Repository** (same as above)

**2. Open Terminal and Run These Commands:**

```bash
# Navigate to your project
cd sandys-max-improved

# Initialize Git
git init

# Configure Git (first time only)
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Sandy's Max website"

# Connect to GitHub (replace with YOUR repository URL)
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# Upload to GitHub
git branch -M main
git push -u origin main
```

**3. Done!**

---

## ✅ Verify Upload

1. Go to your GitHub repository page
2. Refresh the browser
3. You should see all your files!

---

## 🔄 Update Website Later

When you make changes to your website:

```bash
git add .
git commit -m "Describe what you changed"
git push
```

---

## ❓ Troubleshooting

### "Permission denied" or Authentication Error
- **Solution**: You need to authenticate with GitHub
- For HTTPS: GitHub will ask for username and password
- Use a Personal Access Token instead of password (GitHub doesn't accept passwords anymore)
- **How to create a token**:
  1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
  2. Generate new token → Select "repo" scope → Generate
  3. Copy the token and use it as your password

### "Remote already exists"
```bash
git remote remove origin
git remote add origin YOUR-REPOSITORY-URL
git push -u origin main
```

### "Nothing to commit"
- This means everything is already committed
- Just run: `git push`

### Script won't run
```bash
chmod +x upload-to-github.sh
./upload-to-github.sh
```

---

## 📊 What Gets Uploaded?

✅ **Uploaded:**
- Source code (src/ folder)
- Configuration files
- README.md
- This guide

❌ **NOT Uploaded (automatically ignored):**
- node_modules/ (too big, can be reinstalled)
- .next/ (build files)
- .env files (sensitive data)

---

## 🎯 Next Steps After Upload

1. **Add a description** to your GitHub repository
2. **Star your own repo** ⭐
3. **Share the link** with others
4. Consider setting up **GitHub Pages** or **Netlify** for live hosting

---

## 💡 Tips

- Commit often with clear messages
- Use branches for major changes
- Keep your repository updated regularly
- Add a LICENSE file if making it public

---

## 🆘 Need More Help?

- Read full guide: `GITHUB_UPLOAD_GUIDE.md`
- GitHub Docs: https://docs.github.com
- Git Tutorial: https://git-scm.com/docs/gittutorial

---

**Good luck! 🚀**
