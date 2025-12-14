# 🔍 Troubleshooting Registration Failures

This guide helps you diagnose and fix registration failures.

## Common Causes and Solutions

### 1. Backend Server Not Running

**Symptoms:**
- Error message: "Network Error" or "Failed to fetch"
- Browser console shows: "ERR_CONNECTION_REFUSED"
- Registration button shows loading but nothing happens

**Solution:**
1. Check if server is running:
   ```bash
   cd C:\Jitesh\CursorAI\BakeProj\server
   npm run dev
   ```

2. Verify server is running on port 3001:
   - Open browser: http://localhost:3001/api/health
   - Should see: `{"status":"ok","message":"BakePro API is running"}`

3. If server doesn't start, check for errors in the terminal

---

### 2. Database Connection Issues

**Symptoms:**
- Error message: "Server error during registration"
- Server console shows: "Connection error" or database-related errors
- Server starts but registration fails

**Solution:**

1. **Check Database Configuration:**
   - Verify `server/.env` file exists
   - Check database credentials are correct:
     ```env
     DB_HOST=your-host.supabase.co
     DB_PORT=5432
     DB_NAME=postgres
     DB_USER=postgres
     DB_PASSWORD=your-password
     DB_SSL=true
     ```

2. **Test Database Connection:**
   ```bash
   cd C:\Jitesh\CursorAI\BakeProj\server
   node -e "require('dotenv').config(); const pool = require('./config/database'); pool.query('SELECT NOW()').then(() => { console.log('✅ Database connected'); process.exit(0); }).catch(err => { console.error('❌ Database error:', err.message); process.exit(1); });"
   ```

3. **Common Database Issues:**
   - **Wrong credentials**: Double-check Supabase connection string
   - **SSL not enabled**: Set `DB_SSL=true` for Supabase
   - **Database not accessible**: Check Supabase project is running
   - **IP not whitelisted**: Supabase allows all by default, but check if restricted

---

### 3. Database Tables Not Created

**Symptoms:**
- Error message: "relation 'users' does not exist"
- Server console shows: "table does not exist"

**Solution:**

1. **Check if tables exist:**
   - Go to Supabase Dashboard → Table Editor
   - Should see: `users`, `ingredients`, `recipes`, `recipe_ingredients`

2. **Create tables if missing:**
   - Go to Supabase → SQL Editor
   - Copy contents of `server/database/schema.sql`
   - Paste and run in SQL Editor
   - Verify tables are created

3. **Or run initialization script:**
   ```bash
   cd C:\Jitesh\CursorAI\BakeProj
   npm run init-db
   ```

---

### 4. Missing Environment Variables

**Symptoms:**
- Error message: "JWT_SECRET is not defined"
- Server console shows: "Environment variable not set"

**Solution:**

1. **Check `server/.env` file exists:**
   ```bash
   cd C:\Jitesh\CursorAI\BakeProj\server
   dir .env
   ```

2. **Verify required variables:**
   ```env
   DB_HOST=your-host.supabase.co
   DB_PORT=5432
   DB_NAME=postgres
   DB_USER=postgres
   DB_PASSWORD=your-password
   DB_SSL=true
   JWT_SECRET=your-random-secret-key-min-32-chars
   JWT_EXPIRES_IN=7d
   PORT=3001
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

3. **Generate JWT_SECRET:**
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
   Copy the output and paste in `.env` file

4. **Restart server** after changing `.env` file

---

### 5. CORS Issues

**Symptoms:**
- Error message: "CORS policy" or "Access-Control-Allow-Origin"
- Browser console shows CORS errors

**Solution:**

1. **Check `FRONTEND_URL` in `server/.env`:**
   ```env
   FRONTEND_URL=http://localhost:5173
   ```

2. **Verify frontend is running on correct port:**
   - Default: http://localhost:5173
   - If different, update `FRONTEND_URL`

3. **Restart server** after changing `.env`

---

### 6. User Already Exists

**Symptoms:**
- Error message: "User already exists"
- Registration fails but no server error

**Solution:**

1. **Try a different email/username:**
   - The email or username is already registered
   - Use a different email address
   - Use a different username

2. **Or delete existing user (if testing):**
   - Go to Supabase → Table Editor → users
   - Delete the existing user record
   - Try registering again

---

### 7. API URL Mismatch

**Symptoms:**
- Error message: "Failed to fetch" or "Network Error"
- Frontend can't reach backend

**Solution:**

1. **Check `client/.env` file:**
   ```env
   VITE_API_URL=http://localhost:3001/api
   ```

2. **Verify backend URL:**
   - Backend should be: http://localhost:3001
   - API endpoint: http://localhost:3001/api
   - Frontend should use: http://localhost:3001/api

3. **Restart frontend** after changing `.env`

---

### 8. Password Too Short

**Symptoms:**
- Frontend validation error
- "Password must be at least 6 characters"

**Solution:**
- Use a password with at least 6 characters
- Frontend has `minlength="6"` validation

---

## Step-by-Step Diagnosis

### Step 1: Check Server Status

1. **Open browser:** http://localhost:3001/api/health
2. **Expected:** `{"status":"ok","message":"BakePro API is running"}`
3. **If error:** Server is not running or not accessible

### Step 2: Check Server Console

1. **Look at server terminal/console**
2. **Check for errors:**
   - Database connection errors
   - Missing environment variables
   - Port already in use
   - Other error messages

### Step 3: Check Browser Console

1. **Open browser Developer Tools** (F12)
2. **Go to Console tab**
3. **Look for errors:**
   - Network errors
   - CORS errors
   - API errors
   - JavaScript errors

### Step 4: Check Network Tab

1. **Open browser Developer Tools** (F12)
2. **Go to Network tab**
3. **Try registering again**
4. **Look for the request to `/api/auth/register`:**
   - Status code (should be 201 for success, 400/500 for errors)
   - Response body (shows error message)
   - Request payload (shows what was sent)

### Step 5: Test Database Connection

```bash
cd C:\Jitesh\CursorAI\BakeProj\server
node scripts/test-db.js
```

Create `server/scripts/test-db.js`:
```javascript
require('dotenv').config();
const pool = require('../config/database');

