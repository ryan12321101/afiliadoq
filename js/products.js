// Products Data - Sample products with affiliate links
// Replace these with your actual Mercado Livre affiliate links

const products = [
    {
        id: 1,
        name: "Relógio Smartwatch Premium",
        description: "Design sofisticado com tela AMOLED, monitoramento completo de saúde e bateria de longa duração.",
        image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80",
        badge: "Mais Vendido",
        badgeType: "best-seller",
        affiliateLink: "https://www.mercadolivre.com.br/" // Replace with your affiliate link
    },
    {
        id: 2,
        name: "Fone de Ouvido Bluetooth",
        description: "Cancelamento de ruído ativo, som premium e design ergonômico para máximo conforto.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
        badge: "Recomendado",
        badgeType: "recommended",
        affiliateLink: "https://www.mercadolivre.com.br/" // Replace with your affiliate link
    },
    {
        id: 3,
        name: "Câmera Profissional 4K",
        description: "Qualidade cinematográfica, estabilização avançada e recursos profissionais de gravação.",
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80",
        badge: "Oferta",
        badgeType: "offer",
        affiliateLink: "https://www.mercadolivre.com.br/" // Replace with your affiliate link
    },
    {
        id: 4,
        name: "Notebook Ultra Performance",
        description: "Processador de última geração, design fino e leve, ideal para profissionais exigentes.",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
        badge: "Mais Vendido",
        badgeType: "best-seller",
        affiliateLink: "https://www.mercadolivre.com.br/" // Replace with your affiliate link
    },
    {
        id: 5,
        name: "Smartphone Premium 5G",
        description: "Câmera profissional de 108MP, tela de 120Hz e performance incomparável.",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
        badge: "Recomendado",
        badgeType: "recommended",
        affiliateLink: "https://www.mercadolivre.com.br/" // Replace with your affiliate link
    },
    {
        id: 6,
        name: "Tablet Pro com Stylus",
        description: "Perfeito para criatividade, trabalho e entretenimento com tela de alta resolução.",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80",
        badge: "Oferta",
        badgeType: "offer",
        affiliateLink: "https://www.mercadolivre.com.br/" // Replace with your affiliate link
    },
    {
        id: 7,
        name: "Console de Videogame Next-Gen",
        description: "Gráficos impressionantes, carregamento ultra-rápido e biblioteca vasta de jogos.",
        image: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=800&q=80",
        badge: "Mais Vendido",
        badgeType: "best-seller",
        affiliateLink: "https://www.mercadolivre.com.br/" // Replace with your affiliate link
    },
    {
        id: 8,
        name: "Monitor Ultrawide Gamer",
        description: "Imersão total com tela curva, taxa de atualização de 165Hz e cores vibrantes.",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
        badge: "Recomendado",
        badgeType: "recommended",
        affiliateLink: "https://www.mercadolivre.com.br/" // Replace with your affiliate link
    },
    {
        id: 9,
        name: "Cafeteira Expresso Automática",
        description: "Café profissional em casa, sistema inteligente e design italiano premium.",
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&q=80",
        badge: "Oferta",
        badgeType: "offer",
        affiliateLink: "https://www.mercadolivre.com.br/" // Replace with your affiliate link
    }
];

// Function to render products
function renderProducts(productsToRender) {
    const container = document.getElementById('products-container');
    
    productsToRender.forEach((product, index) => {
        const productCard = createProductCard(product);
        productCard.style.animationDelay = `${index * 0.1}s`;
        container.appendChild(productCard);
    });
}

// Function to create product card
function createProductCard(product) {
    const card = document.createElement('a');
    card.href = product.affiliateLink;
    card.className = 'product-card';
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.setAttribute('data-product-id', product.id);
    
    card.innerHTML = `
        <span class="product-badge ${product.badgeType}">${product.badge}</span>
        <div class="product-image-wrapper">
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-cta">
                <span class="product-cta-text">Ver no Mercado Livre</span>
                <i class="fas fa-arrow-right product-cta-icon"></i>
            </div>
        </div>
    `;
    
    // Track click
    card.addEventListener('click', () => {
        trackProductClick(product.id, product.name);
    });
    
    return card;
}

// Track product clicks
function trackProductClick(productId, productName) {
    console.log(`Product clicked: ${productName} (ID: ${productId})`);
    
    // You can add analytics tracking here
    // Example: Google Analytics, Facebook Pixel, etc.
    
    // Store in localStorage for tracking
    const clicks = JSON.parse(localStorage.getItem('productClicks') || '{}');
    clicks[productId] = (clicks[productId] || 0) + 1;
    localStorage.setItem('productClicks', JSON.stringify(clicks));
}

// Initial render
let displayedProducts = 6;
renderProducts(products.slice(0, displayedProducts));

// Load more functionality
const loadMoreBtn = document.getElementById('load-more');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        const nextProducts = products.slice(displayedProducts, displayedProducts + 3);
        if (nextProducts.length > 0) {
            renderProducts(nextProducts);
            displayedProducts += nextProducts.length;
            
            if (displayedProducts >= products.length) {
                loadMoreBtn.style.display = 'none';
            }
        }
    });
    
    // Hide button if all products are already displayed
    if (displayedProducts >= products.length) {
        loadMoreBtn.style.display = 'none';
    }
}