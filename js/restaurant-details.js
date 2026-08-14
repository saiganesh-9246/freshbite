/*=========================================
        RESTAURANT DETAILS
=========================================*/

// Restaurant Data

const restaurants = {

    dominos: {

        name: "Domino's Pizza",

        image: "images/restaurant1.jpg",

        cuisine: "Pizza • Italian • Fast Food",

        rating: "⭐ 4.6",

        time: "🚚 25 mins",

        price: "₹300 for two",

        foods: [

            {
                id: 1,
                name: "Margherita Pizza",
                price: 199,
                image: "images/pizza1.jpg"
            },

            {
                id: 2,
                name: "Farmhouse Pizza",
                price: 349,
                image: "images/pizza2.jpg"
            },

            {
                id: 3,
                name: "Garlic Bread",
                price: 149,
                image: "images/garlicbread.jpg"
            }

        ]

    },

    kfc: {

        name: "KFC",

        image: "images/restaurant2.jpg",

        cuisine: "Chicken • Fast Food",

        rating: "⭐ 4.5",

        time: "🚚 30 mins",

        price: "₹450 for two",

        foods: [

            {

                id: 4,

                name: "Chicken Bucket",

                price: 599,

                image: "images/chicken1.jpg"

            },

            {

                id: 5,

                name: "Zinger Burger",

                price: 249,

                image: "images/burger1.jpg"

            },

            {

                id: 6,

                name: "French Fries",

                price: 129,

                image: "images/fries.jpg"

            }

        ]

    }

};


/*=========================================
        GET URL
=========================================*/

const params = new URLSearchParams(window.location.search);

const slug = params.get("restaurant") || "dominos";

const restaurant = restaurants[slug];


/*=========================================
        RESTAURANT INFO
=========================================*/

document.getElementById("restaurantImage").src =
    restaurant.image;

document.getElementById("restaurantName").innerText =
    restaurant.name;

document.getElementById("restaurantCuisine").innerText =
    restaurant.cuisine;

document.getElementById("restaurantRating").innerText =
    restaurant.rating;

document.getElementById("restaurantTime").innerText =
    restaurant.time;

document.getElementById("restaurantPrice").innerText =
    restaurant.price;


/*=========================================
        POPULAR ITEMS
=========================================*/

const popularItems =
    document.getElementById("popularItems");

restaurant.foods.forEach(food => {

    popularItems.innerHTML += `

<div class="food-card">

<img src="${food.image}">

<div class="food-info">

<h3>${food.name}</h3>

<p>

Freshly prepared using premium ingredients.

</p>

<div class="price-row">

<div class="price">

₹${food.price}

</div>

<div>

<button
class="add-btn"
onclick="addToCart(${food.id})">

Add

</button>

</div>

</div>

</div>

</div>

`;

});


/*=========================================
        ADD TO CART
=========================================*/

function addToCart(id) {

    alert("Item added to cart!");

    // Replace this with your existing cart function
    // Example:
    // addToCart(id);

}