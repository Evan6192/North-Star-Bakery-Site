const cartItems = document.querySelectorAll("#wishlist li");
const clearButton = document.getElementById("clear-cart");

// available producst & saved products
const productNames = [
    "Sourdough",
    "Whole Grain Bread",
    "Croissants",
    "Seasonal Pastries",
    "Custom Cake",
];

let savedProducts = [];
function loadCart() {
    savedProducts = [];

    for (const name of productNames) {
        if (localStorage.getItem(name) === "yes") {
            savedProducts.push(name);
        }
    }

    // show saved products
    for (const item of cartItems) {
        if (savedProducts.includes(item.dataset.item)) {
            item.hidden = false;
        } else {
            item.hidden = true;
        }
    }
}

function clearCart() {
    for (const name of productNames) {
        localStorage.removeItem(name);
    }

    loadCart();
}

clearButton.addEventListener("click",
clearCart);
loadCart();