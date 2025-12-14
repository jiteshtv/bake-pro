# Quick Setup Guide

## Prerequisites

- Node.js v16+ installed
- npm or yarn
- PostgreSQL database (or Supabase account)

## Step 1: Clone and Install

```bash
# Install all dependencies
npm run install-all
```

## Step 2: Set Up Database

### Using Supabase (Recommended)

1. Go to [supabase.com](https://supabase.com) and create account
2. Create a new project
3. Go to SQL Editor and run `server/database/schema.sql`
4. Go to Settings → Database and copy connection details

### Using Local PostgreSQL

```bash
# Create database
createdb bakepro

# Run schema
psql -U postgres -d bakepro -f server/database/schema.sql
```

## Step 3: Configure Environment

1. Copy `server/.env.example` to `server/.env`
2. Fill in your database credentials:

```env
DB_HOST=your-host.supabase.co
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your-password
DB_SSL=true

JWT_SECRET=your-random-secret-key
JWT_EXPIRES_IN=7d

PORT=3001
NODE_ENV=development

FRONTEND_URL=http://localhost:5173
```

3. Copy `client/.env.example` to `client/.env`:

```env
VITE_API_URL=http://localhost:3001/api
```

## Step 4: Run Application

```bash
# Run both server and client
npm run dev

# Or separately:
# Terminal 1
cd server && npm run dev

# Terminal 2
cd client && npm run dev
```

## Step 5: Access Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## Step 6: Create Account

1. Go to http://localhost:5173
2. Click "Register"
3. Create your account
4. Start adding recipes!

## Troubleshooting

### Database Connection Error

- Check `.env` file has correct credentials
- Verify database is running
- Check SSL settings (Supabase requires SSL)

### Port Already in Use

- Change `PORT` in `server/.env`
- Update `VITE_API_URL` in `client/.env` accordingly

### CORS Errors

- Verify `FRONTEND_URL` in `server/.env` matches your frontend URL
- Restart server after changing `.env`

## Next Steps

- See `README.md` for full documentation
- See `DEPLOYMENT.md` for production deployment
- Start adding your recipes!


