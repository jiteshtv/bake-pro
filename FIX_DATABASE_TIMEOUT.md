# 🔧 Fix Database Connection Timeout Error

## Error Message
```
Connection terminated due to connection timeout
Connection terminated unexpectedly
```

## Root Cause
The database connection timeout was set to only 2 seconds, which is too short for Supabase connections, especially with network latency.

## Solution Applied

### 1. Increased Connection Timeout
- Changed from `2000ms` (2 seconds) to `10000ms` (10 seconds)
- This gives enough time for Supabase connections

### 2. Improved SSL Configuration
- Better SSL handling for Supabase
- Added `require: true` for SSL when enabled

### 3. Added Connection String Support
- Now supports `DATABASE_URL` environment variable
- Useful for Supabase connection strings

## Quick Fix Steps

### Step 1: Verify Your .env File

Check `server/.env` file has these settings:

```env
# Option 1: Individual parameters (recommended for Supabase)
DB_HOST=db.xxxxxxxxxxxxx.supabase.co
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your-password-here
DB_SSL=true

# Option 2: Connection string (alternative)
# DATABASE_URL=postgresql://postgres:your-password@db.xxxxxxxxxxxxx.supabase.co:5432/postgres?sslmode=require
```

### Step 2: Verify Supabase Connection Details

1. **Go to Supabase Dashboard**
2. **Settings → Database**
3. **Copy connection details:**
   - Host: `db.xxxxxxxxxxxxx.supabase.co`
   - Port: `5432`
   - Database: `postgres`
   - User: `postgres`
   - Password: (the one you set when creating project)

4. **Make sure:**
   - ✅ `DB_SSL=true` (required for Supabase)
   - ✅ Host is correct (no typos)
   - ✅ Password is correct
   - ✅ Supabase project is active (not paused)

### Step 3: Restart Server

After updating `.env` file:

```bash
# Stop the server (Ctrl+C)
# Then restart:
cd C:\Jitesh\CursorAI\BakeProj\server
npm run dev
```

### Step 4: Test Connection

```bash
cd C:\Jitesh\CursorAI\BakeProj
npm run test-db
```

Should see:
```
✅ Connected to PostgreSQL database
✅ Users table exists
✅ All database tests passed!
```

## Common Issues and Fixes

### Issue 1: Still Getting Timeout

**Possible causes:**
- Wrong database host
- Supabase project is paused
- Network/firewall blocking connection
- Wrong port number

**Fix:**
1. Verify Supabase project is active (not paused)
2. Double-check host in `.env` file
3. Try using Supabase connection string instead
4. Check firewall/antivirus isn't blocking connection

### Issue 2: SSL Error

**Error:** `SSL connection required`

**Fix:**
```env
DB_SSL=true
```

Or in connection string:
```
?sslmode=require
```

### Issue 3: Wrong Credentials

**Error:** `password authentication failed`

**Fix:**
1. Reset password in Supabase
2. Update `.env` file with new password
3. Restart server

### Issue 4: Host Not Found

**Error:** `getaddrinfo ENOTFOUND`

**Fix:**
1. Check host name is correct (no typos)
2. Verify Supabase project is active
3. Try pinging the host (might not work, but worth trying)

## Using Supabase Connection String (Alternative)

Instead of individual parameters, you can use a connection string:

1. **Get connection string from Supabase:**
   - Go to Settings → Database
   - Under "Connection string", copy the URI
   - Format: `postgresql://postgres:[PASSWORD]@db.xxxxx.supabase.co:5432/postgres`

2. **Update `.env` file:**
   ```env
   DATABASE_URL=postgresql://postgres:your-password@db.xxxxxxxxxxxxx.supabase.co:5432/postgres?sslmode=require
   ```

3. **Remove individual DB parameters** (or comment them out):
   ```env
   # DB_HOST=db.xxxxxxxxxxxxx.supabase.co
   # DB_PORT=5432
   # DB_NAME=postgres
   # DB_USER=postgres
   # DB_PASSWORD=your-password
   # DB_SSL=true
   ```

4. **Restart server**

## Verification Steps

### 1. Check Server Starts Without Errors
```bash
cd C:\Jitesh\CursorAI\BakeProj\server
npm run dev
```

Should see:
```
✅ Connected to PostgreSQL database
   Host: db.xxxxxxxxxxxxx.supabase.co
   Database: postgres
Server is running on port 3001
```

### 2. Test Database Connection
```bash
cd C:\Jitesh\CursorAI\BakeProj
npm run test-db
```

### 3. Test Registration
1. Go to http://localhost:5173/register
2. Try registering a new user
3. Should work without timeout errors

## Supabase-Specific Tips

### 1. Check Project Status
- Make sure Supabase project is **active** (not paused)
- Free tier projects can be paused after inactivity
- Reactivate if needed

### 2. Use Connection Pooling (Recommended)
Supabase offers connection pooling:
- Go to Settings → Database
- Under "Connection pooling", use the pooled connection string
- This is better for serverless/cloud deployments

### 3. Check IP Restrictions
- By default, Supabase allows all IPs
- If you restricted IPs, make sure your IP is whitelisted
- Or temporarily allow all IPs for testing

### 4. Verify Database is Running
- Go to Supabase Dashboard
- Check if you can see tables in Table Editor
- If not, database might be paused or not initialized

## Still Having Issues?

### Enable Debug Logging

Add to `server/.env`:
```env
DEBUG=pg:*
```

This will show detailed PostgreSQL connection logs.

### Test Connection Manually

Using `psql` (if installed):
```bash
psql "postgresql://postgres:password@db.xxxxx.supabase.co:5432/postgres?sslmode=require"
```

Or using Node.js:
```bash
node -e "const {Pool}=require('pg');const p=new Pool({connectionString:'postgresql://postgres:password@db.xxxxx.supabase.co:5432/postgres?sslmode=require'});p.query('SELECT NOW()').then(r=>{console.log('✅ Connected:',r.rows[0]);process.exit(0)}).catch(e=>{console.error('❌ Error:',e.message);process.exit(1)});"
```

### Check Network Connectivity

1. **Test if host is reachable:**
   ```bash
   ping db.xxxxxxxxxxxxx.supabase.co
   ```
   (Might not respond to ping, but worth trying)

2. **Test port is open:**
   ```bash
   telnet db.xxxxxxxxxxxxx.supabase.co 5432
   ```
   (If telnet is installed)

## Summary

The timeout error was caused by:
1. ❌ Connection timeout too short (2 seconds)
2. ✅ Fixed: Increased to 10 seconds
3. ✅ Improved SSL configuration
4. ✅ Better error handling
5. ✅ Added connection string support

**Next steps:**
1. Verify `.env` file has correct credentials
2. Make sure `DB_SSL=true` for Supabase
3. Restart server
4. Test connection: `npm run test-db`
5. Try registering again

---

**If you're still getting errors, check:**
- Server console for detailed error messages
- Supabase project is active
- Database credentials are correct
- Network connectivity to Supabase


