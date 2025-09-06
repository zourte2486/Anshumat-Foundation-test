@echo off
echo ========================================
echo    Salaryfy.io GitHub Setup Helper
echo ========================================
echo.

echo Current Git Status:
git status --short
echo.

echo Current Git Log:
git log --oneline -3
echo.

echo ========================================
echo    GitHub Repository Setup
echo ========================================
echo.

echo 1. Go to https://github.com/new
echo 2. Repository name: salaryfy-io
echo 3. Description: Financial awareness and empowerment platform
echo 4. Make it Public
echo 5. DON'T initialize with README
echo 6. Click "Create repository"
echo.

set /p github_username="Enter your GitHub username: "
set /p repo_name="Enter repository name (default: salaryfy-io): "

if "%repo_name%"=="" set repo_name=salaryfy-io

echo.
echo Setting up remote repository...
git remote add origin https://github.com/%github_username%/%repo_name%.git

echo.
echo Renaming branch to main...
git branch -M main

echo.
echo Pushing to GitHub...
git push -u origin main

echo.
echo ========================================
echo    Setup Complete!
echo ========================================
echo.
echo Your repository is now available at:
echo https://github.com/%github_username%/%repo_name%
echo.
echo You can now:
echo 1. Share the repository link
echo 2. Deploy to Vercel
echo 3. Continue development
echo.
pause

