const apiBase = "https://dummyjson.com/products";
const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const counter = document.getElementById("counter");

async function loadProducts(url = apiBase) {
  const res = await fetch(url);
  const data = await res.json();

  displayProducts(data.products);
  counter.textContent = `Showing ${data.products.length} of ${data.total} products`;
}

function displayProducts(products) {
  productList.innerHTML = "";

  products.forEach(prod => {
    const card = document.createElement("div");
    card.className = "card";

card.innerHTML = `
  <h3 class="product-title">${prod.title}</h3>

  <div class="image-container">
    <img src="${prod.thumbnail}" alt="${prod.title}">
  </div>

  <div class="price">$${prod.price}</div>
  <div class="category">${prod.category}</div>
  <div class="stock">In Stock (${prod.stock})</div>
`;

    card.addEventListener("click", () => {
      window.location.href = `detail.html?id=${prod.id}`;
    });

    productList.appendChild(card);
  });
}

searchInput.addEventListener("keyup", () => {
  const query = searchInput.value.trim();
  if (query) {
    loadProducts(`${apiBase}/search?q=${query}`);
  } else {
    loadProducts();
  }
});

function formatCategory(cat) {
  return cat.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
}

loadProducts();
