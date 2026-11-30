const buttons = document.querySelectorAll(".cart-button");

for (const button of buttons) {
    button.addEventListener("click", function() {
        localStorage.setItem(button.dataset.item, "yes");
        button.textContent = "Added to cart"
    });
}