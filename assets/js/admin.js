// Admin JavaScript đơn giản

// Global variables
let currentEditingId = null;
let allPosts = [];

// DOM Elements
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');
const blogForm = document.getElementById('blog-form');
const previewBtn = document.getElementById('preview-btn');
const previewModal = document.getElementById('preview-modal');
const postsListContainer = document.getElementById('posts-list');
const searchInput = document.getElementById('search-posts');
const messageContainer = document.getElementById('message-container');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    initializeForms();
    initializeModals();
    loadPostsList();
    initializeSearch();
});

// Tabs
function initializeTabs() {
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            switchTab(tabName);
        });
    });
}

function switchTab(tabName) {
    // Update buttons
    tabButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    // Update content
    tabContents.forEach(content => content.classList.remove('active'));
    document.getElementById(`${tabName}-tab`).classList.add('active');
    
    // Load posts when switching to manage tab
    if (tabName === 'manage') {
        loadPostsList();
    }
}

// Forms
function initializeForms() {
    if (blogForm) {
        blogForm.addEventListener('submit', handleBlogFormSubmit);
    }
    
    if (previewBtn) {
        previewBtn.addEventListener('click', showPreview);
    }
}

function handleBlogFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(blogForm);
    const postData = {
        id: currentEditingId || Date.now(),
        title: formData.get('title'),
        excerpt: formData.get('excerpt'),
        content: formData.get('content'),
        image: formData.get('image') || `https://via.placeholder.com/300x200/4CAF50/white?text=${encodeURIComponent(formData.get('title'))}`,
        author: 'Positive Healing Music',
        tags: formData.get('tags'),
        category: formData.get('category'),
        date: new Date().toISOString().split('T')[0],
        status: 'published'
    };
    
    // Validate
    if (!postData.title || !postData.excerpt || !postData.content) {
        showAdminMessage('Vui lòng điền đầy đủ các trường bắt buộc!', 'error');
        return;
    }
    
    const submitBtn = blogForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Show loading
    submitBtn.textContent = 'Đang lưu...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        try {
            savePost(postData);
            showAdminMessage('Bài viết đã được lưu thành công!', 'success');
            
            // Reset form
            blogForm.reset();
            currentEditingId = null;
            submitBtn.textContent = 'Xuất Bản Bài Viết';
            
            // Refresh list
            loadPostsList();
            
        } catch (error) {
            showAdminMessage('Có lỗi xảy ra khi lưu bài viết!', 'error');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }, 1000);
}

function savePost(postData) {
    const posts = window.PositiveHealingMusic.getBlogPosts();
    
    if (currentEditingId) {
        const index = posts.findIndex(p => p.id === currentEditingId);
        if (index !== -1) {
            posts[index] = postData;
        }
    } else {
        posts.unshift(postData);
    }
    
    window.PositiveHealingMusic.saveBlogPosts(posts);
}

// Preview
function showPreview() {
    const title = document.getElementById('post-title').value;
    const excerpt = document.getElementById('post-excerpt').value;
    const content = document.getElementById('post-content').value;
    const image = document.getElementById('post-image').value || `https://via.placeholder.com/300x200/4CAF50/white?text=${encodeURIComponent(title)}`;
    
    if (!title || !excerpt || !content) {
        showAdminMessage('Vui lòng điền đầy đủ thông tin để xem trước!', 'error');
        return;
    }
    
    const previewContent = document.getElementById('preview-content');
    previewContent.innerHTML = `
        <div class="blog-post-preview">
            <img src="${image}" alt="${title}" style="max-width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;">
            <h1>${title}</h1>
            <div class="post-meta">
                <span>Tác giả: Positive Healing Music</span> | 
                <span>Ngày: ${new Date().toLocaleDateString('vi-VN')}</span>
            </div>
            <div style="font-style: italic; color: #666; margin: 2rem 0; padding: 1rem; background: #f5f5f5; border-radius: 5px;">
                ${excerpt}
            </div>
            <div style="line-height: 1.6;">
                ${content.replace(/\n/g, '<br>')}
            </div>
        </div>
    `;
    
    showModal('preview-modal');
}

// Modal
function initializeModals() {
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-close')) {
            closeAllModals();
        }
        if (e.target.classList.contains('modal')) {
            closeAllModals();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    document.body.style.overflow = 'auto';
}

// Posts Management
function loadPostsList() {
    const posts = window.PositiveHealingMusic.getBlogPosts();
    allPosts = posts;
    displayPosts(posts);
}

