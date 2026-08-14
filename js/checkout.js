// ==========================
// LOAD CART
// ==========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const orderItems = document.getElementById("orderItems");
const subTotal = document.getElementById("subTotal");
const deliveryCharge = document.getElementById("deliveryCharge");
const gstAmount = document.getElementById("gstAmount");
const grandTotal = document.getElementById("grandTotal");

// ==========================
// DISPLAY ORDER
// ==========================

function loadOrder() {

    if (cart.length === 0) {

        orderItems.innerHTML = `
            <p style="text-align:center;color:#777;">
                Your cart is empty.
            </p>
        `;

        subTotal.innerText = "₹0";
        gstAmount.innerText = "₹0";
        grandTotal.innerText = "₹0";

        return;
    }

    let subtotal = 0;

    orderItems.innerHTML = "";

    cart.forEach(item => {

        const qty = item.quantity || 1;
        const total = item.price * qty;

        subtotal += total;

        orderItems.innerHTML += `

        <div class="checkout-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="checkout-info">

                <h4>${item.name}</h4>

                <p>
                    Qty : ${qty}
                </p>

            </div>

            <div class="checkout-price">

                ₹${total}

            </div>

        </div>

        `;

    });

    // GST 5%

    const gst = Math.round(subtotal * 0.05);

    // Delivery

    let delivery = subtotal >= 499 ? 0 : 50;

    subTotal.innerText = `₹${subtotal}`;
    gstAmount.innerText = `₹${gst}`;
    deliveryCharge.innerText = delivery === 0 ? "FREE" : `₹${delivery}`;

    grandTotal.innerText = `₹${subtotal + gst + delivery}`;

}

loadOrder();

// ==========================
// PLACE ORDER
// ==========================

const checkoutForm = document.getElementById("checkoutForm");

checkoutForm.addEventListener("submit", function (e) {

    e.preventDefault();

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    document.getElementById("successModal").style.display = "flex";

    localStorage.removeItem("cart");

});

// ==========================
// CLOSE MODAL
// ==========================

window.onclick = function (event) {

    const modal = document.getElementById("successModal");

    if (event.target === modal) {

        window.location.href = "index.html";

    }

};