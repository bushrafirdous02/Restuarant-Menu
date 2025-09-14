document.addEventListener('DOMContentLoaded', () => {
    const menuItemsContainer = document.getElementById('menu-items');
    const categoryButtons = document.querySelectorAll('.category-btn');
    const cartIcon = document.getElementById('cart-icon');
    const cartModal = document.getElementById('cart-modal');
    const closeBtn = document.querySelector('.close-btn');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalSpan = document.getElementById('cart-total');
    const cartCountSpan = document.getElementById('cart-count');
    const searchInput = document.getElementById('searchInput');

    let cart = [];

    const foodItems = [
        { id: 1, name: 'Paneer Tikka', category: 'starters', type: 'vegetarian', price: 150, image: 'images/panner tika.jpeg' },
        { id: 2, name: 'Chicken Biryani', category: 'main-course', type: 'non-veg', price: 250, image: 'images/chicken biryani.jpeg' },
        { id: 3, name: 'Veggie Burger', category: 'main-course', type: 'vegetarian', price: 120, image: 'images/burger.jpeg' },
        { id: 4, name: 'Samosa Chat', category: 'chats', type: 'vegetarian', price: 80, image: 'images/samosa.jpeg' },
        { id: 5, name: 'Gulab Jamun', category: 'desserts', type: 'vegetarian', price: 60, image: 'images/gulab jammun.jpeg' },
        { id: 6, name: 'Fish Fry', category: 'starters', type: 'non-veg', price: 200, image: 'images/fishfry.jpeg' },
        { id: 7, name: 'Dal Makhani', category: 'main-course', type: 'vegetarian', price: 180, image: 'images/dalmakhani.jpeg' },
        { id: 8, name: 'Rasgulla', category: 'desserts', type: 'vegetarian', price: 50, image: 'images/rasgulla.jpeg' },
        { id: 9, name: 'Aloo Tikki', category: 'chats', type: 'vegetarian', price: 70, image: 'images/alootikki.jpeg' },
        { id: 10, name: 'Spring Rolls', category: 'starters', type: 'vegetarian', price: 110, image: 'images/spring-rolls.jpeg' },
        { id: 11, name: 'Chicken 65', category: 'starters', type: 'non-veg', price: 220, image: 'images/chicken65.jpeg' },
        { id: 12, name: 'Tandoori Roti', category: 'main-course', type: 'vegetarian', price: 25, image: 'images/tandooriroti.jpeg' },
        { id: 13, name: 'Butter Chicken', category: 'main-course', type: 'non-veg', price: 280, image: 'images/butterchicken.jpeg' },
        { id: 14, name: 'Pani Puri', category: 'chats', type: 'vegetarian', price: 60, image: 'images/panipuri.jpeg' },
        { id: 15, name: 'Chocolate Brownie', category: 'desserts', type: 'vegetarian', price: 90, image: 'images/chocolatebrownie.jpeg' },
        { id: 16, name: 'Mutton Curry', category: 'main-course', type: 'non-veg', price: 350, image: 'images/muttoncurry.jpeg' },
        { id: 17, name: 'Masala Dosa', category: 'main-course', type: 'vegetarian', price: 100, image: 'images/dosa.jpeg' },
        { id: 18, name: 'Chicken Tikka', category: 'starters', type: 'non-veg', price: 240, image: 'images/chickentikka.jpeg' },
        { id: 19, name: 'Dahi Bhalla', category: 'chats', type: 'vegetarian', price: 90, image: 'images/dahi bhalla.jpeg' },
        { id: 20, name: 'Ras Malai', category: 'desserts', type: 'vegetarian', price: 75, image: 'images/rasamalai.jpeg' },
        { id: 21, name: 'Veggie Pizza', category: 'main-course', type: 'vegetarian', price: 200, image: 'images/pizza.jpeg' },
        { id: 22, name: 'Prawn Curry', category: 'main-course', type: 'non-veg', price: 300, image: 'images/prawncurry.jpeg' },
        { id: 23, name: 'French Fries', category: 'starters', type: 'vegetarian', price: 70, image: 'images/french fries.jpeg' },
        { id: 24, name: 'Veg Biryani', category: 'main-course', type: 'vegetarian', price: 250, image: 'images/vegbiryani.jpeg' },
        { id: 25, name: 'Jalebi', category: 'desserts', type: 'vegetarian', price: 50, image: 'images/jalebi.jpeg' },
        { id: 26, name: 'Vada Pav', category: 'chats', type: 'vegetarian', price: 30, image: 'images/vadapav.jpeg' },
        { id: 27, name: 'Momos', category: 'chats', type: 'vegetarian', price: 70, image: 'images/momos.jpeg' },
        { id: 28, name: 'Sandwich', category: 'starters', type: 'vegetarian', price: 120, image: 'images/sandwich.jpeg' },
        { id: 29, name: 'Noodles', category: 'chats', type: 'vegetarian', price: 80, image: 'images/noodles.jpeg' },
        { id: 30, name: 'Pasta', category: 'chats', type: 'vegetarian', price: 100, image: 'images/pasta.jpeg' },


    ];
    function renderMenuItems(items) {
        menuItemsContainer.innerHTML = '';
        if (items.length === 0) {
            menuItemsContainer.innerHTML = '<p class="no-results">No food items found.</p>';
        }
        items.forEach(item => {
            const foodCard = document.createElement('div');
            foodCard.classList.add('food-card');
            foodCard.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="food-details">
                    <h3>${item.name}</h3>
                    <p class="price">₹${item.price.toFixed(2)}</p>
                    <button class="add-to-cart-btn" data-id="${item.id}">Add to Cart</button>
                </div>
            `;
            menuItemsContainer.appendChild(foodCard);
        });
    }

    function renderCartItems() {
        cartItemsContainer.innerHTML = '';
        let total = 0;
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-message">Your cart is empty.</p>';
        } else {
            cart.forEach(item => {
                total += item.price * item.quantity;
                const cartItemDiv = document.createElement('div');
                cartItemDiv.classList.add('cart-item');
                cartItemDiv.innerHTML = `
                    <div class="cart-item-details">
                        <img src="${item.image}" alt="${item.name}">
                        <span>${item.name}</span>
                    </div>
                    <div class="cart-quantity-controls">
                        <button class="decrease-quantity-btn" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="increase-quantity-btn" data-id="${item.id}">+</button>
                        <button class="cart-remove-btn" data-id="${item.id}"><i class="fas fa-trash-alt"></i></button>
                    </div>
                    <div class="cart-item-price">₹${(item.price * item.quantity).toFixed(2)}</div>
                `;
                cartItemsContainer.appendChild(cartItemDiv);
            });
        }
        cartTotalSpan.textContent = total.toFixed(2);
        cartCountSpan.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    }

    function addToCart(itemId) {
        const item = foodItems.find(i => i.id === itemId);
        if (item) {
            const existingItem = cart.find(i => i.id === itemId);
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ ...item, quantity: 1 });
            }
            renderCartItems();
        }
    }

    function changeQuantity(itemId, change) {
        const existingItem = cart.find(i => i.id === itemId);
        if (existingItem) {
            existingItem.quantity += change;
            if (existingItem.quantity <= 0) {
                cart = cart.filter(item => item.id !== itemId);
            }
            renderCartItems();
        }
    }

    function removeItem(itemId) {
        cart = cart.filter(item => item.id !== itemId);
        renderCartItems();
    }

    // Event listeners for category buttons
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const category = button.dataset.category;
            filterAndRenderItems(category);
        });
    });

    function filterAndRenderItems(category) {
        let filteredItems = [];
        if (category === 'all') {
            filteredItems = foodItems;
        } else {
            filteredItems = foodItems.filter(item => item.category === category);
        }
        renderMenuItems(filteredItems);
    }

    // Add to cart button listener on the menu
    menuItemsContainer.addEventListener('click', (event) => {
        if (event.target.classList.contains('add-to-cart-btn')) {
            const itemId = parseInt(event.target.dataset.id);
            addToCart(itemId);
        }
    });

    // Cart Modal listeners
    cartIcon.addEventListener('click', () => {
        cartModal.style.display = 'block';
        renderCartItems();
    });

    closeBtn.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    // Cart Quantity and Remove listeners
    cartItemsContainer.addEventListener('click', (event) => {
        const target = event.target;
        const itemId = parseInt(target.dataset.id || target.closest('button')?.dataset.id);

        if (target.classList.contains('increase-quantity-btn')) {
            changeQuantity(itemId, 1);
        } else if (target.classList.contains('decrease-quantity-btn')) {
            changeQuantity(itemId, -1);
        } else if (target.classList.contains('cart-remove-btn') || target.closest('.cart-remove-btn')) {
            removeItem(itemId);
        }
    });

    // Search functionality
    searchInput.addEventListener('keyup', () => {
        const query = searchInput.value.toLowerCase();
        const filteredItems = foodItems.filter(item => 
            item.name.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)
        );
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        renderMenuItems(filteredItems);
    });

    // Initial render
    renderMenuItems(foodItems);
});