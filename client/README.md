# BakePro Client

Vue.js 3 frontend for the BakePro recipe management system.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
Create `.env` file:
```env
VITE_API_URL=http://localhost:3001/api
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Features

- ✅ User authentication (Login/Register)
- ✅ Recipe management (CRUD)
- ✅ Ingredient management
- ✅ Portion-based calculation
- ✅ Image upload
- ✅ Print recipes
- ✅ Responsive design

## Project Structure

```
src/
├── components/    # Reusable components
├── views/         # Page views
├── stores/        # Pinia stores
├── services/      # API services
├── router/        # Vue Router
├── utils/         # Utility functions
└── style.css      # Global styles
```

## Environment Variables

- `VITE_API_URL` - Backend API URL

## Deployment

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`

### Netlify
1. Install Netlify CLI: `npm i -g netlify-cli`
2. Run: `netlify deploy --prod`

See [DEPLOYMENT.md](../DEPLOYMENT.md) for detailed instructions.

## Development

The app runs on `http://localhost:5173` by default.

Hot module replacement (HMR) is enabled for fast development.


