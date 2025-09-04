// JavaScript đơn giản cho Positive Healing Music Website

// DOM Elements
const navToggle = document.getElementById('nav-toggle');
const nav = document.querySelector('.nav');
const contactForm = document.getElementById('contact-form');
const blogPostsContainer = document.getElementById('blog-posts');
const loadMoreButton = document.getElementById('load-more-posts');

// Global Variables
let currentPage = 1;
const postsPerPage = 6;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeContactForm();
    loadBlogPosts();
    initializeAnimations();
    // Tạm thời tắt parallax để tránh hero bị dịch ra khỏi khung nhìn gây trắng màn hình
    // initializeParallax();
});

// Navigation
function initializeNavigation() {
    // Mobile menu toggle
    if (navToggle && nav) {
        navToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
    }

    // Close menu when clicking nav links
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', function() {
            nav.classList.remove('active');
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Contact Form
function initializeContactForm() {
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
}

function handleContactFormSubmit(e) {
    e.preventDefault();
    
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Show loading
    submitButton.innerHTML = 'Đang gửi...';
    submitButton.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        showMessage('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất có thể.', 'success');
        contactForm.reset();
        
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 2000);
}

function showMessage(text, type) {
    // Remove existing message
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.textContent = text;
    
    contactForm.appendChild(message);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (message.parentNode) {
            message.remove();
        }
    }, 5000);
}

// Blog Functions
const sampleBlogPosts = [
    {
        id: 1,
        title: "Lợi ích của nhạc meditation trong cuộc sống hàng ngày",
        excerpt: "Khám phá cách nhạc meditation có thể giúp bạn giảm stress, cải thiện tập trung và mang lại cảm giác bình an...",
        image: "assets/images/1.jpg",
        content: "Nhạc meditation giúp cơ thể và tâm trí thư giãn, giảm hormone căng thẳng và cải thiện giấc ngủ. Bạn có thể bắt đầu bằng cách nghe 10-15 phút mỗi ngày...",
        category: "Meditation",
        tags: "meditation, thư giãn, giảm stress",
        date: "2024-01-15",
        author: "Positive Healing Music"
    },
    {
        id: 2,
        title: "Tại sao âm thanh thiên nhiên lại có tác dụng chữa lành?",
        excerpt: "Tìm hiểu về khoa học đằng sau việc âm thanh thiên nhiên như tiếng sóng, tiếng mưa có thể chữa lành tâm hồn...",
        image: "assets/images/1.jpg",
        content: "Âm thanh thiên nhiên kích hoạt phản ứng thư giãn của hệ thần kinh, giúp nhịp tim chậm lại và tâm trí bình yên hơn...",
        category: "Nature",
        tags: "thiên nhiên, healing, water sounds",
        date: "2024-01-10",
        author: "Positive Healing Music"
    },
    {
        id: 3,
        title: "Cách tạo không gian thư giãn hoàn hảo tại nhà",
        excerpt: "Hướng dẫn chi tiết cách bố trí không gian, chọn nhạc và tạo môi trường lý tưởng cho việc thư giãn...",
        image: "assets/images/1.jpg",
        content: "Bạn có thể sử dụng nến thơm, ánh sáng ấm, cây xanh và một playlist nhạc nhẹ để tạo một góc thư giãn tại nhà...",
        category: "Lifestyle",
        tags: "không gian, thư giãn, playlist",
        date: "2024-01-05",
        author: "Positive Healing Music"
    },
    {
        id: 4,
        title: "Yoga và âm nhạc: Sự kết hợp hoàn hảo",
        excerpt: "Khám phá cách kết hợp yoga với nhạc chữa lành để tăng cường hiệu quả tập luyện và thư giãn sâu...",
        image: "assets/images/1.jpg",
        content: "Âm nhạc có thể đồng bộ nhịp thở của bạn trong khi tập yoga, giúp đi sâu hơn vào từng tư thế và duy trì sự tập trung...",
        category: "Yoga",
        tags: "yoga, music, focus",
        date: "2024-01-01",
        author: "Positive Healing Music"
    },
    {
        id: 5,
        title: "Nhạc ngủ: Chìa khóa cho giấc ngủ ngon",
        excerpt: "Tìm hiểu về loại nhạc nào phù hợp nhất cho việc ngủ và cách sử dụng nhạc để cải thiện chất lượng giấc ngủ...",
        image: "assets/images/1.jpg",
        content: "Nhạc có tần số chậm, êm dịu và không có ca từ giúp não bộ thư giãn và dễ chìm vào giấc ngủ...",
        category: "Sleep",
        tags: "ngủ ngon, relax, deep sleep",
        date: "2023-12-28",
        author: "Positive Healing Music"
    },
    {
        id: 6,
        title: "Meditation cho người mới bắt đầu",
        excerpt: "Hướng dẫn từng bước cho những ai muốn bắt đầu hành trình meditation với sự hỗ trợ của âm nhạc...",
        image: "assets/images/1.jpg",
        content: "Hãy bắt đầu bằng những buổi ngắn 5 phút, tập trung vào hơi thở và sử dụng âm nhạc nhẹ để giữ nhịp...",
        category: "Meditation",
        tags: "beginner, breathing, calm",
        date: "2023-12-25",
        author: "Positive Healing Music"
    }
];

