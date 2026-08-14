const foodItems = [

    {
        id: 1,
        name: "Margherita Pizza",
        category: "pizza",
        price: 299,
        oldPrice: 399,
        rating: 4.8,
        delivery: "25 min",
        type: "veg",
        discount: "25% OFF",
        chef: true,
        bestseller: true,
        description: "Classic pizza topped with mozzarella cheese and fresh basil.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800"
    },

    {
        id: 2,
        name: "Farmhouse Pizza",
        category: "pizza",
        price: 399,
        oldPrice: 499,
        rating: 4.9,
        delivery: "30 min",
        type: "veg",
        discount: "20% OFF",
        chef: false,
        bestseller: true,
        description: "Loaded with mushrooms, onions, tomatoes and capsicum.",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800"
    },

    {
        id: 3,
        name: "Pepperoni Pizza",
        category: "pizza",
        price: 449,
        oldPrice: 549,
        rating: 4.7,
        delivery: "28 min",
        type: "nonveg",
        discount: "18% OFF",
        chef: true,
        bestseller: false,
        description: "Pepperoni slices with mozzarella cheese.",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800"
    },

    {
        id: 4,
        name: "Veg Burger",
        category: "burger",
        price: 179,
        oldPrice: 229,
        rating: 4.6,
        delivery: "20 min",
        type: "veg",
        discount: "22% OFF",
        chef: false,
        bestseller: true,
        description: "Crispy veg patty with fresh vegetables.",
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800"
    },

    {
        id: 5,
        name: "Chicken Burger",
        category: "burger",
        price: 229,
        oldPrice: 299,
        rating: 4.8,
        delivery: "20 min",
        type: "nonveg",
        discount: "25% OFF",
        chef: true,
        bestseller: true,
        description: "Juicy grilled chicken burger with cheese.",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800"
    },

    {
        id: 6,
        name: "White Sauce Pasta",
        category: "pasta",
        price: 249,
        oldPrice: 299,
        rating: 4.9,
        delivery: "25 min",
        type: "veg",
        discount: "18% OFF",
        chef: true,
        bestseller: false,
        description: "Creamy white sauce pasta with herbs.",
        image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=800"
    },
    {
        id: 7,
        name: "Red Sauce Pasta",
        category: "pasta",
        price: 239,
        oldPrice: 289,
        rating: 4.7,
        delivery: "24 min",
        type: "veg",
        discount: "15% OFF",
        chef: false,
        bestseller: true,
        description: "Rich tomato sauce pasta topped with cheese.",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800"
    },
    {
        id: 8,
        name: "Chicken Biryani",
        category: "biryani",
        price: 349,
        oldPrice: 449,
        rating: 5.0,
        delivery: "35 min",
        type: "nonveg",
        discount: "30% OFF",
        chef: true,
        bestseller: true,
        description: "Authentic Hyderabadi chicken biryani.",
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800"
    },

    {
        id: 9,
        name: "Panner Butter Masala",
        category: "Curries",
        price: 269,
        oldPrice: 329,
        rating: 4.6,
        delivery: "30 min",
        type: "veg",
        discount: "18% OFF",
        chef: false,
        bestseller: false,
        description: "Flavorful vegetable biryani served with raita.",
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800"

    },

    {
        id: 10,
        name: "Chocolate Shake",
        category: "drinks",
        price: 149,
        oldPrice: 199,
        rating: 4.9,
        delivery: "15 min",
        type: "veg",
        discount: "20% OFF",
        chef: false,
        bestseller: true,
        description: "Cold chocolate milkshake with whipped cream.",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800"
    },

    {
        id: 11,
        name: "Mango Smoothie",
        category: "drinks",
        price: 169,
        oldPrice: 219,
        rating: 4.8,
        delivery: "15 min",
        type: "veg",
        discount: "20% OFF",
        chef: true,
        bestseller: false,
        description: "Fresh mango smoothie with natural sweetness.",
        image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=800"
    },

    {
        id: 12,
        name: "Brownie Ice Cream",
        category: "dessert",
        price: 189,
        oldPrice: 249,
        rating: 4.9,
        delivery: "15 min",
        type: "veg",
        discount: "24% OFF",
        chef: true,
        bestseller: true,
        description: "Chocolate brownie served with vanilla ice cream.",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800"
    }

];