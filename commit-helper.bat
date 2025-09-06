@echo off
echo ========================================
echo    Salaryfy.io Git Commit Helper
echo ========================================
echo.

echo Current Git Status:
git status --short
echo.

echo Available commit types:
echo 1. feat - New feature
echo 2. fix - Bug fix
echo 3. docs - Documentation
echo 4. style - Code formatting
echo 5. refactor - Code refactoring
echo 6. perf - Performance improvement
echo 7. test - Adding tests
echo 8. chore - Maintenance
echo.

set /p commit_type="Enter commit type (1-8): "

if "%commit_type%"=="1" set type=feat
if "%commit_type%"=="2" set type=fix
if "%commit_type%"=="3" set type=docs
if "%commit_type%"=="4" set type=style
if "%commit_type%"=="5" set type=refactor
if "%commit_type%"=="6" set type=perf
if "%commit_type%"=="7" set type=test
if "%commit_type%"=="8" set type=chore

set /p scope="Enter scope (e.g., calculator, ui, api): "
set /p description="Enter description: "
set /p body="Enter detailed description (optional): "

if "%body%"=="" (
    git commit -m "%type%(%scope%): %description%"
) else (
    git commit -m "%type%(%scope%): %description%

%body%"
)

echo.
echo Commit created successfully!
echo.
pause