function displayPosts(posts) {
    if (!postsListContainer) return;
    
    if (posts.length === 0) {
        postsListContainer.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: #666;">
                Chưa có bài viết nào. <a href="#" onclick="switchTab('create')">Tạo bài viết đầu tiên</a>
            </div>
        `;
        return;
    }
    
    postsListContainer.innerHTML = posts.map(post => `
        <div class="post-item">
            <div class="post-info">
                <h3>${post.title}</h3>
                <p>${post.excerpt}</p>
                <div class="post-meta">
                    ${window.PositiveHealingMusic.formatDate(post.date)} | ${post.category || 'Chưa phân loại'}
                </div>
            </div>
            <div class="post-actions">
                <button class="action-btn view" onclick="viewPost(${post.id})">👁️ Xem</button>
                <button class="action-btn edit" onclick="editPost(${post.id})">✏️ Sửa</button>
                <button class="action-btn delete" onclick="deletePost(${post.id})">🗑️ Xóa</button>
            </div>
        </div>
    `).join('');
}

// Post Actions
function viewPost(postId) {
    const posts = window.PositiveHealingMusic.getBlogPosts();
    const post = posts.find(p => p.id === postId);
    
    if (!post) {
        showAdminMessage('Không tìm thấy bài viết!', 'error');
        return;
    }
    
    const previewContent = document.getElementById('preview-content');
    previewContent.innerHTML = `
        <div class="blog-post-preview">
            <img src="${post.image}" alt="${post.title}" style="max-width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;">
            <h1>${post.title}</h1>
            <div class="post-meta">
                <span>Tác giả: ${post.author}</span> | 
                <span>Ngày: ${window.PositiveHealingMusic.formatDate(post.date)}</span> |
                <span>Danh mục: ${post.category}</span>
            </div>
            <div style="font-style: italic; color: #666; margin: 2rem 0; padding: 1rem; background: #f5f5f5; border-radius: 5px;">
                ${post.excerpt}
            </div>
            <div style="line-height: 1.6;">
                ${post.content.replace(/\n/g, '<br>')}
            </div>
            ${post.tags ? `<div style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #eee;">
                <strong>Tags:</strong> ${post.tags}
            </div>` : ''}
        </div>
    `;
    
    showModal('preview-modal');
}

function editPost(postId) {
    const posts = window.PositiveHealingMusic.getBlogPosts();
    const post = posts.find(p => p.id === postId);
    
    if (!post) {
        showAdminMessage('Không tìm thấy bài viết!', 'error');
        return;
    }
    
    // Switch to create tab
    switchTab('create');
    
    // Fill form
    document.getElementById('post-title').value = post.title;
    document.getElementById('post-excerpt').value = post.excerpt;
    document.getElementById('post-image').value = post.image;
    document.getElementById('post-tags').value = post.tags || '';
    document.getElementById('post-category').value = post.category || '';
    document.getElementById('post-content').value = post.content;
    
    // Set editing mode
    currentEditingId = postId;
    
    // Update button
    const submitBtn = blogForm.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Cập Nhật Bài Viết';
    
    showAdminMessage('Đang chỉnh sửa bài viết.', 'info');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deletePost(postId) {
    if (!confirm('Bạn có chắc chắn muốn xóa bài viết này?')) {
        return;
    }
    
    try {
        const posts = window.PositiveHealingMusic.getBlogPosts();
        const filteredPosts = posts.filter(p => p.id !== postId);
        window.PositiveHealingMusic.saveBlogPosts(filteredPosts);
        
        showAdminMessage('Bài viết đã được xóa!', 'success');
        loadPostsList();
        
    } catch (error) {
        showAdminMessage('Có lỗi xảy ra khi xóa bài viết!', 'error');
    }
}

// Search
function initializeSearch() {
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase().trim();
            
            if (query === '') {
                displayPosts(allPosts);
                return;
            }
            
            const filteredPosts = allPosts.filter(post => 
                post.title.toLowerCase().includes(query) ||
                post.excerpt.toLowerCase().includes(query) ||
                post.content.toLowerCase().includes(query) ||
                (post.tags && post.tags.toLowerCase().includes(query))
            );
            
            displayPosts(filteredPosts);
        });
    }
}

// Messages
function showAdminMessage(text, type = 'info') {
    const messageId = 'msg-' + Date.now();
    const message = document.createElement('div');
    message.id = messageId;
    message.className = `admin-message ${type}`;
    
    const titles = {
        'success': 'Thành công!',
        'error': 'Lỗi!',
        'info': 'Thông tin'
    };
    
    message.innerHTML = `
        <div class="admin-message-content">
            <div class="admin-message-title">${titles[type]}</div>
            <div class="admin-message-text">${text}</div>
        </div>
    `;
    
    messageContainer.appendChild(message);
    
    // Auto remove
    setTimeout(() => {
        const msgElement = document.getElementById(messageId);
        if (msgElement && msgElement.parentNode) {
            msgElement.remove();
        }
    }, 5000);
}

// Global functions
window.viewPost = viewPost;
window.editPost = editPost;
window.deletePost = deletePost;
window.switchTab = switchTab;