# Deployment Guide - BakePro System

This guide provides step-by-step instructions for deploying BakePro to free hosting services.

## Architecture Overview

- **Database**: Supabase (PostgreSQL) - Free Tier
- **Frontend**: Vercel or Netlify - Free Tier
- **Backend**: Render (Recommended) or Railway, Fly.io, Cyclic, Koyeb - Free Tier

**Note:** If you get antivirus alerts with Railway, use **Render** instead (recommended alternative).

## Step 1: Database Setup (Supabase)

### 1.1 Create Supabase Account

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up with GitHub (recommended) or email
4. Verify your email

### 1.2 Create New Project

1. Click "New Project"
2. Fill in:
   - **Organization**: Create or select one
   - **Name**: `bake-pro` (or your choice)
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose closest to you
   - **Pricing Plan**: Free

3. Click "Create new project"
4. Wait 2-3 minutes for project to be created

### 1.3 Get Database Connection Details

1. Go to **Settings** → **Database**
2. Scroll to "Connection string"
3. Copy the following details:
   - **Host**: `db.xxxxxxxxxxxxx.supabase.co`
   - **Port**: `5432`
   - **Database**: `postgres`
   - **User**: `postgres`
   - **Password**: The one you created

### 1.4 Run Database Schema

1. Go to **SQL Editor** in Supabase dashboard
2. Click "New query"
3. Copy the entire contents of `server/database/schema.sql`
4. Paste into the SQL editor
5. Click "Run" (or press Ctrl+Enter)
6. Verify tables are created (check Table Editor)

### 1.5 Configure Database Access

1. Go to **Settings** → **Database**
2. Under "Connection pooling", note the connection string
3. For direct connection, use the "Transaction" mode connection string

## Step 2: Backend Deployment

### Option A: Render (Recommended ⭐ - No Antivirus Issues)

Render is the recommended alternative to Railway, especially if you encounter antivirus alerts.

### Option B: Railway (Alternative)

**Note:** Railway may trigger antivirus alerts. If you encounter this, use Render instead (see Option A above).

---

## Step 2A: Backend Deployment (Render - Recommended)

### 2A.1 Create Render Account

