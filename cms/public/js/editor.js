// Article Editor

let articleId = null;

document.addEventListener('DOMContentLoaded', () => {
  // Check authentication
  if (!requireAuth()) return;
  
  // Check if editing existing article
  const params = new URLSearchParams(window.location.search);
  articleId = params.get('id');
  
  if (articleId) {
    document.getElementById('pageTitle').textContent = 'Edit Article';
    loadArticle(articleId);
  }
  
  // Setup event listeners
  setupEventListeners();
});

async function loadArticle(id) {
  try {
    const article = await api.getArticle(id);
    
    document.getElementById('articleId').value = article.id;
    document.getElementById('title').value = article.title || '';
    document.getElementById('slug').value = article.slug || '';
    document.getElementById('category').value = article.category || '';
    document.getElementById('readTime').value = article.readTime || '';
    document.getElementById('image').value = article.image || '';
    document.getElementById('excerpt').value = article.excerpt || '';
    document.getElementById('content').value = article.content || '';
    
    // Update preview
    updatePreview();
  } catch (error) {
    alert('Failed to load article: ' + error.message);
    window.location.href = '/';
  }
}

function setupEventListeners() {
  // Title to slug auto-generation
  const titleInput = document.getElementById('title');
  const slugInput = document.getElementById('slug');
  
  titleInput.addEventListener('input', () => {
    if (!articleId) { // Only auto-generate for new articles
      slugInput.value = generateSlug(titleInput.value);
    }
  });
  
  // Live preview
  const contentTextarea = document.getElementById('content');
  contentTextarea.addEventListener('input', updatePreview);
  
  // Toolbar buttons
  document.querySelectorAll('.editor-toolbar button').forEach(btn => {
    btn.addEventListener('click', () => handleToolbarAction(btn.dataset.action));
  });
  
  // Save buttons
  document.getElementById('saveDraft').addEventListener('click', () => saveArticle(false));
  document.getElementById('publish').addEventListener('click', () => saveArticle(true));
  
  // Auto-save draft to localStorage
  contentTextarea.addEventListener('input', debounce(saveDraftToStorage, 2000));
  
  // Load draft from localStorage
  loadDraftFromStorage();
}

function updatePreview() {
  const content = document.getElementById('content').value;
  const preview = document.getElementById('preview');
  
  if (!content.trim()) {
    preview.innerHTML = '<p class="placeholder">Preview will appear here...</p>';
    return;
  }
  
  preview.innerHTML = marked.parse(content);
}

function handleToolbarAction(action) {
  const textarea = document.getElementById('content');
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const text = textarea.value;
  const selected = text.substring(start, end);
  
  let replacement = '';
  let cursorOffset = 0;
  
  switch (action) {
    case 'bold':
      replacement = `**${selected || 'bold text'}**`;
      cursorOffset = selected ? 0 : 2;
      break;
    case 'italic':
      replacement = `*${selected || 'italic text'}*`;
      cursorOffset = selected ? 0 : 1;
      break;
    case 'h2':
      replacement = `## ${selected || 'Heading 2'}`;
      cursorOffset = selected ? 0 : 3;
      break;
    case 'h3':
      replacement = `### ${selected || 'Heading 3'}`;
      cursorOffset = selected ? 0 : 4;
      break;
    case 'link':
      replacement = `[${selected || 'link text'}](url)`;
      cursorOffset = selected ? replacement.length - 4 : 1;
      break;
    case 'image':
      replacement = `![${selected || 'alt text'}](image-url)`;
      cursorOffset = selected ? replacement.length - 1 : 2;
      break;
    case 'code':
      if (selected.includes('\n')) {
        replacement = `\`\`\`\n${selected}\n\`\`\``;
      } else {
        replacement = `\`${selected || 'code'}\``;
      }
      cursorOffset = selected ? 0 : 1;
      break;
    case 'list':
      replacement = selected ? selected.split('\n').map(line => `- ${line}`).join('\n') : '- list item';
      cursorOffset = selected ? 0 : 2;
      break;
  }
  
  textarea.value = text.substring(0, start) + replacement + text.substring(end);
  textarea.focus();
  textarea.selectionStart = textarea.selectionEnd = start + replacement.length - cursorOffset;
  
  updatePreview();
}

async function saveArticle(publish) {
  const form = document.getElementById('articleForm');
  const formData = new FormData(form);
  
  const data = {
    title: formData.get('title'),
    slug: formData.get('slug'),
    category: formData.get('category'),
    readTime: formData.get('readTime'),
    image: formData.get('image'),
    excerpt: formData.get('excerpt'),
    content: formData.get('content'),
    published: publish,
  };
  
  // Validation
  if (!data.title || !data.slug || !data.category) {
    alert('Please fill in all required fields (Title, Slug, Category)');
    return;
  }
  
  try {
    if (articleId) {
      await api.updateArticle(articleId, data);
    } else {
      const result = await api.createArticle(data);
      articleId = result.id;
      // Update URL without reloading
      window.history.replaceState({}, '', `editor.html?id=${articleId}`);
      document.getElementById('pageTitle').textContent = 'Edit Article';
    }
    
    // Clear draft from localStorage
    localStorage.removeItem('article_draft');
    
    alert(publish ? 'Article published!' : 'Draft saved!');
  } catch (error) {
    alert('Failed to save article: ' + error.message);
  }
}

function saveDraftToStorage() {
  if (articleId) return; // Don't save drafts for existing articles
  
  const form = document.getElementById('articleForm');
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  
  localStorage.setItem('article_draft', JSON.stringify(data));
}

function loadDraftFromStorage() {
  if (articleId) return;
  
  const draft = localStorage.getItem('article_draft');
  if (!draft) return;
  
  const data = JSON.parse(draft);
  
  Object.entries(data).forEach(([key, value]) => {
    const input = document.getElementById(key);
    if (input) input.value = value;
  });
  
  updatePreview();
}

function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
