# Blog CMS

Backend CMS for managing blog content, built with Express.js, Drizzle ORM, and SQLite/Turso.

## Quick Start (Local Development)

```bash
npm install
npm run seed   # Seed initial data
npm run dev    # Start development server
```

Access admin panel at: http://localhost:3001

## Deployment to Render

### 1. Create Turso Database

1. Sign up at [turso.tech](https://turso.tech)
2. Create a new database
3. Get your database URL and auth token

### 2. Deploy to Render

1. Connect your GitHub repo
2. Set environment variables:
   - `TURSO_DATABASE_URL`: Your Turso database URL
   - `TURSO_AUTH_TOKEN`: Your Turso auth token
   - `CORS_ORIGINS`: Your Vercel frontend URL (e.g., https://your-site.vercel.app)
   - `PORT`: 3001 (optional, Render sets this automatically)

3. Build command: `npm install`
4. Start command: `npm start`

### 3. Seed Production Database

After deployment, run the seed script to add initial data:
```bash
TURSO_DATABASE_URL=your-url TURSO_AUTH_TOKEN=your-token npm run seed
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/articles` | GET | Published articles |
| `/api/articles/:slug` | GET | Single article |
| `/api/admin/articles` | GET/POST | All articles / Create |
| `/api/admin/articles/:id` | PUT/DELETE | Update / Delete |