1. Go to [https://render.com](https://render.com)
2. Click "Get Started for Free"
3. Sign up with GitHub (recommended)
4. Verify your email

### 2A.2 Create Web Service

1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Select your repository
4. Click "Connect"

### 2A.3 Configure Backend Service

1. **Name**: `bake-pro-backend` (or your choice)
2. **Region**: Choose closest to you
3. **Branch**: `main` or `master`
4. **Root Directory**: `server` (important!)
5. **Runtime**: `Node`
6. **Build Command**: `npm install`
7. **Start Command**: `npm start`
8. **Instance Type**: Free

### 2A.4 Add Environment Variables

Click "Advanced" → "Add Environment Variable" and add:

```env
DB_HOST=db.xxxxxxxxxxxxx.supabase.co
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your-supabase-password
DB_SSL=true

JWT_SECRET=generate-a-random-string-here-use-openssl-rand-hex-32
JWT_EXPIRES_IN=7d

PORT=3001
NODE_ENV=production

UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880

FRONTEND_URL=https://your-frontend-url.vercel.app
```

**To generate JWT_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Or use an online random string generator (at least 32 characters).

### 2A.5 Deploy Backend

1. Click "Create Web Service"
2. Wait for deployment to complete (2-5 minutes)
3. **Copy your backend URL** (e.g., `https://your-app.onrender.com`)
   - **Save this URL** - you'll need it for the frontend configuration!
   - The URL will be shown in the dashboard after deployment

**Note:** Render free tier sleeps after 15 minutes of inactivity. The first request after sleep may take 30-60 seconds.

**Next Step:** After copying your backend URL, continue to Step 3 (Frontend Deployment) and use this URL when setting `VITE_API_URL`.

### 2A.6 Configure Domain (Optional)

1. Go to **Settings** → **Custom Domain**
2. Add your custom domain (if you have one)
3. Render provides free SSL automatically

### 2A.7 Handle File Uploads

Render's file system is ephemeral. For production, consider:

**Option A: Use Supabase Storage**
- Go to Supabase → Storage
- Create a bucket named "recipe-images"
- Update backend to upload to Supabase Storage instead of local filesystem

**Option B: Use Cloudinary**
- Sign up at [Cloudinary](https://cloudinary.com) (free tier)
- Update backend to use Cloudinary SDK
- Store image URLs in database

**Option C: Keep Local (Temporary)**
- Files will be lost on redeploy
- Fine for testing, not for production

## Step 3: Frontend Deployment (Vercel)

### 3.1 Create Vercel Account

1. Go to [https://vercel.com](https://vercel.com)
2. Click "Sign Up"
3. Sign up with GitHub (recommended)
4. Verify your email

### 3.2 Create New Project

1. Click "Add New" → "Project"
2. Import your GitHub repository
3. Configure project:
   - **Framework Preset**: Vite
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

### 3.3 Add Environment Variables

Go to **Settings** → **Environment Variables** and add:

**Key:** `VITE_API_URL`  
**Value:** `https://your-backend-url.onrender.com/api` (or `.railway.app/api`)

**Important:**
- Replace with your actual backend URL from Render or Railway
- Must include `/api` at the end
- Use `https://` (not `http://`)
- No trailing slash after `/api`

**Example values:**
```
✅ Correct: https://bake-pro-backend.onrender.com/api
✅ Correct: https://your-app.railway.app/api
❌ Wrong: https://bake-pro-backend.onrender.com (missing /api)
❌ Wrong: https://bake-pro-backend.onrender.com/api/ (trailing slash)
```

Select environments: Production (required), Preview (optional), Development (optional)

**How to get your backend URL:**
- **Render:** Dashboard → Your Service → Copy the URL
- **Railway:** Dashboard → Your Service → Settings → Domains → Copy public URL

### 3.4 Deploy Frontend

1. Click "Deploy"
2. Wait for deployment to complete (1-2 minutes)
3. **Copy your frontend URL** (e.g., `https://bake-pro.vercel.app`)
   - **Save this URL** - you'll need it for backend CORS configuration!
   - The URL will be shown after deployment completes

**Note:** If you added environment variables after creating the project, you may need to redeploy:
- Go to **Deployments** tab
- Click the three dots (⋯) next to latest deployment
- Select **Redeploy**

### 3.5 Update Backend CORS

After deploying frontend, you need to tell your backend to accept requests from Vercel:

1. **Go to your backend hosting** (Render or Railway dashboard)
2. **Navigate to Environment Variables**
3. **Add or update** `FRONTEND_URL` variable:
   - **Key:** `FRONTEND_URL`
   - **Value:** `https://your-frontend.vercel.app` (your Vercel frontend URL)
   - Use your actual Vercel deployment URL (e.g., `https://bake-pro.vercel.app`)
4. **Save** the environment variable
5. **Redeploy** your backend service (Render/Railway will usually redeploy automatically)

**Why this is needed:**
- Your backend CORS configuration needs to allow requests from your Vercel domain
- This prevents CORS (Cross-Origin Resource Sharing) errors
- The backend code checks `process.env.FRONTEND_URL` to allow requests from the frontend

**Verify it worked:**
- Try logging in or making an API call from your Vercel frontend
- Check browser console for CORS errors (should be none)
- If you see CORS errors, double-check the `FRONTEND_URL` value matches your Vercel URL exactly

## Step 2B: Backend Deployment (Railway - Alternative)

**Note:** Railway may trigger antivirus alerts. If you encounter this, use Render instead (see Step 2A above).

### 2B.1 Create Railway Account

1. Go to [https://railway.app](https://railway.app)
2. Click "Start a New Project"
3. Sign up with GitHub (recommended)
4. Verify your email

### 2B.2 Create New Project

1. Click "New Project"
2. Select "Deploy from GitHub repo" (or "Empty Project")
3. If using GitHub:
   - Authorize Railway to access your repositories
   - Select your repository
   - Railway will detect it's a Node.js project

### 2B.3 Configure Backend Service

1. Railway should auto-detect the `server` directory
2. If not, go to **Settings** → **Root Directory** → Set to `server`
3. Configure build settings:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

### 2B.4 Add Environment Variables

Go to **Variables** tab and add (same as Render above)

### 2B.5 Deploy Backend

1. Railway will automatically deploy when you push to GitHub
2. Or click "Deploy" manually
3. Wait for deployment to complete
4. Copy your backend URL (e.g., `https://your-app.railway.app`)

## Step 4: Other Backend Alternatives

See **BACKEND_HOSTING_ALTERNATIVES.md** for more options:
- **Fly.io** - Always-on, no sleep
- **Cyclic.sh** - Easy serverless deployment
- **Koyeb** - Simple deployment
- **Heroku** - Traditional option (limited free tier)

### Frontend: Netlify

1. Go to [https://netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click "Add new site" → "Import an existing project"
4. Connect your repository
5. Configure:
   - **Base directory**: `client`
   - **Build command**: `npm run build`
   - **Publish directory**: `client/dist`
6. Add environment variable:
   - `VITE_API_URL` = Your backend URL
7. Click "Deploy site"

Create `netlify.toml` in client directory:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Step 5: Update Image Storage (Production)

### Using Supabase Storage

1. **Create Storage Bucket**:
   - Go to Supabase → Storage
   - Click "New bucket"
   - Name: `recipe-images`
   - Public: Yes (for public access)

2. **Get Storage URL**:
   - Go to Settings → API
   - Copy "Project URL" and "anon public" key

3. **Update Backend**:
   Install Supabase client:
   ```bash
   cd server
   npm install @supabase/supabase-js
   ```

   Update `server/routes/recipes.js` to use Supabase Storage instead of local uploads.

### Using Cloudinary

1. **Sign up** at [Cloudinary](https://cloudinary.com)
2. **Get credentials** from Dashboard
3. **Install Cloudinary**:
   ```bash
   cd server
   npm install cloudinary multer-storage-cloudinary
   ```
4. **Update upload configuration** in `server/routes/recipes.js`

## Step 6: Testing Production Deployment

1. **Test Registration/Login**:
   - Go to your frontend URL
   - Register a new account
   - Login

2. **Test Recipe Creation**:
   - Create a recipe
   - Upload an image
   - Add ingredients
   - Save

3. **Test Portion Calculation**:
   - View a recipe
   - Change portion size
   - Verify calculations

4. **Test Print**:
   - Click print button
   - Verify print layout

## Step 7: Monitoring and Maintenance

### Railway

- **Logs**: View in Railway dashboard
- **Metrics**: Monitor CPU, memory usage
- **Deployments**: Automatic on git push

### Vercel

- **Analytics**: Enable in dashboard (paid feature)
- **Logs**: View in dashboard
- **Deployments**: Automatic on git push

### Supabase

- **Database**: Monitor in Supabase dashboard
- **API Logs**: View in Logs section
- **Storage**: Monitor usage in Storage section

## Troubleshooting

### Backend Not Connecting to Database

1. Check environment variables are correct
2. Verify Supabase database is running
3. Check IP restrictions in Supabase (should allow all for free tier)
4. Verify SSL is enabled (`DB_SSL=true`)

### CORS Errors

1. Update `FRONTEND_URL` in backend environment variables
2. Restart backend service
3. Clear browser cache

### Images Not Loading

1. Check image upload is working
2. Verify image URLs are correct
3. Check CORS for image serving
4. Consider using Supabase Storage or Cloudinary

### Build Failures

1. Check build logs in deployment platform
2. Verify all dependencies are in `package.json`
3. Check Node.js version compatibility
4. Verify environment variables are set

### Vercel DEPLOYMENT_NOT_FOUND Error

**Cause**: This error occurs when Vercel cannot find a deployment, typically due to:
- Deployment was deleted or never created
- Accessing incorrect deployment URL
- Project configuration mismatch
- Trying to deploy backend to Vercel (backend should go to Render/Railway)

**Solution**:

1. **Verify Deployment Configuration**:
   - ✅ Frontend (`client/`) should have `vercel.json`
   - ❌ Backend (`server/`) should NOT have `vercel.json` (delete it if it exists)
   - Only deploy frontend to Vercel, backend goes to Render/Railway

2. **Check Vercel Dashboard**:
   - Go to https://vercel.com/dashboard
   - Verify project exists
   - Check deployment history
   - Ensure Root Directory is set to `client` (not root or `server`)

3. **Proper Deployment Steps**:
   ```bash
   # For frontend (Vercel)
   cd client
   vercel
   
   # For backend (Render/Railway) - see Step 2A or 2B above
   ```

4. **If Project Doesn't Exist**:
   - Import repository in Vercel dashboard
   - Set Root Directory to `client`
   - Configure build settings (Framework: Vite, Output: dist)
   - Deploy

5. **If Deployment Was Deleted**:
   - Create new deployment via dashboard or CLI
   - Ensure proper project linking: `vercel link` (if using CLI)

**Prevention**: Always remember:
- Frontend → Vercel (static/serverless)
- Backend → Render/Railway (long-running server)
- Keep `vercel.json` only in `client/` directory

See `FIX_VERCEL_DEPLOYMENT_ERROR.md` for detailed explanation.

**For detailed instructions on linking frontend to backend, see `LINK_FRONTEND_TO_BACKEND.md`**

## Cost Summary

### Free Tier Limits

**Supabase (Database)**:
- 500 MB database
- 2 GB bandwidth
- Unlimited API requests
- ✅ Perfect for small apps

**Vercel (Frontend)**:
- 100 GB bandwidth
- Unlimited requests
- ✅ Perfect for frontend

**Render (Backend - Recommended)**:
- 750 hours/month free
- Sleeps after 15 min inactivity
- ✅ Good for low-traffic apps
- ✅ No antivirus issues
- ✅ Easy setup

**Railway (Backend - Alternative)**:
- $5 free credit/month
- ~500 hours runtime
- ✅ Good for small apps
- ⚠️ May trigger antivirus alerts

**Other Backend Options:**
- **Fly.io**: Always-on, 3 VMs free
- **Cyclic.sh**: Serverless, unlimited free
- **Koyeb**: Simple deployment, always free
- See BACKEND_HOSTING_ALTERNATIVES.md for details

## Next Steps

1. Set up custom domains
2. Enable SSL (automatic with Vercel/Railway)
3. Set up monitoring and alerts
4. Configure backups for database
5. Set up CI/CD pipelines
6. Implement image optimization
7. Add analytics

## Support

For issues:
1. Check deployment platform logs
2. Verify environment variables
3. Test API endpoints directly
4. Check database connectivity
5. Review error messages in browser console

Happy Baking! 🍰

