# 🍰 BakePro - Recipe Management System

A web-based baking recipe management system that allows you to store recipes, manage ingredients, calculate measurements based on portion sizes, and print recipe reports.

## Features

- ✅ User Authentication (Login/Register)
- ✅ Recipe Management (Create, Read, Update, Delete)
- ✅ Ingredient Management
- ✅ Portion-based Calculation System
- ✅ Image Upload for Recipes
- ✅ Support for Various Measurement Units
- ✅ Print Recipe Reports
- ✅ Multi-user Support

## Tech Stack

- **Frontend**: Vue.js 3, Vue Router, Pinia, Axios
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer

## Project Structure

```
BakeProj/
├── client/                 # Vue.js frontend
│   ├── src/
│   │   ├── components/    # Vue components
│   │   ├── views/         # Page views
│   │   ├── stores/        # Pinia stores
│   │   ├── services/      # API services
│   │   └── router/        # Vue Router
│   └── package.json
├── server/                 # Node.js backend
│   ├── routes/            # API routes
│   ├── middleware/        # Auth middleware
│   ├── config/            # Database config
│   ├── database/          # SQL schema
│   └── uploads/           # Uploaded images
└── package.json
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- PostgreSQL database (or use Supabase free tier)

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install all dependencies (root, server, client)
npm run install-all
```

### 2. Database Setup

#### Option A: Using Supabase (Recommended - Free Tier)

1. Go to [Supabase](https://supabase.com) and create a free account
2. Create a new project
3. Go to Settings > Database
4. Copy your database connection details:
   - Host
   - Database name (usually `postgres`)
   - Port (usually `5432`)
   - User (usually `postgres`)
   - Password

5. Run the SQL schema:
   - Go to SQL Editor in Supabase
   - Copy the contents of `server/database/schema.sql`
   - Paste and run it

#### Option B: Local PostgreSQL

1. Install PostgreSQL locally
2. Create a database:
   ```sql
   CREATE DATABASE bakepro;
   ```
3. Run the schema:
   ```bash
   psql -U postgres -d bakepro -f server/database/schema.sql
   ```

### 3. Configure Environment Variables

Create a `.env` file in the `server` directory:

```env
# Database Configuration (Supabase PostgreSQL)
DB_HOST=your-project-ref.supabase.co
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your-password
DB_SSL=true

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Server Configuration
PORT=3001
NODE_ENV=development

# File Upload Configuration
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

### 4. Run the Application

#### Development Mode

```bash
# Run both server and client
npm run dev

# Or run separately:
# Terminal 1 - Server
cd server
npm run dev

# Terminal 2 - Client
cd client
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## Deployment to Free Hosting Services

### Database: Supabase (Free Tier)

1. **Sign up** at [Supabase](https://supabase.com)
2. **Create a new project**
3. **Get connection details** from Settings > Database
4. **Run the schema** from `server/database/schema.sql` in SQL Editor
5. **Update your `.env`** with Supabase credentials

**Free Tier Limits:**
- 500 MB database space
- 2 GB bandwidth
- Unlimited API requests
- Perfect for small to medium applications

### Frontend: Vercel (Recommended - Free Tier)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Build the frontend**:
   ```bash
   cd client
   npm run build
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Configure environment variables** in Vercel dashboard:
   - `VITE_API_URL` = Your backend API URL

**Alternative: Netlify**

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Create `netlify.toml`** in client directory:
   ```toml
   [build]
     command = "npm run build"
     publish = "dist"
   
   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

3. **Deploy**:
   ```bash
   cd client
   netlify deploy --prod
   ```

**Free Tier Limits:**
- 100 GB bandwidth
- Unlimited requests
- Custom domains
- Perfect for frontend hosting

### Backend: Railway (Recommended - Free Tier with Credit)

1. **Sign up** at [Railway](https://railway.app)
2. **Create a new project**
3. **Connect your GitHub repository** (or deploy directly)
4. **Add environment variables** from your `.env` file
5. **Deploy**

**Railway Free Tier:**
- $5 free credit monthly
- Easy PostgreSQL integration
- Automatic deployments

**Alternative: Render**

1. **Sign up** at [Render](https://render.com)
2. **Create a new Web Service**
3. **Connect your repository**
4. **Configure**:
   - Build Command: `cd server && npm install`
   - Start Command: `cd server && npm start`
5. **Add environment variables**

**Render Free Tier:**
- 750 hours/month free
- Automatic SSL
- Sleeps after 15 minutes of inactivity

### Alternative Backend: Supabase Edge Functions

You can also convert your Express API to Supabase Edge Functions for serverless hosting (free tier available).

## Image Storage

Currently, images are stored locally in `server/uploads/`. For production:

### Option 1: Cloudinary (Free Tier)
- 25 GB storage
- 25 GB bandwidth/month
- Free transformation features

### Option 2: AWS S3 (Free Tier)
- 5 GB storage
- 20,000 GET requests
- 2,000 PUT requests

### Option 3: Supabase Storage (Free Tier)
- 1 GB storage
- 2 GB bandwidth
- Integrated with your Supabase project

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Recipes
- `GET /api/recipes` - Get all recipes (authenticated)
- `GET /api/recipes/:id` - Get single recipe
- `POST /api/recipes` - Create recipe
- `PUT /api/recipes/:id` - Update recipe
- `DELETE /api/recipes/:id` - Delete recipe
- `GET /api/recipes/:id/calculate?portion=X` - Calculate ingredients for portion

### Ingredients
- `GET /api/ingredients` - Get all ingredients
- `POST /api/ingredients` - Create ingredient
- `PUT /api/ingredients/:id` - Update ingredient
- `DELETE /api/ingredients/:id` - Delete ingredient

## Usage

1. **Register/Login**: Create an account or login
2. **Add Ingredients**: Go to Ingredients page and add your baking ingredients
3. **Create Recipe**: 
   - Click "New Recipe"
   - Fill in recipe details
   - Add ingredients with measurements and units
   - Set base portion size
   - Upload an image (optional)
4. **Calculate Portions**: 
   - View a recipe
   - Change the portion size
   - See automatically calculated ingredient measurements
5. **Print Recipes**: Click the "Print" button on any recipe

## Measurement Units

The system supports any measurement unit (cup, gram, ounce, tablespoon, etc.). You specify the unit when adding ingredients to recipes, and the system will scale the measurement based on the portion ratio.

## Troubleshooting

### Database Connection Issues
- Check your `.env` file has correct database credentials
- Ensure SSL is enabled for Supabase (`DB_SSL=true`)
- Verify your IP is whitelisted (Supabase allows all by default)

### CORS Issues
- Update `FRONTEND_URL` in server `.env` to match your frontend URL
- Check server `cors` configuration in `server/index.js`

### Image Upload Issues
- Ensure `server/uploads/` directory exists
- Check file size limits (`MAX_FILE_SIZE` in `.env`)
- Verify file permissions

## Security Notes

- Change `JWT_SECRET` to a strong random string in production
- Use environment variables for all sensitive data
- Enable HTTPS in production
- Implement rate limiting for production
- Validate and sanitize all user inputs
- Use prepared statements (already implemented with pg library)

## License

MIT

## Support

For issues or questions, please open an issue on the repository.


