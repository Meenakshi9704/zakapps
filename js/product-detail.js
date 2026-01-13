// Product detail page functionality
const products = [
    { id: 1, name: 'OKAZU Lovers Set (230ml/12 jars)', price: 135.00, originalPrice: 167.88, rating: 5, reviews: 32, packType: 'multi', images: ['https://via.placeholder.com/600x600?text=Product+1', 'https://via.placeholder.com/600x600?text=Product+1+Detail', 'https://via.placeholder.com/600x600?text=Product+1+Close'], description: 'Your new cooking BFF! You can add this to virtually everything. Try it on rice, on meat or tofu, in your burger, ramen and pretty much anything. These award winning products will have your taste buds lingering for more...and potentially create an addiction.', category: 'chili-oil' },
    { id: 2, name: 'Product Beta', price: 39.99, originalPrice: 49.99, rating: 4, reviews: 15, packType: 'multi', images: ['https://via.placeholder.com/600x600?text=Product+2'], description: 'A versatile product that comes in multiple packs. Great value for money.', category: 'miso-soup' },
    { id: 3, name: 'Product Gamma', price: 49.99, rating: 5, reviews: 28, packType: 'single', images: ['https://via.placeholder.com/600x600?text=Product+3'], description: 'Premium quality product with top-notch features. Highly recommended.', category: 'matcha' },
    { id: 4, name: 'Product Delta', price: 19.99, rating: 3, reviews: 8, packType: 'multi', images: ['https://via.placeholder.com/600x600?text=Product+4'], description: 'An affordable option that delivers good performance for its price.', category: 'coffee' },
    { id: 5, name: 'Product Epsilon', price: 59.99, rating: 4, reviews: 22, packType: 'single', images: ['https://via.placeholder.com/600x600?text=Product+5'], description: 'A premium product with advanced features and excellent build quality.', category: 'chili-oil' },
    { id: 6, name: 'Product Zeta', price: 34.99, rating: 5, reviews: 45, packType: 'multi', images: ['https://via.placeholder.com/600x600?text=Product+6'], description: 'Top-rated product with outstanding performance and reliability.', category: 'miso-soup' },
    { id: 7, name: 'Product Eta', price: 24.99, rating: 2, reviews: 5, packType: 'single', images: ['https://via.placeholder.com/600x600?text=Product+7'], description: 'A basic product suitable for simple needs and budget-conscious buyers.', category: 'matcha' },
    { id: 8, name: 'Product Theta', price: 44.99, rating: 4, reviews: 18, packType: 'multi', images: ['https://via.placeholder.com/600x600?text=Product+8'], description: 'Well-designed product with good features and multi-pack availability.', category: 'coffee' },
    { id: 9, name: 'Product Iota', price: 54.99, rating: 5, reviews: 35, packType: 'single', images: ['https://via.placeholder.com/600x600?text=Product+9'], description: 'Exceptional product with premium features and excellent customer satisfaction.', category: 'chili-oil' },
    { id: 10, name: 'Product Kappa', price: 14.99, rating: 3, reviews: 12, packType: 'multi', images: ['https://via.placeholder.com/600x600?text=Product+10'], description: 'Budget-friendly option that offers decent quality for everyday use.', category: 'miso-soup' }
];

// Get product ID from URL
function getProductId() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('id'), 10);
}

// Render product detail
function renderProductDetail() {
    const productId = getProductId();
    const product = products.find(p => p.id === productId);
    const productDetail = document.getElementById('product-detail');
    const breadcrumbProduct = document.getElementById('breadcrumb-product');
    const tabDescriptionText = document.getElementById('tab-description-text');

    if (!product || !productDetail) {
        productDetail.innerHTML = '<p>Product not found.</p>';
        return;
    }

    // Update breadcrumb
    if (breadcrumbProduct) {
        breadcrumbProduct.textContent = product.name;
    }

    // Update tab description
    if (tabDescriptionText) {
        tabDescriptionText.textContent = product.description;
    }

    const stars = '★'.repeat(product.rating) + '☆'.repeat(5 - product.rating);
    const reviewsCount = product.reviews || 0;
    
    // Create image gallery
    const mainImage = product.images[0];
    const thumbnails = product.images.map((img, idx) => 
        `<img src="${img}" alt="${product.name} ${idx + 1}" class="thumbnail ${idx === 0 ? 'active' : ''}" data-index="${idx}">`
    ).join('');

    // Price display
    let priceHtml = `<p class="price">$${product.price.toFixed(2)}</p>`;
    if (product.originalPrice) {
        priceHtml = `
            <p class="price">$${product.price.toFixed(2)} <span class="original-price">$${product.originalPrice.toFixed(2)}</span></p>
        `;
    }

    productDetail.innerHTML = `
        <div class="product-gallery">
            <div class="main-image-container">
                <img src="${mainImage}" alt="${product.name}" class="product-detail-image" id="main-image">
                <button class="gallery-nav prev" id="prev-btn">‹</button>
                <button class="gallery-nav next" id="next-btn">›</button>
            </div>
            <div class="thumbnail-container">
                ${thumbnails}
            </div>
        </div>
        <div class="product-detail-info">
            <h2>${product.name}</h2>
            ${priceHtml}
            <div class="rating-section">
                <span class="rating">${stars}</span>
                <span class="reviews-count">${reviewsCount} Reviews</span>
            </div>
            <p class="description">${product.description}</p>
            <div class="product-actions">
                <button class="btn btn-outline" id="add-to-cart-btn">ADD TO CART</button>
                <button class="btn btn-black" id="buy-now-btn">Buy Now</button>
            </div>
            <div class="wishlist-section">
                <span class="wishlist-icon">❤</span>
                <span class="wishlist-text">WISHLIST</span>
            </div>
            <div class="share-section">
                <span class="share-label">SHARE:</span>
                <div class="share-icons">
                    <a href="#" class="share-icon" title="Facebook">f</a>
                    <a href="#" class="share-icon" title="Twitter">t</a>
                    <a href="#" class="share-icon" title="Pinterest">p</a>
                </div>
            </div>
        </div>
    `;

    // Image gallery functionality
    let currentImageIndex = 0;
    const mainImageEl = document.getElementById('main-image');
    const thumbnailsEl = document.querySelectorAll('.thumbnail');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    function updateMainImage(index) {
        if (mainImageEl && product.images[index]) {
            mainImageEl.src = product.images[index];
            thumbnailsEl.forEach((thumb, idx) => {
                thumb.classList.toggle('active', idx === index);
            });
            currentImageIndex = index;
        }
    }

    thumbnailsEl.forEach((thumb, idx) => {
        thumb.addEventListener('click', () => updateMainImage(idx));
    });

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const newIndex = currentImageIndex > 0 ? currentImageIndex - 1 : product.images.length - 1;
            updateMainImage(newIndex);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const newIndex = currentImageIndex < product.images.length - 1 ? currentImageIndex + 1 : 0;
            updateMainImage(newIndex);
        });
    }

    // Add to cart button
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            if (typeof incrementCart === 'function') {
                incrementCart();
            }
        });
    }

    // Buy now button
    const buyNowBtn = document.getElementById('buy-now-btn');
    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', function() {
            window.location.href = 'order-placed.html';
        });
    }

    // Tab functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            
            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(`tab-${tabName}`).classList.add('active');
        });
    });
}

// Initialize page
document.addEventListener('DOMContentLoaded', renderProductDetail);
