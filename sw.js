// Service Worker for Positive Healing Music Website
// PWA and Offline Support

const CACHE_NAME = 'positive-healing-music-v2';
const urlsToCache = [
    '/',
    '/index.html',
    '/blog-post.html',
    '/assets/css/styles.css',
    '/assets/css/blog-post.css',
    '/assets/js/main.js',
    '/assets/js/blog-post.js',
    '/assets/js/performance.js',
    '/assets/images/1.jpg',
    '/manifest.json'
];

// Install event
self.addEventListener('install', function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function(cache) {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
            .catch(function(error) {
                console.log('Cache install failed:', error);
            })
    );
});

// Fetch event
self.addEventListener('fetch', function(event) {
    event.respondWith(
        caches.match(event.request)
            .then(function(response) {
                // Return cached version or fetch from network
                if (response) {
                    return response;
                }
                
                return fetch(event.request).then(function(response) {
                    // Check if we received a valid response
                    if (!response || response.status !== 200 || response.type !== 'basic') {
                        return response;
                    }
                    
                    // Clone the response
                    const responseToCache = response.clone();
                    
                    caches.open(CACHE_NAME)
                        .then(function(cache) {
                            cache.put(event.request, responseToCache);
                        });
                    
                    return response;
                });
            })
            .catch(function() {
                // Return offline page for HTML requests
                if (event.request.headers.get('accept').includes('text/html')) {
                    return caches.match('/offline.html');
                }
            })
    );
});

// Activate event
self.addEventListener('activate', function(event) {
    event.waitUntil(
        caches.keys().then(function(cacheNames) {
            return Promise.all(
                cacheNames.map(function(cacheName) {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// Background sync for form submissions
self.addEventListener('sync', function(event) {
    if (event.tag === 'contact-form-sync') {
        event.waitUntil(syncContactForm());
    }
    if (event.tag === 'newsletter-sync') {
        event.waitUntil(syncNewsletter());
    }
});

function syncContactForm() {
    // Sync pending contact form submissions
    return new Promise(function(resolve) {
        // Implementation for syncing contact forms when online
        console.log('Syncing contact form submissions');
        resolve();
    });
}

function syncNewsletter() {
    // Sync newsletter subscriptions
    return new Promise(function(resolve) {
        // Implementation for syncing newsletter when online
        console.log('Syncing newsletter subscriptions');
        resolve();
    });
}

// Push notifications
self.addEventListener('push', function(event) {
    const options = {
        body: event.data ? event.data.text() : 'Bài viết mới về nhạc chữa lành!',
        icon: '/assets/images/icon-192.png',
        badge: '/assets/images/badge-72.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'explore',
                title: 'Xem bài viết',
                icon: '/assets/images/checkmark.png'
            },
            {
                action: 'close',
                title: 'Đóng',
                icon: '/assets/images/xmark.png'
            }
        ]
    };
    
    event.waitUntil(
        self.registration.showNotification('Positive Healing Music', options)
    );
});

// Notification click
self.addEventListener('notificationclick', function(event) {
    console.log('Notification click received.');
    
    event.notification.close();
    
    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow('/')
        );
    } else if (event.action === 'close') {
        event.notification.close();
    } else {
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// Share target (for PWA share functionality)
self.addEventListener('fetch', function(event) {
    const url = new URL(event.request.url);
    
    if (url.pathname === '/share/' && event.request.method === 'POST') {
        event.respondWith(
            (async () => {
                const formData = await event.request.formData();
                const title = formData.get('title') || '';
                const text = formData.get('text') || '';
                const url = formData.get('url') || '';
                
                // Store shared content for later use
                const sharedData = { title, text, url, timestamp: Date.now() };
                
                // Redirect to main page with shared data
                return Response.redirect('/?shared=' + encodeURIComponent(JSON.stringify(sharedData)), 302);
            })()
        );
    }
});
