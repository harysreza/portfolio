// API Helper Functions
const API_BASE = '/api';

// Get auth token from localStorage
function getAuthToken() {
  return localStorage.getItem('cms_token');
}

// Check if user is logged in
function isLoggedIn() {
  return !!getAuthToken();
}

// Logout function
function logout() {
  localStorage.removeItem('cms_token');
  localStorage.removeItem('cms_user');
  window.location.href = '/login.html';
}

// Redirect to login if not authenticated
function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = '/login.html';
    return false;
  }
  return true;
}

// Get auth headers
function getAuthHeaders() {
  const token = getAuthToken();
  return token ? { 'Authorization': `Bearer ${token}` } : {};
}

const api = {
  // Get all articles (admin)
  async getArticles() {
    const res = await fetch(`${API_BASE}/admin/articles`, {
      headers: getAuthHeaders(),
    });
    if (!res.ok) throw new Error('Failed to fetch articles');
    return res.json();
  },

  // Get single article by ID
  async getArticle(id) {
    const res = await fetch(`${API_BASE}/admin/articles/${id}`, {
      headers: getAuthHeaders(),
    });
    if (!res.ok) throw new Error('Failed to fetch article');
    return res.json();
  },

  // Create new article
  async createArticle(data) {
    const res = await fetch(`${API_BASE}/admin/articles`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify(data),
    });
    if (res.status === 401) {
      logout();
      throw new Error('Session expired. Please login again.');
    }
    if (!res.ok) throw new Error('Failed to create article');
    return res.json();
  },

  // Update article
  async updateArticle(id, data) {
    const res = await fetch(`${API_BASE}/admin/articles/${id}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify(data),
    });
    if (res.status === 401) {
      logout();
      throw new Error('Session expired. Please login again.');
    }
    if (!res.ok) throw new Error('Failed to update article');
    return res.json();
  },

  // Delete article
  async deleteArticle(id) {
    const res = await fetch(`${API_BASE}/admin/articles/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    if (res.status === 401) {
      logout();
      throw new Error('Session expired. Please login again.');
    }
    if (!res.ok) throw new Error('Failed to delete article');
    return res.json();
  },
};

// Utility: Generate slug from title
function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Utility: Format date
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

