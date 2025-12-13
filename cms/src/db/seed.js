import { db } from './index.js';
import { articles } from './schema.js';

// Seed data from existing articles.js
const seedArticles = [
  {
    title: "Welcome to My Personal Web",
    slug: "welcome-to-my-personal-web",
    category: "General",
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2672&auto=format&fit=crop",
    excerpt: "Welcome to my personal digital garden where I share my journey as a Frontend Developer.",
    content: `## Welcome to My Digital Space!

Hello! I am Hariz Mohamad Reza, and I'm thrilled to welcome you to my personal website. This platform serves as a showcase of my journey, skills, and passion for Frontend Development.

## Why I Built This Site

In the fast-paced world of technology, having a central hub to document my work and growth is essential. I wanted a space that not only displays my portfolio but also reflects my personality and design philosophy. This website is built with love using React, Tailwind CSS, and a touch of creativity.

## What You'll Find Here

- **Portfolio:** A collection of my best projects, highlighting my technical skills and problem-solving abilities.
- **Blog:** Thoughts, tutorials, and insights into the world of web development, from React patterns to CSS tricks.
- **About Me:** A deeper dive into who I am, my background, hobbies, and aspirations.

## Let's Connect!

I am always open to new opportunities, collaborations, or just a friendly chat about tech. Feel free to explore and reach out if you'd like to work together!`,
    published: true,
  }
];

async function seed() {
  console.log('🌱 Seeding database...');
  
  try {
    for (const article of seedArticles) {
      const existing = await db.select().from(articles);
      const found = existing.find(a => a.slug === article.slug);
      
      if (!found) {
        await db.insert(articles).values(article);
        console.log(`✅ Created article: ${article.title}`);
      } else {
        console.log(`⏭️ Article already exists: ${article.title}`);
      }
    }
    
    console.log('🎉 Seeding completed!');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
  
  process.exit(0);
}

seed();
