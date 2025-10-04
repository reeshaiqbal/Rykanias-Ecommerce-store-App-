const products = [
  { id: 1, category: 'rings', title: 'Gold-Plated Elegant Ring', price: 6500, img: 'assets/images/ring.jpg', description: 'A stunning gold-plated ring crafted with elegance and style. <strong>(in stock)</strong>' },
  { id: 2, category: 'bracelets', title: 'Stylish Silver Bracelet', price: 4200, img: 'assets/images/Silver Bracelet.jpg', description: 'A sleek silver bracelet perfect for every occasion. <strong>(in stock)</strong>' },
  { id: 3, category: 'pendants', title: 'Diamond Pendant', price: 9800, img: 'assets/images/Diamond pendant.jpg', description: 'Exquisite diamond pendant to enhance your elegance. <strong>(in stock)</strong>' },
  { id: 4, category: 'pendants', title: 'Gold Pendant', price: 9800, img: 'assets/images/gold pendant.jpg', description: 'Beautiful gold pendant with a classic design. <strong>(in stock)</strong>' },
  { id: 5, category: 'earrings', title: 'Gold Earrings', price: 9800, img: 'assets/images/gold earrings.jpg', description: 'Elegant gold earrings to complete your look. <strong>(in stock)</strong>' },
  { id: 6, category: 'bracelets', title: 'Gold Bracelet', price: 9800, img: 'assets/images/Gold Bracelet.jpg', description: 'Luxurious gold bracelet handcrafted to perfection. <strong>(in stock)</strong>' },
  { id: 7, category: 'necklaces', title: 'Pearl Choker Necklace', price: 7900, img: 'assets/images/pearl chocker necklace.jpg', description: 'Timeless pearl choker necklace that adds sophistication. <strong>(in stock)</strong>' },
  { id: 8, category: 'anklets', title: 'Silver Stars Anklet', price: 2800, img: 'assets/images/Stars anklet.jpg', description: 'Charming silver anklet adorned with star shapes. <strong>(in stock)</strong>' },
  { id: 9, category: 'necklaces', title: 'Pearl Choker Necklace', price: 7900, img: 'assets/images/pearl chocker necklace 1.jpg', description: 'Classic pearl choker necklace for elegant occasions. <strong>(in stock)</strong>' },
  { id: 10, category: 'nose-rings', title: 'Traditional Gold Nose Ring', price: 1200, img: 'assets/images/gold nose ring.jpg', description: 'Traditional gold nose ring with cultural significance. <strong>(in stock)</strong>' },
  { id: 11, category: 'necklaces', title: 'Pearl Choker Necklace', price: 7900, img: 'assets/images/pearl chocker necklace 2.jpg', description: 'Elegant pearl necklace to elevate your style. <strong>(in stock)</strong>' },
  { id: 12, category: 'earrings', title: 'Emerald Gemstone Earrings', price: 5600, img: 'assets/images/Emerald earrings.jpg', description: 'Gorgeous emerald gemstone earrings that dazzle. <strong>(in stock)</strong>' },
  { id: 13, category: 'pendants', title: 'Gold Pendant Droplet Shape', price: 5600, img: 'assets/images/gold pendant droplet.jpg', description: 'Gold pendant with a delicate droplet design. <strong>(in stock)</strong>' },
  { id: 14, category: 'nose-rings', title: 'Diamond Nose Ring', price: 1200, img: 'assets/images/diamond nose ring.jpg', description: 'Sparkling diamond nose ring for special occasions. <strong>(in stock)</strong>' },
  { id: 15, category: 'pendants', title: 'Pendant', price: 5600, img: 'assets/images/pendat.jpg', description: 'Simple yet elegant pendant to suit any style. <strong>(in stock)</strong>' },
  { id: 16, category: 'pendants', title: 'Ball Pendant', price: 5600, img: 'assets/images/ball pendant.jpg', description: 'Round ball pendant with a smooth finish. <strong>(in stock)</strong>' },
  { id: 17, category: 'bracelets', title: 'Sleek Silver Bracelet', price: 4200, img: 'assets/images/silver bracelet 2.jpg', description: 'Modern silver bracelet with a sleek look. <strong>(in stock)</strong>' },
  { id: 18, category: 'anklets', title: 'Silver Flowers Anklet', price: 2800, img: 'assets/images/Flower anklet.jpg', description: 'Delicate anklet with silver flower accents. <strong>(in stock)</strong>' },
  { id: 19, category: 'anklets', title: 'Silver Anklet', price: 2800, img: 'assets/images/Round anklet.jpg', description: 'Classic silver anklet for everyday wear. <strong>(in stock)</strong>' },
  { id: 20, category: 'bracelets', title: 'Silver Bracelet', price: 4200, img: 'assets/images/Silver bracelet 1.jpg', description: 'Elegant silver bracelet with timeless appeal. <strong>(in stock)</strong>' }
];


// Get product ID from URL
function getProductIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get('id'));
}

// Render product details
function renderProductDetails(product) {
  const container = document.getElementById('product-detail');
  if (!product) {
    container.innerHTML = '<p>Product not found.</p>';
    return;
  }

  const availabilityText = product.inStock ? '<span style="color:green;">In Stock</span>' : '<span style="color:red;">Out of Stock</span>';

container.innerHTML = `
  <img src="${product.img}" alt="${product.title}" />
  <div class="product-info">
    <h1>${product.title}</h1>
    <p class="price">Rs ${product.price}</p>
    <p class="description">${product.description}</p>
    <button id="add-to-cart-btn">Add to Cart</button>
  </div>
`;

document.getElementById("add-to-cart-btn").addEventListener("click", () => {
  addToCart(product);
});

}

// Add product to localStorage cart
function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem("rykaniasCart")) || [];
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
  id: product.id,
  name: product.title, // ✅ FIXED
  price: product.price,
  quantity: 1,
  image: product.img
});
  }

  localStorage.setItem("rykaniasCart", JSON.stringify(cart));
  alert("Added to cart!");
}

// On page load
document.addEventListener('DOMContentLoaded', () => {
  const productId = getProductIdFromURL();
  const product = products.find(p => p.id === productId);
  renderProductDetails(product);
});

//html code
