import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import articlesRouter from './routes/articles.js';
import authRouter from './routes/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// CORS configuration
const corsOrigins = process.env.CORS_ORIGINS 
  ? process.env.CORS_ORIGINS.split(',').map(origin => origin.trim())
  : ['http://localhost:5173', 'http://localhost:3001'];

app.use(cors({
  origin: corsOrigins,
  credentials: true,
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files for admin panel
app.use(express.static(join(__dirname, '../public')));

// API Routes
app.use('/api/auth', authRouter);
app.use('/api', articlesRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 CMS Server running on port ${PORT}`);
  console.log(`📝 Admin panel: http://localhost:${PORT}/`);
  console.log(`🔌 API: http://localhost:${PORT}/api`);
  console.log(`🌐 CORS origins: ${corsOrigins.join(', ')}`);
});


