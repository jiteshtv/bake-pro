# BakePro Server

Node.js/Express backend API for the BakePro recipe management system.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables (see `.env.example`)

3. Initialize database:
```bash
npm run init-db
# Or manually run: node scripts/init-db.js
```

4. Start server:
```bash
npm run dev  # Development with nodemon
npm start    # Production
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Recipes
- `GET /api/recipes` - Get all recipes
- `GET /api/recipes/:id` - Get single recipe
- `POST /api/recipes` - Create recipe
- `PUT /api/recipes/:id` - Update recipe
- `DELETE /api/recipes/:id` - Delete recipe
- `GET /api/recipes/:id/calculate?portion=X` - Calculate ingredients

### Ingredients
- `GET /api/ingredients` - Get all ingredients
- `POST /api/ingredients` - Create ingredient
- `PUT /api/ingredients/:id` - Update ingredient
- `DELETE /api/ingredients/:id` - Delete ingredient

## Environment Variables

See `.env.example` for all required environment variables.

## Database

The server uses PostgreSQL. Run `server/database/schema.sql` to create tables.

## File Uploads

Images are stored in `server/uploads/`. For production, consider using:
- Supabase Storage
- Cloudinary
- AWS S3

## Deployment

See [DEPLOYMENT.md](../DEPLOYMENT.md) for deployment instructions.


