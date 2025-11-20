// A constant array of available products (cannot be reassigned)
const products = [
    { id: 1, name: "totebag", price: 15 },
    { id: 2, name: "hat", price: 10 },
    { id: 3, name: "t-shirt", price: 25 },
    { id: 4, name: "shoes", price: 50 }
];

// Load saved cart from LocalStorage (if any), or start with an empty array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count in UI on page load
updateCartCount();

// Add event listeners to all "Add to Cart" buttons
document.querySelectorAll(".add-to-cart").forEach((button, index) => {
    button.addEventListener("click", () => {
        const product = products[index]; // get product from the list by index

        // Check if product already in cart
        let existing = cart.find(item => item.id === product.id);

        if (existing) {
            existing.quantity += 1; // increase quantity
        } else {
            // Add new product to cart with quantity 1
            cart.push({ ...product, quantity: 1 });
        }

        // Save updated cart to LocalStorage
        localStorage.setItem("cart", JSON.stringify(cart));

        // Update the cart count display
        updateCartCount();

        // Show a success message
        alert(`${product.name} added to cart!`);
    });
});

// Function to update the cart count in the UI
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cart-count").textContent = count;
}