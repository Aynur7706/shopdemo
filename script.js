let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartCounter = document.getElementById("cart-count");
const addButtons = document.querySelectorAll(".add-to-cart");

cartCounter.textContent = cart.length;

// Məhsulu əlavə et
addButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.parentElement;
    const product = {
      name: card.dataset.name,
      price: card.dataset.price
    };

    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    cartCounter.textContent = cart.length;
  });
});

// Slider
const slider = document.querySelector(".slider-container");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

next.addEventListener("click", () => {
  slider.scrollBy({ left: 270, behavior: "smooth" }); 
});

prev.addEventListener("click", () => {
  slider.scrollBy({ left: -270, behavior: "smooth" });
});
