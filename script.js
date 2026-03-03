// Variabel untuk menyimpan jumlah total produk
var totalProducts = 0;

// Array untuk menyimpan produk di keranjang
var cartItems = [];

// Function to handle addition of items to cart
function addToCart(itemName, itemPrice, imageUrl) {
  // Tambahkan produk ke array cartItems
  cartItems.push({
    name: itemName,
    price: itemPrice,
    image: imageUrl
  });

  // Tambahkan total produk
  totalProducts++;

  // Update tampilan jumlah total produk di logo keranjang
  var cartItemCount = document.getElementById('cart-item-count');
  cartItemCount.textContent = totalProducts;

  // Create new list item for the cart
  var newItem = document.createElement('li');

  // Create image element
  var itemImage = document.createElement('img');
  itemImage.src = imageUrl;
  itemImage.alt = itemName;
  itemImage.width = '50'; // Adjust width as needed
  newItem.appendChild(itemImage);

  // Create span for item name
  var itemNameSpan = document.createElement('span');
  itemNameSpan.textContent = itemName;
  itemNameSpan.style.marginRight = '10px'; // Add margin to create space between text and delete button
  newItem.appendChild(itemNameSpan);

  // Create span for item price
  var itemPriceSpan = document.createElement('span');
  itemPriceSpan.textContent = '$' + itemPrice.toFixed(2);
  newItem.appendChild(itemPriceSpan);

  // Create span for delete button
  var deleteBtnSpan = document.createElement('span');
  deleteBtnSpan.classList.add('deleteBtn'); // Add delete button class for styling

  // Insert trash icon image with style attribute
  deleteBtnSpan.innerHTML = '<img src="https://tse2.mm.bing.net/th?id=OIP.wGTui22rK-NybkfwNS_QTQAAAA&pid=Api&P=0&h=180" alt="Delete" style="width: 20px; margin-right: 115px;">';

  // Add event listener to delete button
  deleteBtnSpan.addEventListener('click', function() {
    // Hapus produk dari array cartItems
    var index = cartItems.findIndex(item => item.name === itemName);
    cartItems.splice(index, 1);

    newItem.parentNode.removeChild(newItem);
    updateTotal();
    totalProducts--; // Kurangi total produk
    cartItemCount.textContent = totalProducts; // Update tampilan jumlah total produk di logo keranjang
  });

  newItem.appendChild(deleteBtnSpan);

  // Add new item to the cart
  var itemList = document.getElementById('itemList');
  itemList.appendChild(newItem);

  // Update total
  updateTotal();
}

// Function to update total price
function updateTotal() {
  var total = 0;
  // Iterasi semua item di dalam keranjang dan tambahkan harganya ke total
  cartItems.forEach(function(item) {
    total += item.price;
  });

  var totalElement = document.getElementById('cart-total');
  totalElement.textContent = '$' + total.toFixed(2);
}
// Function to check if a product is already in the cart
function isProductInCart(itemName) {
  return cartItems.some(item => item.name === itemName);
}

// Function to calculate total price of products in the cart
function calculateTotalPrice() {
  var totalPrice = 0;
  cartItems.forEach(function(item) {
    totalPrice += item.price;
  });
  return totalPrice;
}

// Function to handle login input data
function handleLogin(username, password) {
  if (username === "admin" && password === "admin123") {
    alert("Login successful!");
  } else {
    alert("Incorrect username or password. Please try again.");
  }
}

// Function to handle arithmetic operation
function arithmeticOperation(operation, operand1, operand2) {
  switch (operation) {
    case '+':
      return operand1 + operand2;
    case '-':
      return operand1 - operand2;
    case '*':
      return operand1 * operand2;
    case '/':
      return operand1 / operand2;
    default:
      return NaN; // Invalid operation
  }
}
// Update tampilan jumlah total produk di logo keranjang
function updateCartItemCount() {
  var cartItemCount = document.getElementById('cart-item-count');
  cartItemCount.textContent = totalProducts;

  // Simpan nilai total produk ke dalam local storage
  localStorage.setItem('cartTotal', totalProducts);
}

// Ketika halaman dimuat, periksa apakah ada nilai total produk yang tersimpan di local storage
window.onload = function() {
  var storedTotal = localStorage.getItem('cartTotal');
  if (storedTotal) {
    totalProducts = parseInt(storedTotal);
    updateCartItemCount();
  }
};
// Contoh penggunaan percabangan IF-ELSE
if (totalProducts > 0) {
  console.log("Keranjang tidak kosong");
} else {
  console.log("Keranjang kosong");
}

// Contoh penggunaan percabangan SWITCH
var day = new Date().getDay();
switch (day) {
  case 0:
      console.log("Minggu");
      break;
  case 1:
      console.log("Senin");
      break;
  case 2:
      console.log("Selasa");
      break;
  case 3:
      console.log("Rabu");
      break;
  case 4:
      console.log("Kamis");
      break;
  case 5:
      console.log("Jumat");
      break;
  case 6:
      console.log("Sabtu");
      break;
  default:
      console.log("Hari tidak valid");
}
var isLoggedIn = true;
if (isLoggedIn) {
    console.log("Pengguna sudah login");
} else {
    console.log("Pengguna belum login");
}

