// Dashboard - Articles List

document.addEventListener('DOMContentLoaded', () => {
  // Check authentication
  if (!requireAuth()) return;
  
  loadArticles();
});

async function loadArticles() {
  const container = document.getElementById('articlesList');
  
  try {
    const articles = await api.getArticles();
    
    if (articles.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p>No articles yet. Create your first article!</p>
          <a href="editor.html" class="btn btn-primary">+ New Article</a>
        </div>
      `;
      return;
    }
    
    container.innerHTML = articles.map(article => `
      <div class="article-card">
        <img 
          src="${article.image || 'https://via.placeholder.com/160x100?text=No+Image'}" 
          alt="${article.title}" 
          class="article-image"
        >
        <div class="article-info">
          <div class="article-meta">
            <span class="article-category">${article.category}</span>
            <span>${formatDate(article.createdAt)}</span>
            <span>${article.readTime || 'N/A'}</span>
            <span class="status-badge ${article.published ? 'status-published' : 'status-draft'}">
              ${article.published ? 'Published' : 'Draft'}
            </span>
          </div>
          <h3 class="article-title">${article.title}</h3>
          <p class="article-excerpt">${article.excerpt || 'No excerpt available.'}</p>
        </div>
        <div class="article-actions">
          <a href="editor.html?id=${article.id}" class="btn btn-secondary btn-sm">Edit</a>
          <button onclick="deleteArticle(${article.id})" class="btn btn-danger btn-sm">Delete</button>
        </div>
      </div>
    `).join('');
    
  } catch (error) {
    container.innerHTML = `
      <div class="empty-state">
        <p>Failed to load articles: ${error.message}</p>
      </div>
    `;
  }
}

async function deleteArticle(id) {
  if (!confirm('Are you sure you want to delete this article?')) return;
  
  try {
    await api.deleteArticle(id);
    loadArticles();
  } catch (error) {
    alert('Failed to delete article: ' + error.message);
  }
}
