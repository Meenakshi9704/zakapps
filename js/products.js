// Dummy product data
const products = [
    { id: 1, name: 'OKAZU Lovers Set', price: 135.00, rating: 5, packType: 'multi', category: 'chili-oil', image: 'https://via.placeholder.com/300x300?text=OKAZU+Set' },
    { id: 2, name: 'MISO SOUP Original', price: 39.99, rating: 4, packType: 'single', category: 'miso-soup', image: 'https://via.placeholder.com/300x300?text=MISO+SOUP' },
    { id: 3, name: 'ABO MAT CHA', price: 49.99, rating: 5, packType: 'single', category: 'matcha', image: 'https://via.placeholder.com/300x300?text=MAT+CHA' },
    { id: 4, name: 'Premium Coffee', price: 19.99, rating: 3, packType: 'multi', category: 'coffee', image: 'https://via.placeholder.com/300x300?text=Coffee' },
    { id: 5, name: 'OKAZU Chili Miso', price: 59.99, rating: 4, packType: 'single', category: 'chili-oil', image: 'https://via.placeholder.com/300x300?text=Chili+Miso' },
    { id: 6, name: 'MISO SOUP Variety', price: 34.99, rating: 5, packType: 'multi', category: 'miso-soup', image: 'https://via.placeholder.com/300x300?text=MISO+Variety' },
    { id: 7, name: 'Matcha Premium', price: 24.99, rating: 2, packType: 'single', category: 'matcha', image: 'https://via.placeholder.com/300x300?text=Matcha' },
    { id: 8, name: 'Coffee Blend', price: 44.99, rating: 4, packType: 'multi', category: 'coffee', image: 'https://via.placeholder.com/300x300?text=Coffee+Blend' },
    { id: 9, name: 'OKAZU Spicy', price: 54.99, rating: 5, packType: 'single', category: 'chili-oil', image: 'https://via.placeholder.com/300x300?text=OKAZU+Spicy' },
    { id: 10, name: 'MISO SOUP Classic', price: 14.99, rating: 3, packType: 'multi', category: 'miso-soup', image: 'https://via.placeholder.com/300x300?text=MISO+Classic' },
    { id: 11, name: 'OKAZU Original', price: 29.99, rating: 5, packType: 'single', category: 'chili-oil', image: 'https://via.placeholder.com/300x300?text=OKAZU+Original' },
    { id: 12, name: 'MISO SOUP Deluxe', price: 49.99, rating: 4, packType: 'multi', category: 'miso-soup', image: 'https://via.placeholder.com/300x300?text=MISO+Deluxe' },
    { id: 13, name: 'Matcha Classic', price: 39.99, rating: 5, packType: 'single', category: 'matcha', image: 'https://via.placeholder.com/300x300?text=Matcha+Classic' },
    { id: 14, name: 'Coffee Dark Roast', price: 24.99, rating: 3, packType: 'multi', category: 'coffee', image: 'https://via.placeholder.com/300x300?text=Dark+Roast' },
    { id: 15, name: 'OKAZU Mild', price: 34.99, rating: 4, packType: 'single', category: 'chili-oil', image: 'https://via.placeholder.com/300x300?text=OKAZU+Mild' },
    { id: 16, name: 'MISO SOUP Light', price: 19.99, rating: 5, packType: 'multi', category: 'miso-soup', image: 'https://via.placeholder.com/300x300?text=MISO+Light' },
    { id: 17, name: 'Matcha Green', price: 44.99, rating: 4, packType: 'single', category: 'matcha', image: 'https://via.placeholder.com/300x300?text=Matcha+Green' },
    { id: 18, name: 'Coffee Light Roast', price: 29.99, rating: 3, packType: 'multi', category: 'coffee', image: 'https://via.placeholder.com/300x300?text=Light+Roast' }
];

let filteredProducts = [...products];

// Render products
function renderProducts(productsToRender) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    productsGrid.innerHTML = '';

    if (productsToRender.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 2rem;">No products found matching your filters.</p>';
        return;
    }

    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-product-id', product.id);
        
        const stars = '★'.repeat(product.rating) + '☆'.repeat(5 - product.rating);
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="rating">${stars}</div>
                <p class="price">$${product.price.toFixed(2)}</p>
            </div>
        `;

        productCard.addEventListener('click', function() {
            window.location.href = `product-detail.html?id=${product.id}`;
        });

        productsGrid.appendChild(productCard);
    });
}

// Apply filters
function applyFilters() {
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]:checked');
    const packCheckboxes = document.querySelectorAll('input[name="pack"]:checked');
    const flavourCheckboxes = document.querySelectorAll('input[name="flavour"]:checked');
    
    const selectedCategories = Array.from(categoryCheckboxes).map(cb => cb.value);
    const selectedPacks = Array.from(packCheckboxes).map(cb => cb.value);
    const selectedFlavours = Array.from(flavourCheckboxes).map(cb => cb.value);

    filteredProducts = products.filter(product => {
        const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
        const packMatch = selectedPacks.length === 0 || selectedPacks.includes(product.packType);
        // Flavour filter would need to be added to product data if needed
        
        return categoryMatch && packMatch;
    });

    // Update product count
    const productCountEl = document.getElementById('product-count');
    if (productCountEl) {
        productCountEl.textContent = filteredProducts.length;
    }

    applySort();
}

// Apply sort
function applySort() {
    const sortSelect = document.getElementById('sort-select');
    const sortValue = sortSelect ? sortSelect.value : 'default';

    let sortedProducts = [...filteredProducts];

    switch(sortValue) {
        case 'name-asc':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'price-asc':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating-asc':
            sortedProducts.sort((a, b) => a.rating - b.rating);
            break;
        case 'rating-desc':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
        default:
            // Keep original order
            break;
    }

    renderProducts(sortedProducts);
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Render initial products
    renderProducts(products);
    
    // Update product count
    const productCountEl = document.getElementById('product-count');
    if (productCountEl) {
        productCountEl.textContent = products.length;
    }

    // Filter toggle button
    const filterToggle = document.getElementById('filter-toggle');
    const filtersSidebar = document.getElementById('filters-sidebar');
    if (filterToggle && filtersSidebar) {
        filterToggle.addEventListener('click', function() {
            filtersSidebar.classList.toggle('visible');
        });
    }

    // View toggle
    const viewIcons = document.querySelectorAll('.view-icon');
    const productsGrid = document.getElementById('products-grid');
    viewIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            viewIcons.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            const view = this.getAttribute('data-view');
            if (productsGrid) {
                productsGrid.classList.toggle('list-view', view === 'list');
            }
        });
    });

    // Filter event listeners
    const filterInputs = document.querySelectorAll('input[name="category"], input[name="pack"], input[name="flavour"]');
    filterInputs.forEach(input => {
        input.addEventListener('change', applyFilters);
    });

    // Sort event listener
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', applySort);
    }
});
