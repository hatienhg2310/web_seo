// Blog Post JavaScript đơn giản

// DOM Elements
const loadingElement = document.getElementById('loading');
const blogContent = document.getElementById('blog-content');
const postNotFound = document.getElementById('post-not-found');
const relatedPostsContainer = document.getElementById('related-posts');

// Current post data
let currentPost = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadBlogPost();
    initializeNavigation();
});

// Load blog post
function loadBlogPost() {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');
    
    if (!postId) {
        showPostNotFound();
        return;
    }
    
    // Get posts
    const posts = window.PositiveHealingMusic.getBlogPosts();
    const post = posts.find(p => p.id == postId);
    
    if (!post) {
        showPostNotFound();
        return;
    }
    
    currentPost = post;
    displayBlogPost(post);
    loadRelatedPosts(post, posts);
    updateSEOTags(post);
}

// Display blog post
function displayBlogPost(post) {
    loadingElement.style.display = 'none';
    blogContent.style.display = 'block';
    
    // Category badge
    const categoryBadge = post.category ? `<span class="post-category">${post.category}</span>` : '';
    
    // Tags
    const tagsHTML = post.tags ? `
        <div class="post-tags">
            <h4>Tags:</h4>
            <div class="tags-list">
                ${post.tags.split(',').map(tag => 
                    `<a href="#" class="tag" onclick="searchByTag('${tag.trim()}')">${tag.trim()}</a>`
                ).join('')}
            </div>
        </div>
    ` : '';
    
    // Format date
    const formattedDate = window.PositiveHealingMusic.formatDate(post.date || new Date().toISOString());
    
    blogContent.innerHTML = `
        <article class="post-content">
            <div class="post-header">
                <img src="${post.image || 'assets/images/1.jpg'}" alt="${post.title}" class="post-featured-image">
                ${categoryBadge}
                <h1 class="post-title">${post.title}</h1>
                <div class="post-meta">
                    👤 ${post.author || 'Positive Healing Music'} | 📅 ${formattedDate} | ⏱️ ${estimateReadingTime(post.content || post.excerpt || '')} phút đọc
                </div>
            </div>
            
            <div class="post-excerpt">
                ${post.excerpt || ''}
            </div>
            
            <div class="post-body">
                ${(post.content || '').replace(/\n/g, '<br>')}
            </div>
            
            ${tagsHTML}
        </article>
    `;
}

// Show post not found
function showPostNotFound() {
    loadingElement.style.display = 'none';
    postNotFound.style.display = 'block';
    document.title = 'Bài Viết Không Tồn Tại - Positive Healing Music';
}

// Load related posts
function loadRelatedPosts(currentPost, allPosts) {
    const otherPosts = allPosts.filter(p => p.id !== currentPost.id);
    const relatedPosts = otherPosts
        .sort((a, b) => {
            const aCategoryMatch = a.category === currentPost.category ? 1 : 0;
            const bCategoryMatch = b.category === currentPost.category ? 1 : 0;
            
            if (aCategoryMatch !== bCategoryMatch) {
                return bCategoryMatch - aCategoryMatch;
            }
            
            return new Date(b.date) - new Date(a.date);
        })
        .slice(0, 4);
    
    if (relatedPosts.length === 0) {
        relatedPostsContainer.innerHTML = '<p>Chưa có bài viết liên quan.</p>';
        return;
    }
    
    relatedPostsContainer.innerHTML = relatedPosts.map(post => `
        <a href="blog-post.html?id=${post.id}" class="related-post">
            <h4>${post.title}</h4>
            <div class="related-post-date">${window.PositiveHealingMusic.formatDate(post.date)}</div>
        </a>
    `).join('');
}

// Estimate reading time
function estimateReadingTime(content) {
    const wordsPerMinute = 200;
    const textContent = content.replace(/<[^>]*>/g, '');
    const wordCount = textContent.split(/\s+/).length;
    const readingTime = Math.ceil(wordCount / wordsPerMinute);
    return Math.max(1, readingTime);
}

// Update SEO tags
function updateSEOTags(post) {
    document.title = `${post.title} - Positive Healing Music`;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
        metaDescription.content = post.excerpt.substring(0, 160);
    }
}

// Social sharing
function shareOnFacebook() {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(currentPost ? currentPost.title : document.title);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&t=${title}`, '_blank', 'width=600,height=400');
}

function shareOnTwitter() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(currentPost ? currentPost.title : document.title);
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}&hashtags=PositiveHealingMusic,Meditation`, '_blank', 'width=600,height=400');
}

function copyLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Đã copy link bài viết!');
    }).catch(() => {
        // Fallback cho browser cũ
        const textArea = document.createElement('textarea');
        textArea.value = window.location.href;
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            document.execCommand('copy');
            alert('Đã copy link bài viết!');
        } catch (err) {
            alert('Không thể copy link. Vui lòng copy thủ công.');
        }
        
        document.body.removeChild(textArea);
    });
}

// Search by tag
function searchByTag(tag) {
    window.location.href = `index.html#blog?tag=${encodeURIComponent(tag)}`;
}

// Navigation
function initializeNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const nav = document.querySelector('.nav');
    
    if (navToggle && nav) {
        navToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
        
        document.querySelectorAll('.nav a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
            });
        });
    }
}

// Global functions
window.shareOnFacebook = shareOnFacebook;
window.shareOnTwitter = shareOnTwitter;
window.copyLink = copyLink;
window.searchByTag = searchByTag;