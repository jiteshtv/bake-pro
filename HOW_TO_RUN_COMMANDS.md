# 📝 How to Run Commands in Command Prompt

This guide shows you how to navigate to your project and run commands in Windows Command Prompt.

## Step 1: Open Command Prompt

### Method 1: Using Run Dialog
1. Press `Windows Key + R`
2. Type `cmd` and press `Enter`
3. Command Prompt will open

### Method 2: Using Start Menu
1. Click the **Start** button
2. Type `cmd` or `Command Prompt`
3. Click on **Command Prompt**

### Method 3: From File Explorer
1. Open **File Explorer**
2. Navigate to your project folder: `C:\Jitesh\CursorAI\BakeProj`
3. Click in the address bar
4. Type `cmd` and press `Enter`
5. Command Prompt will open in that directory

## Step 2: Navigate to Your Project Directory

### Check Current Directory
```bash
cd
```
This shows your current directory.

### Navigate to Your Project

Your project is located at: `C:\Jitesh\CursorAI\BakeProj`

**Option 1: Change directory step by step**
```bash
C:
cd Jitesh
cd CursorAI
cd BakeProj
```

**Option 2: Change directory in one command**
```bash
cd C:\Jitesh\CursorAI\BakeProj
```

**Option 3: If you're already in C: drive**
```bash
cd \Jitesh\CursorAI\BakeProj
```

### Verify You're in the Right Directory
```bash
cd
```
Should show: `C:\Jitesh\CursorAI\BakeProj`

Or check the files:
```bash
dir
```
You should see folders like `client`, `server`, and files like `package.json`, `README.md`

## Step 3: Run the Installation Command

Once you're in the project directory (`C:\Jitesh\CursorAI\BakeProj`), run:

```bash
npm run install-all
```

This will:
1. Install root dependencies
2. Install server dependencies
3. Install client dependencies

**Expected output:**
```
> bake-pro-system@1.0.0 install-all
> npm install && cd server && npm install && cd ../client && npm install

added 50 packages in 2s
...
```

## Complete Example

Here's a complete example from opening Command Prompt to running the command:

```bash
# 1. Open Command Prompt (Windows Key + R, type cmd, Enter)

# 2. Navigate to project (if not already there)
C:
cd \Jitesh\CursorAI\BakeProj

# 3. Verify you're in the right place
cd
# Should show: C:\Jitesh\CursorAI\BakeProj

# 4. Check files are there
dir
# Should show: package.json, client, server, etc.

# 5. Run installation
npm run install-all

# 6. Wait for installation to complete (may take a few minutes)
```

## Common Issues and Solutions

### Issue 1: "The system cannot find the path specified"

**Problem:** The directory doesn't exist or path is wrong.

**Solution:**
1. Check if the folder exists in File Explorer
2. Verify the path: `C:\Jitesh\CursorAI\BakeProj`
3. Copy the path from File Explorer address bar
4. Use that exact path in Command Prompt

### Issue 2: "npm is not recognized"

**Problem:** Node.js/npm is not installed or not in PATH.

**Solution:**
1. Test if npm is installed: `npm --version`
2. If error, install Node.js from https://nodejs.org
3. Restart Command Prompt after installation
4. Test again: `npm --version`

### Issue 3: Wrong Directory

**Problem:** You're not in the project root directory.

**Solution:**
1. Check current directory: `cd`
2. If wrong, navigate to project: `cd C:\Jitesh\CursorAI\BakeProj`
3. Verify with: `dir` (should see `package.json`)

### Issue 4: "Cannot find package.json"

**Problem:** You're not in the root directory of the project.

**Solution:**
1. Make sure you're in `C:\Jitesh\CursorAI\BakeProj` (not in `client` or `server` folder)
2. Check for `package.json` file: `dir package.json`
3. If not found, navigate to parent directory and try again

## Quick Reference: Navigation Commands

| Command | Description |
|---------|-------------|
| `cd` | Show current directory |
| `cd ..` | Go to parent directory |
| `cd folderName` | Go into a folder |
| `cd C:\path\to\folder` | Go to specific folder |
| `dir` | List files and folders |
| `cls` | Clear screen |

## Quick Reference: Project Commands

Once you're in the project directory (`C:\Jitesh\CursorAI\BakeProj`):

| Command | Description |
|---------|-------------|
| `npm run install-all` | Install all dependencies |
| `npm run dev` | Start development server |
| `npm run server` | Start backend server only |
| `npm run client` | Start frontend only |
| `npm run init-db` | Initialize database |

## Alternative: Using PowerShell

PowerShell works the same way:

1. Open PowerShell (Windows Key + X, then click "Windows PowerShell")
2. Navigate to project:
   ```powershell
   cd C:\Jitesh\CursorAI\BakeProj
   ```
3. Run commands:
   ```powershell
   npm run install-all
   ```

## Alternative: Using VS Code Terminal

If you're using VS Code:

1. Open VS Code in your project folder
2. Press `` Ctrl + ` `` (backtick) to open terminal
3. Terminal will automatically be in the project directory
4. Run commands directly:
   ```bash
   npm run install-all
   ```

## Step-by-Step Visual Guide

```
1. Open Command Prompt
   └─ Windows Key + R → type "cmd" → Enter

2. Navigate to Project
   └─ Type: cd C:\Jitesh\CursorAI\BakeProj
   └─ Press: Enter

3. Verify Location
   └─ Type: cd
   └─ Should show: C:\Jitesh\CursorAI\BakeProj

4. Run Installation
   └─ Type: npm run install-all
   └─ Press: Enter

5. Wait for Completion
   └─ Installation may take 2-5 minutes
   └─ You'll see lots of output

6. Verify Installation
   └─ Check for "added X packages" messages
   └─ No error messages
```

## Tips

1. **Use Tab Completion:** Type `cd C:\Jit` and press `Tab` to auto-complete
2. **Copy Path from Explorer:** Right-click folder → "Copy as path" → Paste in Command Prompt
3. **Stay in Project Root:** Always run `npm` commands from `C:\Jitesh\CursorAI\BakeProj`
4. **Check Directory First:** Use `cd` to verify you're in the right place
5. **Use VS Code Terminal:** Easier if you're using VS Code

## Next Steps

After running `npm run install-all`:

1. ✅ Wait for installation to complete
2. ✅ Set up database (see QUICK_START.md)
3. ✅ Configure environment variables
4. ✅ Run `npm run dev` to start the application

---

**Need Help?** If you encounter any issues, check the error message and refer to the "Common Issues" section above.


