import { Router } from 'express';
import { db } from '../db/index.js';
import { articles } from '../db/schema.js';
import { eq, desc } from 'drizzle-orm';
import { marked } from 'marked';
import { authMiddleware } from '../middleware/auth.js';

// Configure marked options for proper list rendering
marked.setOptions({
  breaks: true,
  gfm: true,
});

const router = Router();

// GET all published articles (public)
router.get('/articles', async (req, res) => {
  try {
    const result = await db.select().from(articles)
      .where(eq(articles.published, true))
      .orderBy(desc(articles.createdAt));
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single article by slug (public)
router.get('/articles/:slug', async (req, res) => {
  try {
    const result = await db.select().from(articles).where(eq(articles.slug, req.params.slug));
    if (result.length === 0) {
      return res.status(404).json({ error: 'Article not found' });
    }
    
    const article = result[0];
    // Convert markdown to HTML
    article.contentHtml = marked(article.content || '');
    res.json(article);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET all articles (admin)
router.get('/admin/articles', async (req, res) => {
  try {
    const result = await db.select().from(articles)
      .orderBy(desc(articles.createdAt));
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single article by id (admin)
router.get('/admin/articles/:id', async (req, res) => {
  try {
    const result = await db.select().from(articles).where(eq(articles.id, parseInt(req.params.id)));
    if (result.length === 0) {
      return res.status(404).json({ error: 'Article not found' });
    }
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create new article (protected)
router.post('/admin/articles', authMiddleware, async (req, res) => {
  try {
    const { title, slug, category, excerpt, content, image, readTime, published } = req.body;
    
    const result = await db.insert(articles).values({
      title,
      slug,
      category,
      excerpt,
      content,
      image,
      readTime,
      published: published || false,
    }).returning();
    
    res.status(201).json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update article (protected)
router.put('/admin/articles/:id', authMiddleware, async (req, res) => {
  try {
    const { title, slug, category, excerpt, content, image, readTime, published } = req.body;
    
    const result = await db.update(articles)
      .set({
        title,
        slug,
        category,
        excerpt,
        content,
        image,
        readTime,
        published,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(articles.id, parseInt(req.params.id)))
      .returning();
    
    if (result.length === 0) {
      return res.status(404).json({ error: 'Article not found' });
    }
    
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE article (protected)
router.delete('/admin/articles/:id', authMiddleware, async (req, res) => {
  try {
    const result = await db.delete(articles)
      .where(eq(articles.id, parseInt(req.params.id)))
      .returning();
    
    if (result.length === 0) {
      return res.status(404).json({ error: 'Article not found' });
    }
    
    res.json({ message: 'Article deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
