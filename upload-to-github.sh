#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}   Sandy's Max - GitHub Upload Script${NC}"
echo -e "${BLUE}========================================${NC}\n"

# Step 1: Check if Git is installed
if ! command -v git &> /dev/null; then
    echo -e "${RED}Error: Git is not installed!${NC}"
    echo "Please install Git first: https://git-scm.com/downloads"
    exit 1
fi

echo -e "${GREEN}✓ Git is installed${NC}\n"

# Step 2: Get GitHub repository URL
echo -e "${YELLOW}Step 1: Enter your GitHub repository URL${NC}"
echo "Example: https://github.com/YOUR-USERNAME/sandys-max-website.git"
read -p "Repository URL: " REPO_URL

if [ -z "$REPO_URL" ]; then
    echo -e "${RED}Error: Repository URL cannot be empty!${NC}"
    exit 1
fi

echo ""

# Step 3: Initialize Git (if not already initialized)
if [ ! -d .git ]; then
    echo -e "${YELLOW}Step 2: Initializing Git repository...${NC}"
    git init
    echo -e "${GREEN}✓ Git initialized${NC}\n"
else
    echo -e "${GREEN}✓ Git already initialized${NC}\n"
fi

# Step 4: Check Git config
echo -e "${YELLOW}Step 3: Checking Git configuration...${NC}"
GIT_NAME=$(git config user.name 2>/dev/null)
GIT_EMAIL=$(git config user.email 2>/dev/null)

if [ -z "$GIT_NAME" ] || [ -z "$GIT_EMAIL" ]; then
    echo -e "${YELLOW}Git user not configured. Let's set it up:${NC}"
    read -p "Your name: " USER_NAME
    read -p "Your email: " USER_EMAIL

    git config --global user.name "$USER_NAME"
    git config --global user.email "$USER_EMAIL"
    echo -e "${GREEN}✓ Git configured${NC}\n"
else
    echo -e "${GREEN}✓ Git already configured${NC}"
    echo "  Name: $GIT_NAME"
    echo "  Email: $GIT_EMAIL"
    echo ""
fi

# Step 5: Add all files
echo -e "${YELLOW}Step 4: Adding files to Git...${NC}"
git add .
echo -e "${GREEN}✓ Files added${NC}\n"

# Step 6: Create commit
echo -e "${YELLOW}Step 5: Creating initial commit...${NC}"
git commit -m "Initial commit: Sandy's Max e-commerce website with shopping cart and product catalog"
echo -e "${GREEN}✓ Commit created${NC}\n"

# Step 7: Add remote
echo -e "${YELLOW}Step 6: Connecting to GitHub...${NC}"
if git remote get-url origin &> /dev/null; then
    echo -e "${YELLOW}Remote 'origin' already exists. Updating...${NC}"
    git remote set-url origin "$REPO_URL"
else
    git remote add origin "$REPO_URL"
fi
echo -e "${GREEN}✓ Connected to GitHub${NC}\n"

# Step 8: Push to GitHub
echo -e "${YELLOW}Step 7: Uploading to GitHub...${NC}"
git branch -M main
git push -u origin main

if [ $? -eq 0 ]; then
    echo -e "\n${GREEN}========================================${NC}"
    echo -e "${GREEN}   SUCCESS! 🎉${NC}"
    echo -e "${GREEN}========================================${NC}"
    echo -e "${GREEN}Your website is now on GitHub!${NC}"
    echo -e "Visit: ${BLUE}${REPO_URL%.git}${NC}\n"
else
    echo -e "\n${RED}========================================${NC}"
    echo -e "${RED}   Upload Failed${NC}"
    echo -e "${RED}========================================${NC}"
    echo -e "${YELLOW}Common solutions:${NC}"
    echo "1. Make sure the repository exists on GitHub"
    echo "2. Check your internet connection"
    echo "3. Verify you have permission to push to this repository"
    echo "4. You may need to authenticate with GitHub"
    echo ""
fi
