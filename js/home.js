// Home page navigation
document.addEventListener('DOMContentLoaded', function() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('click', function() {
            // Navigate to products page when any product is clicked
            window.location.href = 'products.html';
        });
    });
});
