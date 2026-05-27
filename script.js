const productContainer =
document.getElementById("productContainer");

const cartContainer =
document.getElementById("cartContainer");

const totalItems =
document.getElementById("totalItems");

let cartCount = 0;

const products = [

  {
    id: 1,
    name: "Laptop",
    price: 70000
  },

  {
    id: 2,
    name: "Mobile",
    price: 30000
  },

  {
    id: 3,
    name: "Headphones",
    price: 2000
  },

  {
    id: 4,
    name: "Keyboard",
    price: 1500
  }

];

products.forEach(function(product){

  const productRow = `

    <div class="product">

      <p>
        ${product.name} - Rs:${product.price}
      </p>

      <button onclick="addToCart(
        '${product.name}',
        ${product.price}
      )">
        Add To Cart
      </button>

    </div>

  `;

  productContainer.insertAdjacentHTML(
    "beforeend",
    productRow
  );

});

function addToCart(name, price){

  cartCount++;

  totalItems.textContent =
  "Total Items: " + cartCount;

  const cartRow = `

    <div class="product">

      <p>
        ${name} - Rs:${price}
      </p>

      <button onclick="removeItem(this)">
        Remove
      </button>

    </div>

  `;

  cartContainer.insertAdjacentHTML(
    "beforeend",
    cartRow
  );

}

function removeItem(button){

  button.parentElement.remove();

  cartCount--;

  totalItems.textContent =
  "Total Items: " + cartCount;

}