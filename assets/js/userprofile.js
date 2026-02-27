/* ======================================================
   1️⃣ THEME SYSTEM
====================================================== */

const themeToggle = document.getElementById('theme-toggle');

// Apply saved theme on load
const savedTheme = localStorage.getItem('theme') || 'light';
document.body.setAttribute('data-theme', savedTheme);

if (savedTheme === 'dark') {
    themeToggle.classList.remove('fa-moon');
    themeToggle.classList.add('fa-sun');
} else {
    themeToggle.classList.remove('fa-sun');
    themeToggle.classList.add('fa-moon');
}

// Toggle theme
themeToggle.addEventListener('click', () => {

    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    if (newTheme === 'dark') {
        themeToggle.classList.remove('fa-moon');
        themeToggle.classList.add('fa-sun');
    } else {
        themeToggle.classList.remove('fa-sun');
        themeToggle.classList.add('fa-moon');
    }
});

/* ======================================================
   2️⃣ USER PROFILE SYSTEM
   Username ko save & load karta hai
====================================================== */

function loadUser(){
    const savedName = localStorage.getItem("username");

    if(savedName){
        document.getElementById("usernameDisplay").innerText = savedName;
    }
}

// Page load par user load
loadUser();


/* ======================================================
   3️⃣ LOGOUT SYSTEM
====================================================== */

function logout(){
    const confirmLogout = confirm("Are you sure you want to logout?");
    if(confirmLogout){
        localStorage.clear();
        location.reload();
    }
}


/* ======================================================
   4️⃣ CART SYSTEM
   Cart localStorage se load hota hai
====================================================== */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function toggleCart(){
    document.getElementById("cartSidebar").classList.toggle("active");
    displayCart();
}

function displayCart(){

    const container = document.getElementById('cart-items-container');
    container.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        container.innerHTML += `
    <div class="cart-item d-flex align-items-center justify-content-between mb-3">
        <img src="${item.image}" class="rounded" width="50" height="50" style="object-fit: cover;">
        <div class="ms-3 flex-grow-1">
            <h6 class="mb-0 small fw-bold">${item.name}</h6>
            <p class="x-small text-muted mb-0">₹${item.price.toLocaleString()} x ${item.quantity}</p>
        </div>
        <button class="btn btn-sm text-danger border-0" onclick="removeFromCart(${index})">
            <i class="fa-solid fa-trash-can"></i>
        </button>
    </div>
`;
    });

    document.getElementById('cart-total').innerText = "₹" + total;

}


/* ===========================
   ✅ UPDATED EMPTY CART FIX
=========================== */

document.addEventListener("click", function(event) {
   const checkoutButton = event.target.closest("#checkout-btn");

    if (!checkoutButton) return;
    if (cart.length === 0) {
        event.preventDefault();   // sirf default action roko
        showToast("Your cart is empty! Please add items before checkout.");
    }

});

function showToast(message) {
    const toastEl = document.getElementById("toast");
    const toastMessage = document.getElementById("toast-message");

    toastMessage.innerText = message;
    toastEl.classList.add("show");

    setTimeout(() => {
        toastEl.classList.remove("show");
    }, 3000);
}

function addToCart(product) {
    const existingItem = cart.find(item => item.name === product.name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
    
    document.getElementById("cartSidebar").classList.add("active");
}

function removeFromCart(index){
    cart.splice(index,1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Initial cart load
displayCart();
