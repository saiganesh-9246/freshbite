// ==========================================
// CART DATA
// ==========================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ==========================================
// ELEMENTS
// ==========================================

const cartItems = document.getElementById("cartItems");
const emptyCart = document.getElementById("emptyCart");

const subtotalElement = document.getElementById("subtotal");
const gstElement = document.getElementById("gst");
const totalElement = document.getElementById("total");

const checkoutBtn = document.getElementById("checkoutBtn");
const applyCoupon = document.getElementById("applyCoupon");

const cartCount = document.getElementById("cart-count");

// ==========================================
// UPDATE CART COUNT
// ==========================================

function updateCartCount() {

    const totalItems = cart.reduce((sum, item) => {

        return sum + item.quantity;

    }, 0);

    cartCount.textContent = totalItems;

}

// ==========================================
// DISPLAY CART
// ==========================================

function displayCart() {

    if (cart.length === 0) {

        document.querySelector(".cart-section").style.display = "none";

        emptyCart.style.display = "block";

        updateCartCount();

        return;

    }

    document.querySelector(".cart-section").style.display = "block";

    emptyCart.style.display = "none";

    cartItems.innerHTML = "";

    cart.forEach(item => {

        cartItems.innerHTML += `

        <div class="cart-card">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-info">

                <h3>${item.name}</h3>

                <p>${item.description}</p>

                <div class="cart-price">
                    ₹${item.price}
                </div>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${item.id},-1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id},1)">+</button>

                </div>

            </div>

            <button class="remove-btn"
                onclick="removeItem(${item.id})">

                Remove

            </button>

        </div>

        `;

    });

    calculateTotals();

    updateCartCount();

}
// ==========================================
// CHANGE QUANTITY
// ==========================================

function changeQuantity(id, change) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeItem(id);
        return;
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}

// ==========================================
// REMOVE ITEM
// ==========================================

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}

// ==========================================
// CALCULATE TOTALS
// ==========================================

function calculateTotals() {

    const subtotal = cart.reduce((sum, item) => {

        return sum + (item.price * item.quantity);

    }, 0);

    const delivery = subtotal > 0 ? 40 : 0;

    const gst = Math.round(subtotal * 0.05);

    const total = subtotal + delivery + gst;

    subtotalElement.textContent = `₹${subtotal}`;

    document.getElementById("delivery").textContent = `₹${delivery}`;

    gstElement.textContent = `₹${gst}`;

    totalElement.textContent = `₹${total}`;

}

// ==========================================
// APPLY COUPON
// ==========================================

applyCoupon.addEventListener("click", () => {

    const coupon = document
        .getElementById("coupon")
        .value
        .trim()
        .toUpperCase();

    const subtotal = cart.reduce((sum, item) => {

        return sum + (item.price * item.quantity);

    }, 0);

    let discount = 0;

    if (coupon === "FRESH10") {

        discount = subtotal * 0.10;

        alert("🎉 FRESH10 Applied! 10% Discount Added.");

    } else if (coupon === "WELCOME20") {

        discount = subtotal * 0.20;

        alert("🎉 WELCOME20 Applied! 20% Discount Added.");

    } else {

        alert("❌ Invalid Coupon Code.");

        return;

    }

    const delivery = subtotal > 0 ? 40 : 0;

    const gst = Math.round((subtotal - discount) * 0.05);

    const total = subtotal - discount + gst + delivery;

    totalElement.textContent = `₹${Math.round(total)}`;

});

// ==========================================
// CHECKOUT
// ==========================================

checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    window.location.href = "checkout.html";

});

// ==========================================
// INITIAL LOAD
// ==========================================

displayCart();

updateCartCount();