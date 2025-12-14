# ✅ Setup Checklist

Use this checklist to ensure everything is set up correctly.

## Pre-requisites

### How to Test Prerequisites

See **TEST_PREREQUISITES.md** for detailed testing instructions.

**Quick Test:**
```bash
# Test Node.js
node --version    # Should show v16.0.0 or higher

# Test npm
npm --version     # Should show a version number

# Test Git (optional)
git --version     # Should show a version number

# Test VS Code (optional)
code --version    # Should show a version number
```

### Prerequisites Checklist

- [ ] Node.js v16+ installed (test: `node --version`)
- [ ] npm or yarn installed (test: `npm --version`)
- [ ] Code editor (VS Code recommended) (test: `code --version`)
- [ ] Git (optional, for version control) (test: `git --version`)

## Database Setup

### Option A: Supabase (Recommended)

- [ ] Created Supabase account
- [ ] Created new project
- [ ] Copied database credentials (Host, Port, Database, User, Password)
- [ ] Ran `server/database/schema.sql` in Supabase SQL Editor
- [ ] Verified tables are created (users, ingredients, recipes, recipe_ingredients)

### Option B: Local PostgreSQL

- [ ] PostgreSQL installed
- [ ] Created database (`createdb bakepro`)
- [ ] Ran schema (`psql -U postgres -d bakepro -f server/database/schema.sql`)
- [ ] Verified tables are created

## Installation

- [ ] Ran `npm run install-all` from root directory
- [ ] Verified all dependencies installed successfully
- [ ] Checked for any installation errors

## Configuration

### Backend (`server/.env`)

- [ ] Created `server/.env` file
- [ ] Added `DB_HOST` (Supabase host or localhost)
- [ ] Added `DB_PORT` (usually 5432)
- [ ] Added `DB_NAME` (usually postgres)
- [ ] Added `DB_USER` (usually postgres)
- [ ] Added `DB_PASSWORD` (your database password)
- [ ] Added `DB_SSL=true` (for Supabase) or `DB_SSL=false` (for local)
- [ ] Generated and added `JWT_SECRET` (min 32 characters)
- [ ] Added `JWT_EXPIRES_IN=7d`
- [ ] Added `PORT=3001`
- [ ] Added `NODE_ENV=development`
- [ ] Added `FRONTEND_URL=http://localhost:5173`

### Frontend (`client/.env`)

- [ ] Created `client/.env` file
- [ ] Added `VITE_API_URL=http://localhost:3001/api`

## Testing

### Database Connection

- [ ] Started server (`cd server && npm run dev`)
- [ ] Verified "Connected to PostgreSQL database" message
- [ ] Checked for connection errors

### Backend API

- [ ] Server running on http://localhost:3001
- [ ] Health check works: http://localhost:3001/api/health
- [ ] No errors in server console

### Frontend

- [ ] Started client (`cd client && npm run dev`)
- [ ] Frontend running on http://localhost:5173
- [ ] No errors in browser console
- [ ] No errors in terminal

## Application Testing

### Authentication

- [ ] Can access login page
- [ ] Can register new account
- [ ] Can login with registered account
- [ ] Can logout
- [ ] Cannot access protected routes without login

### Ingredients

- [ ] Can view ingredients page
- [ ] Can add new ingredient
- [ ] Can delete ingredient
- [ ] See pre-populated ingredients

### Recipes

- [ ] Can view recipes list (empty initially)
- [ ] Can create new recipe
- [ ] Can upload recipe image
- [ ] Can add ingredients to recipe
- [ ] Can set base portion
- [ ] Can view recipe details
- [ ] Can edit recipe
- [ ] Can delete recipe
- [ ] Can calculate ingredients for different portions
- [ ] Can print recipe

## Deployment (Optional)

### Database

- [ ] Supabase project created
- [ ] Schema deployed
- [ ] Connection tested

### Backend

- [ ] Railway/Render account created
- [ ] Backend deployed
- [ ] Environment variables configured
- [ ] Backend URL obtained
- [ ] Backend health check works

### Frontend

- [ ] Vercel/Netlify account created
- [ ] Frontend deployed
- [ ] Environment variables configured (VITE_API_URL)
- [ ] Frontend URL obtained
- [ ] Frontend works with deployed backend

### Integration

- [ ] Backend CORS configured with frontend URL
- [ ] Frontend API URL points to deployed backend
- [ ] Can register/login on deployed site
- [ ] Can create recipes on deployed site
- [ ] Images work on deployed site

## Troubleshooting

If any step fails:

1. **Database Connection Error**
   - [ ] Check `.env` file has correct credentials
   - [ ] Verify database is running
   - [ ] Check SSL settings (Supabase requires SSL)
   - [ ] Verify IP is not blocked

2. **Server Not Starting**
   - [ ] Check port 3001 is available
   - [ ] Verify all dependencies installed
   - [ ] Check for error messages in console
   - [ ] Verify `.env` file exists and is correct

3. **Frontend Not Loading**
   - [ ] Check port 5173 is available
   - [ ] Verify all dependencies installed
   - [ ] Check browser console for errors
   - [ ] Verify `.env` file exists and is correct

4. **CORS Errors**
   - [ ] Verify `FRONTEND_URL` in server `.env` matches frontend URL
   - [ ] Restart server after changing `.env`
   - [ ] Check browser console for specific CORS error

5. **Image Upload Not Working**
   - [ ] Verify `server/uploads/` directory exists
   - [ ] Check file size limits
   - [ ] Verify file permissions
   - [ ] Check server logs for errors

## Success Criteria

✅ All checklist items completed
✅ Can register and login
✅ Can create recipes with ingredients
✅ Can upload images
✅ Can calculate portions
✅ Can print recipes
✅ No errors in console
✅ Application works as expected

## Next Steps

- [ ] Add more ingredients
- [ ] Create your first recipe
- [ ] Test portion calculations
- [ ] Test print functionality
- [ ] Deploy to production (optional)
- [ ] Share with others (optional)

## Support

If you encounter issues:
1. Check the troubleshooting section
2. Review error messages
3. Check documentation (README.md, DEPLOYMENT.md)
4. Verify all configuration steps
5. Test database connection separately

---

**Once all items are checked, you're ready to start using BakePro! 🍰**

