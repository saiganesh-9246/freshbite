/*=========================================
        RESTAURANT DATA
=========================================*/

const restaurants = [

    {
        id: 1,
        name: "Domino's Pizza",
        image: "images/restaurant1.jpg",
        rating: "4.6",
        time: "25 mins",
        cuisine: "Pizza • Italian",
        price: "₹300 for two",
        slug: "dominos"
    },

    {
        id: 2,
        name: "KFC",
        image: "images/restaurant2.jpg",
        rating: "4.4",
        time: "30 mins",
        cuisine: "Chicken • Fast Food",
        price: "₹450 for two",
        slug: "kfc"
    },

    {
        id: 3,
        name: "Burger King",
        image: "images/restaurant3.jpg",
        rating: "4.3",
        time: "20 mins",
        cuisine: "Burgers • Snacks",
        price: "₹350 for two",
        slug: "burgerking"
    },

    {
        id: 4,
        name: "Pizza Hut",
        image: "images/restaurant4.jpg",
        rating: "4.5",
        time: "28 mins",
        cuisine: "Pizza • Pasta",
        price: "₹500 for two",
        slug: "pizzahut"
    },

    {
        id: 5,
        name: "Subway",
        image: "images/restaurant5.jpg",
        rating: "4.4",
        time: "18 mins",
        cuisine: "Healthy • Sandwiches",
        price: "₹280 for two",
        slug: "subway"
    },

    {
        id: 6,
        name: "Biryani House",
        image: "images/restaurant6.jpg",
        rating: "4.8",
        time: "35 mins",
        cuisine: "Biryani • Indian",
        price: "₹400 for two",
        slug: "biryani"
    }

];


/*=========================================
        DISPLAY RESTAURANTS
=========================================*/

const restaurantGrid = document.getElementById("restaurantGrid");

function displayRestaurants(data) {

    restaurantGrid.innerHTML = "";

    data.forEach(restaurant => {

        restaurantGrid.innerHTML += `

        <div class="restaurant-card">

            <img src="${restaurant.image}" alt="${restaurant.name}">

            <div class="restaurant-content">

                <h2>${restaurant.name}</h2>

                <div class="restaurant-info">

                    <span class="rating">
                        ⭐ ${restaurant.rating}
                    </span>

                    <span>
                        🚚 ${restaurant.time}
                    </span>

                </div>

                <p class="cuisine">

                    ${restaurant.cuisine}

                </p>

                <p class="price">

                    ${restaurant.price}

                </p>

                <button onclick="openRestaurant('${restaurant.slug}')">

                    View Menu

                </button>

            </div>

        </div>

        `;

    });

}

displayRestaurants(restaurants);


/*=========================================
        SEARCH
=========================================*/

const search = document.getElementById("searchRestaurant");

search.addEventListener("keyup", () => {

    const value = search.value.toLowerCase();

    const filtered = restaurants.filter(r => {

        return (

            r.name.toLowerCase().includes(value) ||

            r.cuisine.toLowerCase().includes(value)

        );

    });

    displayRestaurants(filtered);

});


/*=========================================
        OPEN MENU
=========================================*/

function openRestaurant(slug) {

    window.location.href = `restaurant-details.html?restaurant=${slug}`;

}