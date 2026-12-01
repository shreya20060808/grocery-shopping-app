
// ==========================================
// FRESHCART - JAVASCRIPT
// ==========================================


// 1. PRODUCT DETAILS

const products = [
    {
        id: 1,
        name: "Tomatoes",
        category: "Vegetables",
        price: 30,
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400"
    },
    {
        id: 2,
        name: "Carrots",
        category: "Vegetables",
        price: 40,
        image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400"
    },
    {
        id: 3,
        name: "Potatoes",
        category: "Vegetables",
        price: 25,
        image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400"
    },
    {
        id: 4,
        name: "Apples",
        category: "Fruits",
        price: 120,
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400"
    },
    {
        id: 5,
        name: "Bananas",
        category: "Fruits",
        price: 50,
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400"
    },
    {
        id: 6,
        name: "Oranges",
        category: "Fruits",
        price: 80,
        image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400"
    },
    {
        id: 7,
        name: "Milk",
        category: "Dairy",
        price: 30,
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400"
    },
    {
        id: 8,
        name: "Cheese",
        category: "Dairy",
        price: 150,
        image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400"
    },
    {
        id: 9,
        name: "Butter",
        category: "Dairy",
        price: 55,
        image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400"
    },
    {
        id: 10,
        name: "Bread",
        category: "Bakery",
        price: 40,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400"
    },
    {
        id: 11,
        name: "Cookies",
        category: "Snacks",
        price: 60,
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400"
    },
    {
        id: 12,
        name: "Chips",
        category: "Snacks",
        price: 20,
        image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400"
    }
];


// 2. GET HTML ELEMENTS

const productContainer = document.getElementById("productContainer");

const cartBtn = document.getElementById("cartBtn");
const loginBtn = document.getElementById("loginBtn");

const cartCount = document.getElementById("cartCount");

const loginModal = document.getElementById("loginModal");
const cartModal = document.getElementById("cartModal");
const checkoutModal = document.getElementById("checkoutModal");
const successModal = document.getElementById("successModal");

const cartItems = document.getElementById("cartItems");
const totalAmount = document.getElementById("totalAmount");


// 3. CART DATA

let cart = JSON.parse(localStorage.getItem("freshCart")) || [];


// 4. DISPLAY PRODUCTS

function displayProducts(category = "All") {

    productContainer.innerHTML = "";

    const filteredProducts = category === "All"
        ? products
        : products.filter(product => product.category === category);

    filteredProducts.forEach(product => {

        const productCard = document.createElement("div");
        productCard.className = "product-card";

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <h4>₹${product.price}</h4>
            <button class="add-btn" data-id="${product.id}">
                Add to Cart
            </button>
        `;

        productContainer.appendChild(productCard);

    });

}


// 5. CATEGORY FILTERING

const categoryButtons = document.querySelectorAll(".category-card");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.category;

        displayProducts(selectedCategory);

    });

});


// 6. ADD TO CART

productContainer.addEventListener("click", event => {

    const button = event.target.closest(".add-btn");

    if (!button) return;

    const productId = Number(button.dataset.id);

    const selectedProduct = products.find(
        product => product.id === productId
    );

    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...selectedProduct,
            quantity: 1
        });
    }

    saveCart();

    displayCart();

    // Open cart after adding an item
    openModal(cartModal);

});


// 7. SAVE CART IN LOCAL STORAGE

function saveCart() {

    localStorage.setItem("freshCart", JSON.stringify(cart));

    updateCartCount();

}


// 8. UPDATE CART COUNT

function updateCartCount() {

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = count;

}


// 9. DISPLAY CART

function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

        totalAmount.textContent = "0";

        return;

    }

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>

            <div class="quantity-controls">
                <button data-action="decrease" data-id="${item.id}">−</button>

                <span>${item.quantity}</span>

                <button data-action="increase" data-id="${item.id}">+</button>

                <button data-action="remove" data-id="${item.id}">🗑️</button>
            </div>
        `;

        cartItems.appendChild(cartItem);

    });

    totalAmount.textContent = total;

}


// 10. INCREASE, DECREASE OR REMOVE ITEMS

cartItems.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (!button) return;

    const productId = Number(button.dataset.id);
    const action = button.dataset.action;

    const item = cart.find(product => product.id === productId);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    }

    else if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== productId);
        }
    }

    else if (action === "remove") {
        cart = cart.filter(product => product.id !== productId);
    }

    saveCart();
    displayCart();

});


// 11. OPEN AND CLOSE MODALS

function openModal(modal) {
    modal.style.display = "flex";
}

function closeModal(modal) {
    modal.style.display = "none";
}

document.querySelectorAll("[data-close]").forEach(button => {

    button.addEventListener("click", () => {

        const modal = document.getElementById(button.dataset.close);

        closeModal(modal);

    });

});

