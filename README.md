# Headliner Diner Website

Festival catering & classic eats. Minimal black & white portfolio and booking page.

## Setup Instructions for GitHub

### Step 1: Install Git

If you don't have Git installed, download and install it:
- Windows: Download from [https://git-scm.com/download/win](https://git-scm.com/download/win)
- After installation, restart your terminal/command prompt

### Step 2: Initialize Git Repository

1. Open PowerShell or Command Prompt
2. Navigate to your project folder:
   ```powershell
   cd A:\headliner_site
   ```

3. Initialize Git:
   ```bash
   git init
   ```

4. Add all files:
   ```bash
   git add .
   ```

5. Create first commit:
   ```bash
   git commit -m "Initial commit: Headliner Diner website"
   ```

### Step 3: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in (or create an account)
2. Click the "+" icon in the top right, select "New repository"
3. Name it (e.g., "headliner-diner-website")
4. **Don't** initialize with README, .gitignore, or license (we already have files)
5. Click "Create repository"

### Step 4: Connect and Push to GitHub

After creating the repository, GitHub will show you commands. Run these:

1. Add remote repository (replace YOUR_USERNAME and REPO_NAME):
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
   ```

2. Rename main branch (if needed):
   ```bash
   git branch -M main
   ```

3. Push to GitHub:
   ```bash
   git push -u origin main
   ```

### Step 5: Enable GitHub Pages (Optional - to host the website)

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", select "main" branch
5. Click "Save"
6. Your site will be available at: `https://YOUR_USERNAME.github.io/REPO_NAME`

## Files Structure

- `index.html` - Main HTML file
- `styles.css` - CSS styles
- `script.js` - JavaScript functionality
- `logo.png` - Company logo
- `assets/` - Images and assets folder
- Various PNG files - Images for different sections

## Contact Information

- **Company:** Headliner Diner, LLC
- **Address:** 5140 Ford St, Galena, Ohio 43021
- **Phone:** +1 614-371-1411
- **Primary Contact:** Syd Shaffer
- **Email:** sydsheadlinerdiner@gmail.com
