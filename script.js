let cartCount = 0;

function addCart() {
    cartCount++;
    document.getElementById("count").innerText = cartCount;
    alert("Product added to cart!");
}

// Search Products
const searchInput = document.getElementById("search");

searchInput.addEventListener("keyup", function () {

    const value = searchInput.value.toLowerCase();

    const products = document.querySelectorAll(".card");

    products.forEach(function (product) {

        const productName = product.querySelector("h3").innerText.toLowerCase();

        if (productName.includes(value)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

});

// Shop Now Button
const shopBtn = document.querySelector(".banner button");

shopBtn.addEventListener("click", function () {

    document.querySelector(".products").scrollIntoView({
        behavior: "smooth"
    });

});