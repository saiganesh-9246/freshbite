// ===========================================
// CART
// ===========================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();


// ===========================================
// LOAD FOOD
// ===========================================

displayFoods(foodItems);


// ===========================================
// DISPLAY FOODS
// ===========================================

function displayFoods(items) {

    const foodGrid = document.getElementById("foodGrid");

    foodGrid.innerHTML = "";

    items.forEach(food => {

        foodGrid.innerHTML += `

<div class="food-card">

<div class="food-image">

${food.chef ? '<div class="chef-ribbon">Chef Choice</div>' : ""}

<div class="discount">${food.discount}</div>

<div class="wishlist">

<i class="fa-regular fa-heart"></i>

</div>

<img src="${food.image}" alt="${food.name}">

<div class="food-overlay"></div>

${food.bestseller ? '<div class="best-seller">Best Seller</div>' : ""}

</div>

<div class="food-content">

<div class="food-title">

<h3>${food.name}</h3>

<div class="rating">

⭐ ${food.rating}

</div>

</div>

<p class="food-description">

${food.description}

</p>

<div class="food-info">

<span>

<i class="fa-solid fa-clock"></i>

${food.delivery}

</span>

<span>

<i class="fa-solid fa-bowl-food"></i>

${food.category}

</span>

</div>

<div class="price-box">

<div class="price">

<span class="current-price">

₹${food.price}

</span>

<span class="old-price">

₹${food.oldPrice}

</span>

</div>

<div class="food-type ${food.type}">

${food.type == "veg" ? "Veg" : "Non Veg"}

</div>

</div>

<div class="free-delivery">

<i class="fa-solid fa-truck"></i>

Free Delivery

</div>

<div class="offer-box">

<h5>

🎉 Today's Offer

</h5>

<p>

Extra 10% OFF on online payment.

</p>

</div>

<div class="food-buttons">

<button
class="view-btn"
onclick="viewDetails(${food.id})">

<i class="fa-solid fa-eye"></i>

View

</button>

<button
class="cart-btn-food"
onclick="addToCart(${food.id})">

<i class="fa-solid fa-cart-shopping"></i>

Add

</button>

</div>

</div>

</div>

`;

    });

    setupWishlist();

}


// ===========================================
// SEARCH
// ===========================================

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    const filtered = foodItems.filter(food =>

        food.name.toLowerCase().includes(value)

    );

    displayFoods(filtered);

});


// ===========================================
// FILTER
// ===========================================

const buttons = document.querySelectorAll(".filter-btn");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        buttons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const category = button.dataset.category;

        if (category === "all") {

            displayFoods(foodItems);

        }

        else {

            displayFoods(

                foodItems.filter(

                    food => food.category === category

                )

            );

        }

    });

});


// ===========================================
// ADD TO CART
// ===========================================

function addToCart(id) {

    const item = foodItems.find(food => food.id === id);

    const existing = cart.find(food => food.id === id);

    if (existing) {

        existing.quantity++;

    }

    else {

        cart.push({

            ...item,

            quantity: 1

        });

    }

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    updateCartCount();

    showToast(

        `${item.name} added to cart`

    );

}


// ===========================================
// CART COUNT
// ===========================================

function updateCartCount() {

    const count = cart.reduce(

        (total, item) => total + item.quantity,

        0

    );

    const cartCount = document.getElementById("cart-count");

    const floating = document.getElementById("floating-count");

    if (cartCount) {

        cartCount.innerText = count;

    }

    if (floating) {

        floating.innerText = count;

    }

}


// ===========================================
// TOAST
// ===========================================

function showToast(message) {

    const toast = document.getElementById("toast");

    const text = document.getElementById("toastMessage");

    text.innerHTML = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


// ===========================================
// VIEW DETAILS
// ===========================================

function viewDetails(id) {

    window.location.href =

        `product.html?id=${id}`;

}


// ===========================================
// WISHLIST
// ===========================================

function setupWishlist() {

    const hearts = document.querySelectorAll(".wishlist");

    hearts.forEach(heart => {

        heart.addEventListener("click", () => {

            heart.classList.toggle("active");

            const icon = heart.querySelector("i");

            if (heart.classList.contains("active")) {

                icon.classList.remove("fa-regular");

                icon.classList.add("fa-solid");

            }

            else {

                icon.classList.remove("fa-solid");

                icon.classList.add("fa-regular");

            }

        });

    });

}