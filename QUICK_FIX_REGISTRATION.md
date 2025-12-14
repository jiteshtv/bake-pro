# ⚡ Quick Fix for Registration Failure

## Most Common Issues (Quick Fixes)

### 1. Server Not Running
```bash
# Terminal 1: Start server
cd C:\Jitesh\CursorAI\BakeProj\server
npm run dev

# Should see: "Server is running on port 3001"
# Test: Open http://localhost:3001/api/health in browser
```

### 2. Database Not Connected
```bash
# Test database connection
cd C:\Jitesh\CursorAI\BakeProj
npm run test-db

# If fails, check server/.env file has correct database credentials
```

### 3. Tables Not Created
```bash
# Create database tables
cd C:\Jitesh\CursorAI\BakeProj
npm run init-db

# Or manually run schema.sql in Supabase SQL Editor
```

### 4. Missing Environment Variables
```bash
# Check server/.env exists
cd C:\Jitesh\CursorAI\BakeProj\server
dir .env

# If missing, create it with:
# DB_HOST=your-host.supabase.co
# DB_PORT=5432
# DB_NAME=postgres
# DB_USER=postgres
# DB_PASSWORD=your-password
# DB_SSL=true
# JWT_SECRET=generate-with-node-command-below
# JWT_EXPIRES_IN=7d
# PORT=3001
# FRONTEND_URL=http://localhost:5173

# Generate JWT_SECRET:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Quick Diagnostic Steps

### Step 1: Check Server
```bash
# Open in browser
http://localhost:3001/api/health

# Should see: {"status":"ok","message":"BakePro API is running"}
```

### Step 2: Check Database
```bash
cd C:\Jitesh\CursorAI\BakeProj
npm run test-db
```

### Step 3: Check Browser Console
1. Open browser Developer Tools (F12)
2. Go to Console tab
3. Look for errors when registering
4. Go to Network tab
5. Try registering again
6. Check the `/api/auth/register` request
7. Look at Response tab for error message

## Common Error Messages

| Error | Quick Fix |
|-------|-----------|
| "Network Error" | Start server: `cd server && npm run dev` |
| "Server error during registration" | Run: `npm run test-db` to check database |
| "User already exists" | Use different email/username |
| "Cannot connect to database" | Check `server/.env` file |
| "Database tables not created" | Run: `npm run init-db` |

## Still Not Working?

1. **Check server console** for error messages
2. **Check browser console** (F12) for errors
3. **Check browser Network tab** for API response
4. **Run database test**: `npm run test-db`
5. **See detailed guide**: TROUBLESHOOTING_REGISTRATION.md


