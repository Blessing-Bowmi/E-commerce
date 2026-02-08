let cartCount = 0;
let wishCount = 0;

function addToCart(item) {
    cartCount++;
    document.getElementById("cartCount").innerText = cartCount;
    alert(item+ " added to cart 🛒");
}

function addLike(item) {
    wishCount++;
    document.getElementById("likeCount").innerText = wishCount;
    alert(item+" added to wishlist ❤️");
}
