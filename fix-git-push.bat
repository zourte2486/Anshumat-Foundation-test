@echo off
echo ========================================
echo    Fix Git Push Error
echo ========================================
echo.

echo Current branch:
git branch
echo.

echo Current remote:
git remote -v
echo.

echo ========================================
echo    Fixing the issue...
echo ========================================
echo.

echo Step 1: Renaming branch from master to main...
git branch -M main

echo.
echo Step 2: Pushing to GitHub...
git push -u origin main

echo.
echo ========================================
echo    Done!
echo ========================================
echo.
echo Your code should now be on GitHub!
echo Check: https://github.com/zourte2486/Anshumat-Foundation-test
echo.
pause