window.addEventListener("click", event => {

    if (event.target.classList.contains("modal")) {
        closeModal(event.target);
    }

});


// 12. LOGIN AND SIGN UP

let isLogin = true;

loginBtn.addEventListener("click", () => {
    openModal(loginModal);
});

document.getElementById("switchForm").addEventListener("click", event => {

    event.preventDefault();

    isLogin = !isLogin;

    document.getElementById("formTitle").textContent =
        isLogin ? "Welcome to FreshCart!" : "Create Your Account";

    document.getElementById("formSubtitle").textContent =
        isLogin ? "Login to continue shopping" : "Sign up to get started";

    document.getElementById("nameField").style.display =
        isLogin ? "none" : "block";

    document.getElementById("userName").required = !isLogin;

    document.getElementById("submitLogin").textContent =
        isLogin ? "Login" : "Sign Up";

    document.getElementById("switchMessage").textContent =
        isLogin ? "Don't have an account?" : "Already have an account?";

    document.getElementById("switchForm").textContent =
        isLogin ? "Sign Up" : "Login";

});

document.getElementById("loginForm").addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("userName").value.trim();
    const email = document.getElementById("userEmail").value.trim();
    const password = document.getElementById("userPassword").value;

    let users = JSON.parse(localStorage.getItem("freshCartUsers")) || [];

    if (isLogin) {

        const user = users.find(
            user => user.email === email && user.password === password
        );

        if (!user) {
            alert("Invalid email or password. Please sign up first.");
            return;
        }

        localStorage.setItem("freshCartUser", JSON.stringify(user));

        alert("Welcome back, " + user.name + "!");

    } else {

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            alert("An account with this email already exists.");
            return;
        }

        const newUser = {
            name: name,
            email: email,
            password: password
        };

        users.push(newUser);

        localStorage.setItem("freshCartUsers", JSON.stringify(users));
        localStorage.setItem("freshCartUser", JSON.stringify(newUser));

        alert("Account created successfully!");

    }

    closeModal(loginModal);

    document.getElementById("loginForm").reset();

    isLogin = true;

    document.getElementById("formTitle").textContent = "Welcome to FreshCart!";
    document.getElementById("formSubtitle").textContent = "Login to continue shopping";
    document.getElementById("nameField").style.display = "none";
    document.getElementById("userName").required = false;
    document.getElementById("submitLogin").textContent = "Login";
    document.getElementById("switchMessage").textContent = "Don't have an account?";
    document.getElementById("switchForm").textContent = "Sign Up";

    updateLoginButton();

});


// 13. UPDATE LOGIN BUTTON

function updateLoginButton() {

    const user = JSON.parse(localStorage.getItem("freshCartUser"));

    loginBtn.textContent = user
        ? "Hi, " + user.name.split(" ")[0]
        : "Login / Sign Up";

}


// 14. OPEN CART

cartBtn.addEventListener("click", () => {

    displayCart();

    openModal(cartModal);

});


// 15. PROCEED TO PAYMENT

document.getElementById("payBtn").addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const user = JSON.parse(localStorage.getItem("freshCartUser"));

    if (!user) {

        alert("Please login before checkout.");

        closeModal(cartModal);
        openModal(loginModal);

        return;

    }

    document.getElementById("checkoutAmount").textContent =
        cart.reduce((total, item) => total + item.price * item.quantity, 0);

    closeModal(cartModal);

    openModal(checkoutModal);

});


// 16. PLACE ORDER

document.getElementById("checkoutForm").addEventListener("submit", event => {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const user = JSON.parse(localStorage.getItem("freshCartUser"));

    if (!user) {
        alert("Please login first.");
        closeModal(checkoutModal);
        openModal(loginModal);
        return;
    }

    const address = document.getElementById("deliveryAddress").value;
    const phone = document.getElementById("phoneNumber").value;
    const payment = document.getElementById("paymentMethod").value;

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const order = {
        customer: user.name,
        email: user.email,
        address: address,
        phone: phone,
        paymentMethod: payment,
        items: [...cart],
        total: total,
        date: new Date().toLocaleString()
    };

    let orders = JSON.parse(localStorage.getItem("freshCartOrders")) || [];

    orders.push(order);

    localStorage.setItem("freshCartOrders", JSON.stringify(orders));

    // Clear cart after successful order placement
    cart = [];

    saveCart();

    closeModal(checkoutModal);

    document.getElementById("successMessage").textContent =
        "Thank you, " + user.name + "! Your order of ₹" + total +
        " has been placed successfully.";

    openModal(successModal);

    document.getElementById("checkoutForm").reset();

});


// 17. CONTINUE SHOPPING

document.getElementById("continueShopping").addEventListener("click", () => {

    closeModal(successModal);

    window.location.href = "#products";

});


// 18. INITIALIZE WEBSITE

displayProducts();

displayCart();

updateCartCount();

updateLoginButton();
