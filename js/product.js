// ===============================
// GET PRODUCT ID
// ===============================

const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

// ===============================
// FIND PRODUCT
// ===============================

const product = foodItems.find(item => item.id === productId);

// ===============================
// HTML ELEMENTS
// ===============================

const productImage = document.getElementById("productImage");
const productName = document.getElementById("productName");
const productRating = document.getElementById("productRating");
const productDelivery = document.getElementById("productDelivery");
const productPrice = document.getElementById("productPrice");
const productOldPrice = document.getElementById("productOldPrice");
const productDescription = document.getElementById("productDescription");

const qtyElement = document.getElementById("qty");
const plusBtn = document.getElementById("plusBtn");
const minusBtn = document.getElementById("minusBtn");

const addCartBtn = document.getElementById("addCartBtn");
const buyNowBtn = document.getElementById("buyNowBtn");

const relatedGrid = document.getElementById("relatedGrid");
const cartCount = document.getElementById("cart-count");

// ===============================
// CART
// ===============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart = cart.map(item => ({
    ...item,
    quantity: item.quantity || 1
}));

// ===============================
// LOAD PRODUCT
// ===============================

if (!product) {

    document.querySelector(".product-section").innerHTML = `
        <div style="text-align:center;padding:100px 20px;">
            <h1>Product Not Found</h1>
            <br>
            <a href="menu.html">← Back to Menu</a>
        </div>
    `;

} else {

    productImage.src = product.image;
    productName.textContent = product.name;
    productRating.textContent = product.rating;
    productDelivery.textContent = product.delivery;

    productPrice.textContent = `₹${product.price}`;
    productOldPrice.textContent = `₹${product.oldPrice}`;

    productDescription.textContent = product.description;

}

// ===============================
// QUANTITY
// ===============================

let quantity = 1;

qtyElement.textContent = quantity;

plusBtn.addEventListener("click", () => {

    quantity++;

    qtyElement.textContent = quantity;

});

minusBtn.addEventListener("click", () => {

    if (quantity > 1) {

        quantity--;

        qtyElement.textContent = quantity;

    }

});

// ===============================
// UPDATE CART COUNT
// ===============================

function updateCartCount() {

    const total = cart.reduce((sum, item) => {

        return sum + item.quantity;

    }, 0);

    cartCount.textContent = total;

}

updateCartCount();
// ===============================
// ADD TO CART
// ===============================

addCartBtn.addEventListener("click", () => {

    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {

        existingItem.quantity += quantity;

    } else {

        cart.push({
            ...product,
            quantity: quantity
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(`${quantity} × ${product.name} added to cart!`);

});

// ===============================
// BUY NOW
// ===============================

buyNowBtn.addEventListener("click", () => {

    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {

        existingItem.quantity += quantity;

    } else {

        cart.push({
            ...product,
            quantity: quantity
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    window.location.href = "checkout.html";

});

// ===============================
// RELATED PRODUCTS
// ===============================

const relatedProducts = foodItems
    .filter(item => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

relatedGrid.innerHTML = relatedProducts.map(item => `

    <div class="related-card">

        <img src="${item.image}" alt="${item.name}">

        <div class="related-content">

            <h3>${item.name}</h3>

            <p>⭐ ${item.rating}</p>

            <h4>₹${item.price}</h4>

            <button onclick="window.location.href='product.html?id=${item.id}'">
                View Details
            </button>

        </div>

    </div>

`).join("");

// ===============================
// SAVE CART
// ===============================

localStorage.setItem("cart", JSON.stringify(cart));