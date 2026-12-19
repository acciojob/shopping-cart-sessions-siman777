// This is the boilerplate code given for you
// You can modify this code
// Product data
const products = [
  { id: 1, name: "Product 1", price: 10 },
  { id: 2, name: "Product 2", price: 20 },
  { id: 3, name: "Product 3", price: 30 },
  { id: 4, name: "Product 4", price: 40 },
  { id: 5, name: "Product 5", price: 50 },
];

// DOM elements
const productList = document.getElementById("product-list");

// Render product list
function renderProducts() {
  products.forEach((product) => {
    const li = document.createElement("li");
    li.innerHTML = `${product.name} - $${product.price} <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>`;
    productList.appendChild(li);
  });
}

const cartList = document.querySelector("#cart-list");
const clearCartBtn = document.querySelector("#clear-cart-btn");
let cart =JSON.parse(sessionStorage.getItem("cart")) || [];

productList.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-to-cart-btn")) {
    let id = e.target.dataset.id;
    id = Number(id);
    addToCart(id);
  }
})

cartList.addEventListener("click",(e)=>{
  if(e.target.classList.contains("remove-to-cart-btn")){
    let id=e.target.dataset.id;
    id=Number(id);
    removeFromCart(id);
  }
})


clearCartBtn.addEventListener("click",clearCart)

// Render cart list
function renderCart() {
  cartList.innerHTML = "";
  cart.forEach((product) => {
    const li = document.createElement("li");
    li.innerHTML = `${product.name} - $${product.price} <button class="remove-to-cart-btn" data-id="${product.id}">Remove to Cart</button>`;
    cartList.appendChild(li);
  });
}

// Add item to cart
function addToCart(productId) {
  products.map((product) => {
    if (product.id === productId) {
      cart.push(product);
      saveData();
      renderCart();
      return;
    }
  })
}

// Remove item from cart
function removeFromCart(productId) { 
  const index=cart.findIndex((product)=>product.id===productId);
  if(index!==-1){
    cart.splice(index,1);
    saveData();
    renderCart();
  }
}

// Clear cart
function clearCart() {
  cart=[];
  saveData();
  renderCart();
 }

 
function saveData(){
  sessionStorage.setItem("cart",JSON.stringify(cart));
} 

// Initial render
renderProducts();
renderCart();
