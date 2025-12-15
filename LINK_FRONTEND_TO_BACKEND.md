# How to Link Vercel Frontend to Backend Server

This guide explains how to connect your Vercel-deployed frontend to your backend server (Render/Railway).

## Quick Overview

Your frontend is already configured to use the `VITE_API_URL` environment variable to connect to the backend. You just need to set this variable in Vercel with your backend URL.

```
Frontend (Vercel) ──[VITE_API_URL]──► Backend (Render/Railway)
```

---

## Step-by-Step Instructions

### Prerequisites

✅ Backend is deployed and running (Render or Railway)  
✅ You have your backend URL (e.g., `https://your-app.onrender.com` or `https://your-app.railway.app`)  
✅ Frontend is deployed to Vercel (or you're about to deploy)

---

## Method 1: Via Vercel Dashboard (Recommended)

### Step 1: Get Your Backend URL

**If using Render:**
- Go to https://render.com/dashboard
- Click on your backend service
- Copy the URL (e.g., `https://bake-pro-backend.onrender.com`)

**If using Railway:**
- Go to https://railway.app/dashboard
- Click on your backend service
- Copy the public URL (e.g., `https://your-app.railway.app`)

**Important:** Make sure to include the full URL with `https://`

### Step 2: Add Environment Variable in Vercel

1. **Go to Vercel Dashboard**
   - Visit https://vercel.com/dashboard
   - Select your frontend project

2. **Navigate to Settings**
   - Click on **Settings** tab
   - Click on **Environment Variables** in the left sidebar

3. **Add the Variable**
   - Click **Add New** button
   - **Key**: `VITE_API_URL`
   - **Value**: `https://your-backend-url.onrender.com/api` (or `.railway.app/api`)
   
   **Important Notes:**
   - The value must include `/api` at the end
   - Use `https://` (not `http://`)
   - No trailing slash after `/api`

   Example values:
   ```
   ✅ Correct: https://bake-pro-backend.onrender.com/api
   ✅ Correct: https://your-app.railway.app/api
   ❌ Wrong: https://bake-pro-backend.onrender.com (missing /api)
   ❌ Wrong: https://bake-pro-backend.onrender.com/api/ (trailing slash)
   ❌ Wrong: http://bake-pro-backend.onrender.com/api (use https)
   ```

4. **Select Environments**
   - Check all applicable environments:
     - ✅ **Production**
     - ✅ **Preview** (optional, for PR deployments)
     - ✅ **Development** (optional, for local testing)
   
   **Note:** At minimum, check **Production**

5. **Save**
   - Click **Save** button
   - The variable is now saved

### Step 3: Redeploy Frontend

After adding the environment variable, you need to redeploy:

1. Go to **Deployments** tab
2. Click on the **three dots** (⋯) next to the latest deployment
3. Select **Redeploy**
4. Wait for deployment to complete (1-2 minutes)

**Or trigger a new deployment:**
- Push a commit to your GitHub repository (if connected)
- Vercel will automatically redeploy with the new environment variable

---

## Method 2: Via Vercel CLI

### Step 1: Install Vercel CLI (if not already installed)

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Link Your Project (if not already linked)

```bash
cd client
vercel link
```

Follow the prompts:
- Select your existing project or create a new one
- Select the appropriate settings

### Step 4: Add Environment Variable via CLI

```bash
# For production
vercel env add VITE_API_URL production

# When prompted, enter your backend URL:
# https://your-backend-url.onrender.com/api
```

Or add for all environments at once:

```bash
# Add to production
vercel env add VITE_API_URL production

# Add to preview
vercel env add VITE_API_URL preview

# Add to development
vercel env add VITE_API_URL development
```

Each time, enter: `https://your-backend-url.onrender.com/api`

### Step 5: Deploy

```bash
vercel --prod
```

---

## Method 3: Via `.env` File (Local Development)

For local development, create a `.env` file in the `client` directory:

1. **Create `.env` file** in `client/`:
   ```bash
   cd client
   touch .env  # or create it manually
   ```

2. **Add the variable**:
   ```env
   VITE_API_URL=http://localhost:3001/api
   ```
   
   For local development, use `http://localhost:3001/api`
   For testing with production backend, use your production backend URL

3. **Restart dev server**:
   ```bash
   npm run dev
   ```

**Important:** 
- Never commit `.env` to git (should be in `.gitignore`)
- The `.env` file only affects local development
- Vercel uses its own environment variables (set via dashboard or CLI)

---

## Verification: Testing the Connection

### Step 1: Check Frontend is Using Correct URL

1. Deploy your frontend with the environment variable
2. Open your Vercel deployment URL
3. Open browser DevTools (F12)
4. Go to **Console** tab
5. Check for any CORS errors or connection errors

### Step 2: Test API Connection

1. Open browser DevTools (F12)
2. Go to **Network** tab
3. Try to log in or perform an action
4. Look for API requests to your backend URL

You should see requests like:
```
✅ https://your-backend.onrender.com/api/auth/login
✅ https://your-backend.onrender.com/api/recipes
```

If you see `localhost:3001` instead, the environment variable isn't set correctly.

### Step 3: Check Backend CORS Configuration

Make sure your backend allows requests from your Vercel domain:

**In your backend code (server/index.js):**
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
```

**Set `FRONTEND_URL` in backend environment variables:**
- Render/Railway dashboard → Environment Variables
- Key: `FRONTEND_URL`
- Value: `https://your-frontend.vercel.app`

---

## Common Issues and Solutions

### Issue 1: "Network Error" or CORS Errors

**Problem:** Backend is rejecting requests from frontend

**Solution:**
1. Check `FRONTEND_URL` in backend environment variables
2. Should be: `https://your-frontend.vercel.app`
3. Redeploy backend after changing

### Issue 2: Frontend Still Using Localhost

**Problem:** Environment variable not applied

**Solution:**
1. Verify variable is set in Vercel dashboard
2. Variable name must be exactly: `VITE_API_URL` (case-sensitive)
3. Redeploy frontend after adding variable
4. Clear browser cache

### Issue 3: "404 Not Found" for API Calls

**Problem:** Backend URL is incorrect

**Solution:**
1. Verify backend URL is correct and includes `/api`
2. Test backend directly: `https://your-backend.onrender.com/api/health`
3. Should return: `{"status":"ok","message":"BakePro API is running"}`

### Issue 4: Mixed Content Error (HTTP vs HTTPS)

**Problem:** Frontend (HTTPS) trying to call HTTP backend

**Solution:**
- Always use `https://` in `VITE_API_URL`
- Most hosting providers (Render/Railway) provide HTTPS by default

### Issue 5: Images Not Loading

**Problem:** Image URLs are incorrect

**Solution:**
1. Check `client/src/utils/images.js` - it uses `VITE_API_URL`
2. Make sure backend serves images from `/uploads` route
3. Verify backend URL in environment variable includes protocol

---

## Complete Example Configuration

### Frontend (Vercel) Environment Variables:
```env
VITE_API_URL=https://bake-pro-backend.onrender.com/api
```

### Backend (Render/Railway) Environment Variables:
```env
FRONTEND_URL=https://bake-pro.vercel.app
DB_HOST=db.xxxxx.supabase.co
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your-password
JWT_SECRET=your-secret
PORT=3001
NODE_ENV=production
```

### Architecture Flow:
```
User Browser
    │
    ▼
Frontend (Vercel)
    │ Uses: VITE_API_URL
    ▼
Backend API (Render/Railway)
    │
    ▼
Database (Supabase)
```

---

## Quick Checklist

- [ ] Backend is deployed and accessible
- [ ] Backend URL copied (with https://)
- [ ] `VITE_API_URL` set in Vercel dashboard
- [ ] Value includes `/api` at the end
- [ ] Frontend redeployed after adding variable
- [ ] `FRONTEND_URL` set in backend (for CORS)
- [ ] Backend redeployed with `FRONTEND_URL`
- [ ] Tested connection in browser DevTools
- [ ] No CORS errors in console
- [ ] API calls working correctly

---

## Next Steps

After successfully linking frontend to backend:

1. ✅ Test user registration
2. ✅ Test user login
3. ✅ Test recipe creation
4. ✅ Test image uploads
5. ✅ Verify all API endpoints work

If everything works, your deployment is complete! 🎉

---

## Additional Resources

- [Vercel Environment Variables Docs](https://vercel.com/docs/concepts/projects/environment-variables)
- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)
- See `DEPLOYMENT.md` for full deployment guide

