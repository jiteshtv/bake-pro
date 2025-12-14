@echo off
echo ========================================
echo   BakePro Prerequisites Test
echo ========================================
echo.

echo [1] Testing Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo    ❌ Node.js is NOT installed
    echo    📥 Download from: https://nodejs.org
) else (
    for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
    echo    ✅ Node.js is installed: %NODE_VERSION%
)
echo.

echo [2] Testing npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo    ❌ npm is NOT installed
    echo    💡 npm comes with Node.js, try reinstalling Node.js
) else (
    for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
    echo    ✅ npm is installed: %NPM_VERSION%
)
echo.

echo [3] Testing Git (optional)...
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo    ⚠️  Git is NOT installed (optional but recommended)
    echo    📥 Download from: https://git-scm.com
) else (
    for /f "tokens=*" %%i in ('git --version') do set GIT_VERSION=%%i
    echo    ✅ Git is installed: %GIT_VERSION%
)
echo.

echo [4] Testing VS Code (optional)...
code --version >nul 2>&1
if %errorlevel% neq 0 (
    echo    ⚠️  VS Code is NOT installed (optional but recommended)
    echo    📥 Download from: https://code.visualstudio.com
) else (
    for /f "tokens=1" %%i in ('code --version') do set VSCODE_VERSION=%%i
    echo    ✅ VS Code is installed: v%VSCODE_VERSION%
)
echo.

echo ========================================
echo   Test Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Install any missing prerequisites
echo 2. Run this test again to verify
echo 3. Proceed with: npm run install-all
echo.
pause


