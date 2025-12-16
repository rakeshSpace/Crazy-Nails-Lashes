// Gallery JavaScript for Crazy Nails & Lashes

// Gallery data
const galleryData = [
    {
        id: 1,
        title: "Floral Nail Art",
        description: "Intricate floral design with 3D elements on gel extensions",
        category: "nails",
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "French Tip with Glitter",
        description: "Classic French manicure with glitter gradient and gemstones",
        category: "nails",
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "Volume Eyelash Extensions",
        description: "Full volume eyelash extensions for a dramatic look",
        category: "lashes",
        image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        title: "Marble Nail Design",
        description: "Elegant marble effect with gold foil accents",
        category: "nails",
        image: "https://images.unsplash.com/photo-1574098529590-f5d101f1c48a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        title: "Classic Eyelash Extensions",
        description: "Natural looking classic eyelash extensions",
        category: "lashes",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        title: "Gel Nail Extensions",
        description: "Long gel nail extensions with ombre effect",
        category: "extensions",
        image: "https://images.unsplash.com/photo-1607779093-13d0baa2767b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        title: "Premium Manicure",
        description: "Luxury manicure with cuticle care and hand massage",
        category: "manicure",
        image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        title: "Spa Pedicure",
        description: "Relaxing pedicure with foot scrub and massage",
        category: "pedicure",
        image: "https://images.unsplash.com/photo-1604656853577-8e5dbf9b979a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 9,
        title: "Chrome Nail Finish",
        description: "Metallic chrome finish with mirror-like shine",
        category: "nails",
        image: "https://images.unsplash.com/photo-1607779093-13d0baa2767b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 10,
        title: "Hydra Facial Results",
        description: "Skin after hydra facial treatment - glowing and hydrated",
        category: "facials",
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 11,
        title: "3D Nail Art",
        description: "Intricate 3D nail art with pearls and crystals",
        category: "nails",
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 12,
        title: "Mega Volume Lashes",
        description: "Ultimate volume with ultra-fine lash extensions",
        category: "lashes",
        image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 13,
        title: "Acrylic Nail Extensions",
        description: "Strong acrylic extensions with custom length and shape",
        category: "extensions",
        image: "https://images.unsplash.com/photo-1607779093-13d0baa2767b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 14,
        title: "Fruit Facial Treatment",
        description: "Refreshing fruit facial for glowing skin",
        category: "facials",
        image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 15,
        title: "Deluxe Pedicure",
        description: "Premium pedicure with paraffin wax treatment",
        category: "pedicure",
        image: "https://images.unsplash.com/photo-1604656853577-8e5dbf9b979a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 16,
        title: "Cat Eye Nail Design",
        description: "Magnetic cat eye effect with shifting colors",
        category: "nails",
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
];

// Initialize gallery
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('gallery.html')) {
        loadGallery();
        setupGalleryFilters();
        setupLightbox();
        
        // Check for category parameter in URL
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        if (category) {
            const filterBtn = document.querySelector(`[data-category="${category}"]`);
            if (filterBtn) {
                filterBtn.click();
            }
        }
    }
});

// Load gallery items
function loadGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = '';
    
    galleryData.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = `gallery-item ${item.category}`;
        galleryItem.setAttribute('data-category', item.category);
        galleryItem.setAttribute('data-id', item.id);
        
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="gallery-image">
            <div class="gallery-overlay">
                <span class="gallery-category">${formatGalleryCategory(item.category)}</span>
                <h4>${item.title}</h4>
                <p>${item.description}</p>
            </div>
        `;
        
        galleryGrid.appendChild(galleryItem);
    });
    
    // Add click event to gallery items
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', function() {
            const itemId = parseInt(this.getAttribute('data-id'));
            openLightbox(itemId);
        });
    });
}

// Setup gallery filters
function setupGalleryFilters() {
    const filterButtons = document.querySelectorAll('.gallery-filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            filterGallery(category);
        });
    });
}

// Filter gallery by category
function filterGallery(category) {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (category === 'all') {
        galleryItems.forEach(item => {
            item.style.display = 'block';
        });
    } else {
        galleryItems.forEach(item => {
            if (item.getAttribute('data-category') === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    }
}

// Format category for display
function formatGalleryCategory(category) {
    const categoryMap = {
        'nails': 'Nail Art',
        'extensions': 'Nail Extensions',
        'lashes': 'Eyelash Extensions',
        'manicure': 'Manicure',
        'pedicure': 'Pedicure',
        'facials': 'Facials'
    };
    
    return categoryMap[category] || category;
}

// Setup lightbox functionality
function setupLightbox() {
    // Lightbox elements are already in the HTML
    // We just need to set up the event listeners when an image is clicked
}

// Open lightbox with specific image
function openLightbox(itemId) {
    const item = galleryData.find(i => i.id === itemId);
    if (!item) return;
    
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDescription = document.getElementById('lightbox-description');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxOverlay = document.getElementById('lightbox-overlay');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    
    // Set lightbox content
    lightboxImage.src = item.image;
    lightboxImage.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxDescription.textContent = item.description;
    
    // Store current item ID
    lightbox.setAttribute('data-current-id', itemId);
    
    // Show lightbox
    lightbox.classList.add('active');
    
    // Close lightbox
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxOverlay.addEventListener('click', closeLightbox);
    
    // Navigation
    lightboxPrev.addEventListener('click', showPrevImage);
    lightboxNext.addEventListener('click', showNextImage);
    
    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
}

// Close lightbox
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    
    // Remove event listeners
    document.removeEventListener('keydown', handleKeyboardNavigation);
}

// Show previous image in lightbox
function showPrevImage() {
    const lightbox = document.getElementById('lightbox');
    const currentId = parseInt(lightbox.getAttribute('data-current-id'));
    
    // Filter gallery items by current category
    const category = galleryData.find(item => item.id === currentId)?.category;
    const categoryItems = galleryData.filter(item => item.category === category);
    
    if (categoryItems.length === 0) return;
    
    // Find current item index in category
    const currentIndex = categoryItems.findIndex(item => item.id === currentId);
    
    // Calculate previous index (wrap around)
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : categoryItems.length - 1;
    
    // Open lightbox with previous item
    openLightbox(categoryItems[prevIndex].id);
}

// Show next image in lightbox
function showNextImage() {
    const lightbox = document.getElementById('lightbox');
    const currentId = parseInt(lightbox.getAttribute('data-current-id'));
    
    // Filter gallery items by current category
    const category = galleryData.find(item => item.id === currentId)?.category;
    const categoryItems = galleryData.filter(item => item.category === category);
    
    if (categoryItems.length === 0) return;
    
    // Find current item index in category
    const currentIndex = categoryItems.findIndex(item => item.id === currentId);
    
    // Calculate next index (wrap around)
    const nextIndex = currentIndex < categoryItems.length - 1 ? currentIndex + 1 : 0;
    
    // Open lightbox with next item
    openLightbox(categoryItems[nextIndex].id);
}

// Handle keyboard navigation
function handleKeyboardNavigation(e) {
    const lightbox = document.getElementById('lightbox');
    
    if (!lightbox.classList.contains('active')) return;
    
    switch(e.key) {
        case 'Escape':
            closeLightbox();
            break;
        case 'ArrowLeft':
            showPrevImage();
            break;
        case 'ArrowRight':
            showNextImage();
            break;
    }
}

// Instagram feed placeholder functionality
document.addEventListener('DOMContentLoaded', function() {
    const instagramItems = document.querySelectorAll('.instagram-item');
    
    instagramItems.forEach(item => {
        item.addEventListener('click', function() {
            window.open('https://instagram.com', '_blank');
        });
    });
});