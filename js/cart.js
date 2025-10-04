document.addEventListener("DOMContentLoaded", () => {
  renderCart();
});

function getCart() {
  return JSON.parse(localStorage.getItem("rykaniasCart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("rykaniasCart", JSON.stringify(cart));
}

function renderCart() {
  const cart = getCart();
  const container = document.getElementById("cart-items");
  if (!container) return;

  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    document.getElementById("cart-total").textContent = "Rs 0";
    return;
  }

  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
cartItem.innerHTML = `
  <div style="display: flex; align-items: center; gap: 15px; padding: 10px; border-bottom: 1px solid #ddd;">
    <img src="${item.image || item.img}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 6px;" />
    <div style="flex: 1;">
      <p class="cart-item-name" style="margin: 0; font-weight: bold; font-size: 1.1rem;">${item.name}</p>
      <p style="margin: 5px 0; color: #666;">Quantity: ${item.quantity}</p>
      <p class="cart-item-price" style="margin: 0; font-weight: bold; color: #b8860b;">Rs ${item.price * item.quantity}</p>
    </div>
    <button class="remove-btn" aria-label="Remove item" style="background: #c62828; color: #fff; border: none; padding: 8px 12px; border-radius: 4px; cursor: pointer;">Remove</button>
  </div>
`;



    cartItem.querySelector(".remove-btn").addEventListener("click", () => {
      removeItemFromCart(item.id);
    });

    container.appendChild(cartItem);
  });

  document.getElementById("cart-total").textContent = `Rs ${total}`;
}

function removeItemFromCart(id) {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== id);
  saveCart(cart);
  renderCart();
}

document.addEventListener("DOMContentLoaded", function () {
  const addToCartBtn = document.querySelector('[data-add-to-cart]');

  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", function () {
      const product = {
        name: document.getElementById("product-name").textContent,
        price: document.getElementById("product-price").textContent,
        image: document.getElementById("product-image").src,
        quantity: 1
      };

      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push(product);
      localStorage.setItem("cart", JSON.stringify(cart));

      alert("Added to cart!");
    });
  }
});