function getBlogPosts() {
    const savedPosts = localStorage.getItem('blogPosts');
    if (savedPosts) {
        return JSON.parse(savedPosts);
    }
    return sampleBlogPosts;
}

function saveBlogPosts(posts) {
    localStorage.setItem('blogPosts', JSON.stringify(posts));
}

function loadBlogPosts() {
    const posts = getBlogPosts();
    const startIndex = (currentPage - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    const postsToShow = posts.slice(startIndex, endIndex);
    
    if (postsToShow.length === 0 && currentPage === 1) {
        blogPostsContainer.innerHTML = '<p class="text-center">Chưa có bài viết nào.</p>';
        if (loadMoreButton) loadMoreButton.style.display = 'none';
        return;
    }
    
    postsToShow.forEach(post => {
        const postElement = createBlogPostElement(post);
        blogPostsContainer.appendChild(postElement);
    });
    
    // Hide load more button if no more posts
    if (loadMoreButton) {
        if (endIndex >= posts.length) {
            loadMoreButton.style.display = 'none';
        } else {
            loadMoreButton.addEventListener('click', function() {
                currentPage++;
                loadBlogPosts();
            });
        }
    }
}

function createBlogPostElement(post) {
    const postDiv = document.createElement('div');
    postDiv.className = 'blog-post';
    postDiv.innerHTML = `
        <img src="${post.image}" alt="${post.title}" class="blog-post-image">
        <div class="blog-post-content">
            <h3 class="blog-post-title">${post.title}</h3>
            <p class="blog-post-excerpt">${post.excerpt}</p>
            <div class="blog-post-meta">
                <span class="blog-post-date">${formatDate(post.date)}</span>
                <a href="blog-post.html?id=${post.id}" class="read-more">Đọc thêm</a>
            </div>
        </div>
    `;
    return postDiv;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Optimized Animation Functions
function initializeAnimations() {
    // Intersection Observer cho scroll animations - optimized
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve after animation to improve performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Chỉ animate các phần tử con, KHÔNG áp dụng trực tiếp lên toàn bộ section để tránh trang trắng
    const animatedElements = document.querySelectorAll('.video-card, .blog-post, .features-list li, .contact-form, .section-header, .about-content');

    animatedElements.forEach((el, index) => {
        // Reduced delay for better performance
        el.style.transitionDelay = `${Math.min(index * 0.03, 0.2)}s`;

        // Simplified animation assignment
        if (index % 2 === 0) {
            el.classList.add('fade-in');
        } else {
            el.classList.add('slide-in-left');
        }

        observer.observe(el);
    });

    // Đảm bảo các phần tử đã có sẵn class animation trong HTML không bị ẩn vĩnh viễn
    const preAnnotated = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
    preAnnotated.forEach(el => {
        observer.observe(el);
    });

    // Simplified navigation animation
    setTimeout(() => {
        document.querySelectorAll('.nav a').forEach((link, index) => {
            link.style.opacity = '0';
            link.style.transform = 'translateY(-10px)';
            link.style.transition = 'all 0.3s ease';

            setTimeout(() => {
                link.style.opacity = '1';
                link.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }, 600);
}

// Optimized Parallax Effects - Simplified
function initializeParallax() {
    let ticking = false;
    let lastScrollY = 0;

    function updateParallax() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');

        // Only update if scroll has changed significantly
        if (Math.abs(scrolled - lastScrollY) > 5) {
            if (hero) {
                const rate = scrolled * -0.3; // Reduced parallax intensity
                hero.style.transform = `translateY(${rate}px)`;
            }
            lastScrollY = scrolled;
        }

        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    // Throttle scroll events
    let scrollTimer;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(requestTick, 16); // ~60fps
    });
}

// Thêm hiệu ứng typing cho hero text
function initializeTypingEffect() {
    const heroTitle = document.querySelector('.hero h2');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '2px solid white';
        
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                setTimeout(() => {
                    heroTitle.style.borderRight = 'none';
                }, 1000);
            }
        }
        
        setTimeout(typeWriter, 1500);
    }
}

// Thêm particle effect cho hero
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255,255,255,0.6);
            border-radius: 50%;
            pointer-events: none;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${5 + Math.random() * 10}s linear infinite;
        `;
        hero.appendChild(particle);
    }
}

// Simplified Mouse hover effects - Performance optimized
function initializeMouseEffects() {
    document.querySelectorAll('.btn, .video-card, .blog-post').forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            // Simple scale effect instead of complex 3D transforms
            this.style.transform = 'scale(1.02)';
        });

        element.addEventListener('mouseleave', function(e) {
            this.style.transform = 'scale(1)';
        });
    });
}

// Export functions cho các script khác
window.PositiveHealingMusic = {
    getBlogPosts,
    saveBlogPosts,
    createBlogPostElement,
    formatDate,
    showMessage
};

// Optimized initialization with staggered loading
setTimeout(() => {
    initializeMouseEffects();
}, 800);

setTimeout(() => {
    createParticles();
}, 1500);

// Remove heavy typing effect for better performance
// initializeTypingEffect();