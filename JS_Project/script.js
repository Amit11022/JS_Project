let products = JSON.parse(localStorage.getItem("products")) || [];
let editId = null;

displayProducts();

// ADD PRODUCT
function addProduct() {
  let title = document.getElementById("title").value;
  let price = document.getElementById("price").value;
  let image = document.getElementById("image").value;
  let category = document.getElementById("category").value;

  if (!title || !price) {
    alert("Title and Price required!");
    return;
  }

  if (editId) {
    products = products.map(p => {
      if (p.id === editId) {
        return { id: editId, title, price: Number(price), image, category };
      }
      return p;
    });
    editId = null;
  } else {
    let product = {
      id: Date.now(),
      title,
      price: Number(price),
      image,
      category
    };
    products.push(product);
  }

  saveData();
  clearForm();
  displayProducts();
}

// DISPLAY PRODUCTS
function displayProducts(list = products) {
  let container = document.getElementById("productContainer");
  container.innerHTML = "";

  list.forEach(product => {
    container.innerHTML += `
      <div class="card">
        <img src="${product.image}" alt="">
        <h3>${product.title}</h3>
        <p>₹${product.price}</p>
        <p>${product.category}</p>
        <button class="edit" onclick="editProduct(${product.id})">Edit</button>
        <button class="delete" onclick="deleteProduct(${product.id})">Delete</button>
      </div>
    `;
  });
}

// DELETE
function deleteProduct(id) {
  products = products.filter(p => p.id !== id);
  saveData();
  displayProducts();
}

// EDIT
function editProduct(id) {
  let product = products.find(p => p.id === id);

  document.getElementById("title").value = product.title;
  document.getElementById("price").value = product.price;
  document.getElementById("image").value = product.image;
  document.getElementById("category").value = product.category;

  editId = id;
}

// SEARCH
function searchProduct() {
  let value = document.getElementById("search").value.toLowerCase();

  let filtered = products.filter(p =>
    p.title.toLowerCase().includes(value)
  );

  displayProducts(filtered);
}

// SORT
function sortProducts(type) {
  let sorted = [...products];

  if (type === "low") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (type === "high") {
    sorted.sort((a, b) => b.price - a.price);
  }

  displayProducts(sorted);
}

// FILTER
function filterCategory(cat) {
  if (!cat) {
    displayProducts();
    return;
  }

  let filtered = products.filter(p => p.category === cat);
  displayProducts(filtered);
}

// SAVE DATA
function saveData() {
  localStorage.setItem("products", JSON.stringify(products));
}

// CLEAR FORM
function clearForm() {
  document.getElementById("title").value = "";
  document.getElementById("price").value = "";
  document.getElementById("image").value = "";
  document.getElementById("category").value = "";
}