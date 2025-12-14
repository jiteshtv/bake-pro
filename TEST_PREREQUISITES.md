# 🧪 Testing Prerequisites

This guide shows you how to verify that all prerequisites are installed correctly.

## 1. Node.js v16+ Installation Test

### Windows (PowerShell/Command Prompt)
```bash
node --version
```

### Expected Output
```
v18.17.0
```
(or any version v16.0.0 or higher)

### If Not Installed
- Download from: https://nodejs.org
- Install the LTS (Long Term Support) version
- Restart your terminal after installation
- Run `node --version` again to verify

### Verify Version is v16+
The version number should start with 16, 17, 18, 19, 20, or higher.
- ✅ `v16.0.0` or higher = Good
- ❌ `v15.9.0` or lower = Need to upgrade

---

## 2. npm Installation Test

### Windows (PowerShell/Command Prompt)
```bash
npm --version
```

### Expected Output
```
9.6.7
```
(or any version number)

### If Not Installed
- npm comes with Node.js, so if Node.js is installed, npm should be too
- If you get an error, try reinstalling Node.js
- Restart your terminal after installation

### Alternative: yarn (if you prefer)
```bash
yarn --version
```

---

## 3. Code Editor Test

### VS Code (Recommended)

#### Check if VS Code is Installed
```bash
code --version
```

#### Expected Output
```
1.82.0
```
(or any version number)

#### If Not Installed
- Download from: https://code.visualstudio.com
- Install VS Code
- Optionally install extensions:
  - Vue Language Features (Volar)
  - ESLint
  - Prettier

### Alternative Editors
- **WebStorm** - JetBrains IDE
- **Sublime Text** - Lightweight editor
- **Atom** - GitHub's editor
- **Notepad++** - Simple editor (Windows)

**Note:** Any text editor will work, but VS Code is recommended for best experience.

---

## 4. Git Installation Test (Optional)

### Windows (PowerShell/Command Prompt)
```bash
git --version
```

### Expected Output
```
git version 2.41.0.windows.1
```
(or any version number)

### If Not Installed
- Download from: https://git-scm.com
- Install Git for Windows
- Restart your terminal after installation
- Optional: Configure Git:
  ```bash
  git config --global user.name "Your Name"
  git config --global user.email "your.email@example.com"
  ```

**Note:** Git is optional but recommended for version control.

---

## 5. Quick Test Script

Create a file called `test-prerequisites.bat` (Windows) or `test-prerequisites.sh` (Mac/Linux) to test all at once:

### Windows (test-prerequisites.bat)
```batch
@echo off
echo Testing Prerequisites...
echo.

echo [1] Testing Node.js...
node --version
if %errorlevel% neq 0 (
    echo ❌ Node.js is NOT installed
) else (
    echo ✅ Node.js is installed
)
echo.

echo [2] Testing npm...
npm --version
if %errorlevel% neq 0 (
    echo ❌ npm is NOT installed
) else (
    echo ✅ npm is installed
)
echo.

echo [3] Testing Git (optional)...
git --version
if %errorlevel% neq 0 (
    echo ⚠️  Git is NOT installed (optional)
) else (
    echo ✅ Git is installed
)
echo.

echo [4] Testing VS Code (optional)...
code --version
if %errorlevel% neq 0 (
    echo ⚠️  VS Code is NOT installed (optional)
) else (
    echo ✅ VS Code is installed
)
echo.

echo Prerequisites test complete!
pause
```

### Mac/Linux (test-prerequisites.sh)
```bash
#!/bin/bash

echo "Testing Prerequisites..."
echo ""

echo "[1] Testing Node.js..."
if command -v node &> /dev/null; then
    echo "✅ Node.js is installed: $(node --version)"
else
    echo "❌ Node.js is NOT installed"
fi
echo ""

echo "[2] Testing npm..."
if command -v npm &> /dev/null; then
    echo "✅ npm is installed: $(npm --version)"
else
    echo "❌ npm is NOT installed"
fi
echo ""

echo "[3] Testing Git (optional)..."
if command -v git &> /dev/null; then
    echo "✅ Git is installed: $(git --version)"
else
    echo "⚠️  Git is NOT installed (optional)"
fi
echo ""

echo "[4] Testing VS Code (optional)..."
if command -v code &> /dev/null; then
    echo "✅ VS Code is installed: $(code --version)"
else
    echo "⚠️  Git is NOT installed (optional)"
fi
echo ""

echo "Prerequisites test complete!"
```

---

## 6. Manual Testing Steps

### Step 1: Open Terminal/Command Prompt
- **Windows**: Press `Win + R`, type `cmd` or `powershell`, press Enter
- **Mac**: Press `Cmd + Space`, type `Terminal`, press Enter
- **Linux**: Press `Ctrl + Alt + T`

### Step 2: Test Node.js
```bash
node --version
```
- If you see a version number → ✅ Node.js is installed
- If you see "command not found" → ❌ Install Node.js

### Step 3: Test npm
```bash
npm --version
```
- If you see a version number → ✅ npm is installed
- If you see "command not found" → ❌ Install Node.js (npm comes with it)

### Step 4: Test Git (Optional)
```bash
git --version
```
- If you see a version number → ✅ Git is installed
- If you see "command not found" → ⚠️ Optional, but recommended

### Step 5: Test Code Editor
- Open your code editor (VS Code, etc.)
- If it opens → ✅ Editor is installed
- If not → Install VS Code or your preferred editor

---

## 7. Troubleshooting

### "Command not found" or "Not recognized"

**Windows:**
- Restart your terminal after installation
- Check if the program is in your PATH
- Try reinstalling the program
- Restart your computer

**Mac/Linux:**
- Check if the program is in your PATH: `echo $PATH`
- Try: `which node` or `which npm`
- Reinstall if needed
- Restart terminal

### Node.js Version Too Old

**Upgrade Node.js:**
1. Download latest LTS version from https://nodejs.org
2. Install it (will replace old version)
3. Restart terminal
4. Verify: `node --version`

### npm Not Working

**Reinstall npm:**
```bash
npm install -g npm@latest
```

**Or reinstall Node.js** (npm comes with Node.js)

### Git Not Working

**Windows:**
- Reinstall Git from https://git-scm.com
- Make sure "Add to PATH" is checked during installation
- Restart terminal

**Mac:**
```bash
# Install via Homebrew
brew install git
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt-get install git

# Fedora
sudo dnf install git
```

---

## 8. Verification Checklist

Before proceeding with setup, verify:

- [ ] Node.js v16+ is installed (`node --version` shows v16.0.0 or higher)
- [ ] npm is installed (`npm --version` shows a version number)
- [ ] Code editor is installed (VS Code or other)
- [ ] Git is installed (optional, but recommended)
- [ ] Terminal/Command Prompt is working
- [ ] All commands work without errors

---

## 9. Next Steps

Once all prerequisites are verified:

1. ✅ Proceed to installation: `npm run install-all`
2. ✅ Set up database (Supabase or local PostgreSQL)
3. ✅ Configure environment variables
4. ✅ Run the application: `npm run dev`

See **QUICK_START.md** for the next steps!

---

## Quick Reference

| Prerequisite | Test Command | Expected Result |
|-------------|--------------|----------------|
| Node.js | `node --version` | v16.0.0 or higher |
| npm | `npm --version` | Any version number |
| Git | `git --version` | Any version number |
| VS Code | `code --version` | Any version number |

---

**If all tests pass, you're ready to proceed with the setup! 🚀**


