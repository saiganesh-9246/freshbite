// ==========================
// CART
// ==========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add quantity if missing
cart = cart.map(item => ({
    ...item,
    quantity: item.quantity || 1
}));

localStorage.setItem("cart", JSON.stringify(cart));


// ==========================
// UPDATE CART COUNT
// ==========================

function updateCartCount() {

    const cartCount = document.getElementById("cart-count");
    const floatingCount = document.getElementById("floating-count");

    const total = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (cartCount) {
        cartCount.innerText = total;
    }

    if (floatingCount) {
        floatingCount.innerText = total;
    }

}

updateCartCount();


// ==========================
// TOAST
// ==========================

function showToast(message) {

    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");

    if (!toast || !toastMessage) return;

    toastMessage.innerText = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);

}


// ==========================
// ADD TO CART
// ==========================

function addToCart(id) {

    const food = foodItems.find(item => item.id === id);

    if (!food) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...food,
            quantity: 1
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    showToast(`✅ ${food.name} added to cart`);

}


// ==========================
// DISPLAY FOOD
// ==========================

function displayFood(items, container) {

    if (!container) return;

    container.innerHTML = "";

    items.forEach(food => {

        container.innerHTML += `

        <div class="food-card">

            <div class="image-box">

                <img src="${food.image}" alt="${food.name}">

                ${food.discount ? `<span class="discount">${food.discount}</span>` : ""}

                ${food.chef ? `<span class="chef">👨‍🍳 Chef</span>` : ""}

                ${food.bestseller ? `<span class="best">⭐ Bestseller</span>` : ""}

            </div>

            <div class="food-info">

                <h3>${food.name}</h3>

                <p>${food.description}</p>

                <div class="rating">
                    ⭐ ${food.rating} • ${food.delivery}
                </div>

                <div class="price">
                    ₹${food.price}
                    <span>₹${food.oldPrice}</span>
                </div>

                <div class="card-buttons">

                    <a href="product.html?id=${food.id}" class="details-btn">
                        View Details
                    </a>

                    <button onclick="addToCart(${food.id})">
                        Add to Cart
                    </button>

                </div>

            </div>

        </div>

        `;

    });

}


// ==========================
// HOME PAGE
// ==========================

const homeContainer = document.querySelector(".food-container");

if (homeContainer && typeof foodItems !== "undefined") {

    displayFood(foodItems.slice(0, 4), homeContainer);

}


// ==========================
// MENU PAGE
// ==========================

const menuContainer = document.getElementById("foodGrid");

if (menuContainer && typeof foodItems !== "undefined") {

    displayFood(foodItems, menuContainer);

}


// ==========================
// SEARCH
// ==========================

const searchInput = document.getElementById("searchInput");

if (searchInput && menuContainer) {

    searchInput.addEventListener("keyup", () => {

        const value = searchInput.value.toLowerCase();

        const filtered = foodItems.filter(food =>
            food.name.toLowerCase().includes(value)
        );

        displayFood(filtered, menuContainer);

    });

}


// ==========================
// CATEGORY FILTER
// ==========================

const categoryButtons = document.querySelectorAll(".filter-btn");

if (categoryButtons.length > 0 && menuContainer) {

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            categoryButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            const category = button.dataset.category;

            if (category === "all") {

                displayFood(foodItems, menuContainer);

            } else {

                const filtered = foodItems.filter(food =>
                    food.category === category
                );

                displayFood(filtered, menuContainer);

            }

        });

    });

}
// ==========================
// SCROLL ANIMATION
// ==========================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});
// ==========================
// URL CATEGORY FILTER
// ==========================

const params = new URLSearchParams(window.location.search);

const selectedCategory = params.get("category");

if (menuContainer) {

    if (selectedCategory) {

        filterFood(selectedCategory);

    } else {

        displayFood(foodItems, menuContainer);

    }

}
// ==========================
// HOME CATEGORY REDIRECT
// ==========================

function goToCategory(category) {

    window.location.href = `menu.html?category=${category}`;

}
// ==========================
// FILTER FOOD
// ==========================

function filterFood(category) {

    if (!menuContainer) return;

    const filtered = foodItems.filter(food =>

        food.category.toLowerCase() === category.toLowerCase()

    );

    displayFood(filtered, menuContainer);

}