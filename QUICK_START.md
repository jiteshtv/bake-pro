# 🚀 Quick Start Guide - BakePro

Get your baking recipe management system up and running in 5 minutes!

## Prerequisites

- Node.js v16+ ([Download](https://nodejs.org))
- A Supabase account (free) or PostgreSQL database

### Test Prerequisites

Before starting, verify your prerequisites are installed:

**Windows:**
```bash
# Run the test script
test-prerequisites.bat

# Or test manually
node --version    # Should show v16.0.0 or higher
npm --version     # Should show a version number
```

**Mac/Linux:**
```bash
# Make script executable (first time only)
chmod +x test-prerequisites.sh

# Run the test script
./test-prerequisites.sh

# Or test manually
node --version    # Should show v16.0.0 or higher
npm --version     # Should show a version number
```

See **TEST_PREREQUISITES.md** for detailed testing instructions.

## Step 1: Install Dependencies (2 minutes)

### Open Command Prompt and Navigate to Project

1. **Open Command Prompt:**
   - Press `Windows Key + R`
   - Type `cmd` and press `Enter`

2. **Navigate to your project:**
   ```bash
   cd C:\Jitesh\CursorAI\BakeProj
   ```

3. **Verify you're in the right directory:**
   ```bash
   cd
   ```
   Should show: `C:\Jitesh\CursorAI\BakeProj`

4. **Check for package.json:**
   ```bash
   dir package.json
   ```
   Should show the file exists

### Run Installation

```bash
npm run install-all
```

This installs dependencies for root, server, and client.

**Note:** Installation may take 2-5 minutes. Wait for it to complete.

**See HOW_TO_RUN_COMMANDS.md for detailed navigation instructions.**

## Step 2: Set Up Database (2 minutes)

### Option A: Supabase (Recommended - Free)

1. **Create Supabase Account**
   - Go to [supabase.com](https://supabase.com)
   - Sign up (free)
   - Create a new project

2. **Get Database Credentials**
   - Go to Settings → Database
   - Copy these values:
     - Host: `db.xxxxx.supabase.co`
     - Port: `5432`
     - Database: `postgres`
     - User: `postgres`
     - Password: (the one you created)

3. **Run Schema**
   - Go to SQL Editor in Supabase
   - Open `server/database/schema.sql`
   - Copy and paste into SQL Editor
   - Click "Run"

### Option B: Local PostgreSQL

```bash
# Create database
createdb bakepro

# Run schema
psql -U postgres -d bakepro -f server/database/schema.sql
```

## Step 3: Configure Environment (1 minute)

1. **Backend Configuration**

Create `server/.env`:

```env
DB_HOST=db.xxxxx.supabase.co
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

**Generate JWT_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

2. **Frontend Configuration**

Create `client/.env`:

```env
VITE_API_URL=http://localhost:3001/api
```

## Step 4: Run Application (30 seconds)

```bash
npm run dev
```

This starts both server and client.

## Step 5: Access Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001

## Step 6: Create Your First Account

1. Go to http://localhost:5173
2. Click "Register"
3. Create your account
4. Start adding recipes! 🎉

## What's Next?

- ✅ Add ingredients in the Ingredients page
- ✅ Create your first recipe
- ✅ Upload recipe images
- ✅ Calculate ingredients for different portion sizes
- ✅ Print your recipes

## Troubleshooting

### "Cannot connect to database"
- Check your `.env` file has correct credentials
- Verify Supabase project is running
- Check SSL is enabled (`DB_SSL=true`)

### "Port already in use"
- Change `PORT` in `server/.env`
- Update `VITE_API_URL` in `client/.env`

### "CORS error"
- Verify `FRONTEND_URL` in `server/.env` matches `http://localhost:5173`
- Restart the server

## Need Help?

- See [README.md](README.md) for full documentation
- See [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
- Check the troubleshooting section in README.md

## Free Hosting Options

### Database: Supabase
- ✅ 500 MB free
- ✅ Unlimited API requests
- ✅ Perfect for small apps

### Frontend: Vercel
- ✅ Free hosting
- ✅ Automatic deployments
- ✅ Custom domains

### Backend: Railway
- ✅ $5 free credit/month
- ✅ Easy deployment
- ✅ Auto-scaling

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

---

**Happy Baking! 🍰**

