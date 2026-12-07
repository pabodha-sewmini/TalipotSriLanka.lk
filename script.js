// Welcome Message
alert("Welcome to Talipot Leaf Products!");

// Navigation Menu
document.addEventListener("DOMContentLoaded", function () {

    // Smooth scrolling
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(function(link) {
        link.addEventListener("click", function(event) {
            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Product message
    const products = document.querySelectorAll("li");

    products.forEach(function(product) {
        product.addEventListener("click", function() {
            alert("Thank you for your interest in " +
                  this.textContent + "!");
        });
    });

});

// Footer year
const year = new Date().getFullYear();

console.log("Talipot Leaf Products - " + year);
