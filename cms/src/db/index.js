import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import * as schema from './schema.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import 'dotenv/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let db;

// Check if using Turso (production) or local SQLite (development)
if (process.env.TURSO_DATABASE_URL) {
  // Production: Use Turso cloud database
  console.log('📡 Connecting to Turso cloud database...');
  const client = createClient({
    url: process.env.TURSO_DATABASE_URL,
    authToken: process.env.TURSO_AUTH_TOKEN,
  });
  db = drizzle(client, { schema });
} else {
  // Development: Use local SQLite file
  console.log('💾 Using local SQLite database...');
  
  // Ensure data directory exists
  const dataDir = join(__dirname, '../../data');
  if (!existsSync(dataDir)) {
    mkdirSync(dataDir, { recursive: true });
  }
  
  const dbPath = join(dataDir, 'blog.db');
  const client = createClient({
    url: `file:${dbPath}`,
  });
  db = drizzle(client, { schema });
}

// Initialize tables
const initDb = async () => {
  try {
    const client = createClient({
      url: process.env.TURSO_DATABASE_URL || `file:${join(__dirname, '../../data/blog.db')}`,
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
    
    await client.execute(`
      CREATE TABLE IF NOT EXISTS articles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        slug TEXT UNIQUE NOT NULL,
        category TEXT NOT NULL,
        excerpt TEXT,
        content TEXT,
        image TEXT,
        read_time TEXT,
        published INTEGER DEFAULT 0,
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now'))
      )
    `);
    console.log('✅ Database initialized');
  } catch (error) {
    console.error('❌ Database initialization error:', error.message);
  }
};

initDb();

export { db };
export default db;

