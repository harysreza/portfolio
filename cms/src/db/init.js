import 'dotenv/config';
import { createClient } from '@libsql/client';

// Create database tables in Turso
async function initDatabase() {
  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;

  if (!url) {
    console.error('❌ TURSO_DATABASE_URL is not set');
    process.exit(1);
  }

  console.log('📡 Connecting to Turso...');
  
  const client = createClient({
    url,
    authToken,
  });

  console.log('🔨 Creating tables...');

  try {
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

    console.log('✅ Table "articles" created successfully!');
    
    // Verify table exists
    const result = await client.execute('SELECT name FROM sqlite_master WHERE type="table" AND name="articles"');
    if (result.rows.length > 0) {
      console.log('✅ Verified: articles table exists');
    }

  } catch (error) {
    console.error('❌ Failed to create tables:', error.message);
    process.exit(1);
  }

  console.log('🎉 Database initialization complete!');
  process.exit(0);
}

initDatabase();
