const navbar = document.getElementById('navbar');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

// Scroll Effect for Navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenu.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Reveal On Scroll Animation
const revealElements = document.querySelectorAll('.reveal');
const scrollReveal = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;
    revealElements.forEach((reveal) => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
};
window.addEventListener('scroll', scrollReveal);
scrollReveal();

// Shopping Cart Logic (Using localStorage)
document.addEventListener('DOMContentLoaded', () => {
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const openCartBtn = document.getElementById('open-cart');
    const closeCartBtn = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartBadge = document.getElementById('cart-badge');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Search Logic
    const searchTrigger = document.getElementById('search-trigger');
    const searchOverlay = document.getElementById('search-overlay');
    const searchClose = document.getElementById('search-close');
    const searchInput = document.getElementById('search-input');
    const productCards = document.querySelectorAll('.product-card');

    if (searchTrigger) {
        searchTrigger.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            setTimeout(() => searchInput.focus(), 500);
            document.body.style.overflow = 'hidden';
        });
    }

    if (searchClose) {
        searchClose.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
            // Clear search result filter when closing if desired
            // productCards.forEach(card => card.style.display = 'block');
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase().trim();

            productCards.forEach(card => {
                const title = card.querySelector('.product-title').innerText.toLowerCase();
                const category = card.querySelector('.product-category').innerText.toLowerCase();

                if (title.includes(term) || category.includes(term)) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeUp 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });

            // Scroll to products if there's a search term
            if (term.length > 0) {
                // searchOverlay.classList.remove('active'); // Optional: close on search
                // document.body.style.overflow = 'auto';
                const productsSection = document.getElementById('productos');
                productsSection.scrollIntoView({ behavior: 'smooth' });
            }
        });

        // Close search on Enter
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchOverlay.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Initialize Cart from localStorage
    let cart = JSON.parse(localStorage.getItem('floreria_cart')) || [];

    const toggleCart = () => {
        if (cartSidebar && cartOverlay) {
            cartSidebar.classList.toggle('active');
            cartOverlay.classList.toggle('active');
        }
    };

    if (openCartBtn) openCartBtn.addEventListener('click', toggleCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', toggleCart);
    if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            window.location.href = 'checkout.html';
        });
    }

    const updateCartUI = () => {
        if (!cartItemsContainer) return;

        cartItemsContainer.innerHTML = '';
        let total = 0;
        let count = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-msg">Tu carrito está vacío</p>';
        } else {
            cart.forEach((item, index) => {
                total += item.price * item.quantity;
                count += item.quantity;

                const itemEl = document.createElement('div');
                itemEl.classList.add('cart-item');
                itemEl.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <span>${item.quantity} x $${item.price.toFixed(2)}</span>
                        <button onclick="removeFromCart(${index})" style="background:none; border:none; color:red; font-size:0.8rem; cursor:pointer; margin-top:5px;">Eliminar</button>
                    </div>
                `;
                cartItemsContainer.appendChild(itemEl);
            });
        }

        if (cartBadge) cartBadge.innerText = count;
        if (cartTotalPrice) cartTotalPrice.innerText = `$${total.toFixed(2)}`;

        localStorage.setItem('floreria_cart', JSON.stringify(cart));
    };

    window.removeFromCart = (index) => {
        cart.splice(index, 1);
        updateCartUI();
    };

    window.addToCart = (product) => {
        const existingItem = cart.find(item => item.name === product.name);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCartUI();
        if (!cartSidebar.classList.contains('active')) toggleCart();
    };

    updateCartUI();

    // Product Detail Modal Logic
    const modal = document.getElementById('product-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const productBtns = document.querySelectorAll('.product-btn');
    const modalImg = document.getElementById('modal-img');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const modalAddToCartBtn = modal ? modal.querySelector('.modal-actions .btn-primary') : null;

    productBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const card = btn.closest('.product-card');
            const imgSrc = card.querySelector('img').src;
            const category = card.querySelector('.product-category').innerText;
            const title = card.querySelector('.product-title').innerText;
            const priceText = card.querySelector('.product-price').innerText;
            const price = parseFloat(priceText.replace('$', ''));

            if (modalImg) modalImg.src = imgSrc;
            if (modalCategory) modalCategory.innerText = category;
            if (modalTitle) modalTitle.innerText = title;
            if (modalPrice) modalPrice.innerText = priceText;

            if (modalAddToCartBtn) {
                modalAddToCartBtn.onclick = () => {
                    addToCart({ name: title, price: price, image: imgSrc });
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                };
            }

            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    // Filter Logic
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filterValue = btn.getAttribute('data-filter');
            productCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
});