async function testConnection() {
  try {
    const result = await pool.query('SELECT NOW()');
    console.log('✅ Database connected successfully');
    console.log('Current time:', result.rows[0].now);
    
    // Test users table
    const tableCheck = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'users'
      );
    `);
    
    if (tableCheck.rows[0].exists) {
      console.log('✅ Users table exists');
    } else {
      console.log('❌ Users table does NOT exist');
      console.log('Run: npm run init-db');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Database connection failed:');
    console.error(error.message);
    process.exit(1);
  }
}

testConnection();
```

---

## Quick Fix Checklist

- [ ] Server is running (`npm run dev` in server directory)
- [ ] Server responds to http://localhost:3001/api/health
- [ ] Database connection is working
- [ ] Database tables are created (users, ingredients, recipes, recipe_ingredients)
- [ ] `server/.env` file exists with correct credentials
- [ ] `JWT_SECRET` is set in `server/.env`
- [ ] `client/.env` file exists with `VITE_API_URL=http://localhost:3001/api`
- [ ] Frontend is running on http://localhost:5173
- [ ] No CORS errors in browser console
- [ ] No database errors in server console
- [ ] Email/username is not already registered

---

## Test Registration Manually

### Using curl (Command Prompt):

```bash
curl -X POST http://localhost:3001/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"testuser\",\"email\":\"test@example.com\",\"password\":\"test123\"}"
```

### Using PowerShell:

```powershell
Invoke-RestMethod -Uri "http://localhost:3001/api/auth/register" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"username":"testuser","email":"test@example.com","password":"test123"}'
```

### Expected Response (Success):
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com"
  }
}
```

### Expected Response (Error):
```json
{
  "message": "User already exists"
}
```
or
```json
{
  "message": "Server error during registration"
}
```

---

## Getting More Detailed Error Information

### Update Error Handling

The server logs errors to console. Check the server terminal for detailed error messages.

### Enable Detailed Errors in Frontend

Update `client/src/views/Register.vue` to show more error details:

```javascript
catch (err) {
  console.error('Registration error:', err);
  console.error('Error response:', err.response);
  error.value = err.response?.data?.message || err.message || 'Registration failed. Please try again.';
}
```

---

## Still Having Issues?

1. **Check server logs** for detailed error messages
2. **Check browser console** for frontend errors
3. **Check browser Network tab** for API response
4. **Verify all environment variables** are set correctly
5. **Test database connection** separately
6. **Verify database tables** exist
7. **Try manual registration** using curl/PowerShell

---

## Common Error Messages

| Error Message | Cause | Solution |
|--------------|-------|----------|
| "Network Error" | Server not running | Start server with `npm run dev` |
| "Server error during registration" | Database issue | Check database connection |
| "User already exists" | Email/username taken | Use different email/username |
| "All fields are required" | Missing fields | Fill all form fields |
| "CORS policy" | CORS misconfiguration | Check FRONTEND_URL in server/.env |
| "relation 'users' does not exist" | Tables not created | Run schema.sql in database |
| "JWT_SECRET is not defined" | Missing env variable | Set JWT_SECRET in server/.env |

---

**Need more help?** Check the server console and browser console for specific error messages.


