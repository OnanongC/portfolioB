// ── Helpers (provided — do not modify) ──────────────────────────────────────
//
// These four functions manage the loading indicator and error panel in index.html.
// Read them now so you know what they do — you will call them in Tasks 3–5.

function showLoading() {
  document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
  document.getElementById('loading').style.display = 'none';
}

function showError(message) {
  const errorEl  = document.getElementById('error');
  const messageEl = document.getElementById('error-message');
  errorEl.style.display  = 'block';
  messageEl.textContent  = message;
}

function hideError() {
  const errorEl  = document.getElementById('error');
  const messageEl = document.getElementById('error-message');
  errorEl.style.display  = 'none';
  messageEl.textContent  = '';
}


// ── Task 1 – fetchProducts ──────────────────────────────────────────────────────

async function fetchProducts() {
  // TODO: Fetch products from the dummyjson.com API.
  // URL: https://dummyjson.com/products
  //
  // Your code should:
  //   1. Call fetch() with the URL above, using await
  const response = await fetch('https://dummyjson.com/products');
  //   2. Check response.ok — fetch() does NOT throw on 404 or 500, only on
  //      network failures. If response.ok is false, throw a new Error that
  //      includes response.status in the message
  if (!response.ok) { 
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  //   3. Call .json() on the response to parse the body, using await again and store //      it in a local variable data
    const data = await response.json();
  //   4. Return the resulting array products from the local variable data 
  return data.products;
}

// ── Task 2 – displayProducts ────────────────────────────────────────────────────

function displayProducts(products) {
  // TODO: Render each product as a card inside the #product-list element.
  //
  // Steps:
  //   1. Get the container element: document.getElementById('product-list')
  const container = document.getElementById('product-list');
  //   2. Clear any existing content: container.innerHTML = ''
    container.innerHTML = '';
  //   3. Loop over the products array using forEach
  products.forEach(function (product) {
  //   4. For each product, create a <div> element and set its className to   
  //      'product-card'
  const card = document.createElement('div');
  card.className = 'product-card';
  //   5. Add the product's category and title to the card
  const title = document.createElement('h2');
  title.textContent = product.title;

  const category = document.createElement('p');
  category.textContent = `Category: ${product.category}`;

  const price = document.createElement('p');
  category.className = 'product-category';
  category.textContent = product.category;

  card.appendChild(title);
  card.appendChild(category);

  //   6. Append each card to the container
    container.appendChild(card);
  });

}

// ── Tasks 3–5 – loadProducts ────────────────────────────────────────────────────

async function loadProducts() {
// Task 5: show the loading indicator before the try block
  showLoading();
  // Task 4: try/catch for error handling
  try {
    hideError();

    // Task 3: call fetchProducts and then displayProducts
    const products = await fetchProducts();
    displayProducts(products);
  } catch (error) {
    console.error(error);
    showError('Unable to load products. Please check your connection and try again.');
  } finally {
    // Task 5: always hide the loading indicator, success or failure
    hideLoading();
  }
}


// ── Initialisation ───────────────────────────────────────────────────────────

// TODO Task 3: call loadProducts() here so it runs when the page loads.
loadProducts();
// Task 6
//── Task 6 Extension – Dog Picture API ──────────────────────────────────────────
//
// Endpoint: https://dog.ceo/api/breeds/image/random
// Response shape:
//   {
//     "message": "https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg",
//     "status": "success"
//   }
// The image URL is in the "message" field.

// Step 3 – fetch a random dog and return the parsed JSON
async function fetchDog() {
  const response = await fetch('https://dog.ceo/api/breeds/image/random');

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();

  if (data.status !== 'success') {
    throw new Error('Dog API returned an unsuccessful status');
  }

  return data;
}

// Step 5 – pull the breed out of the image URL
// e.g. ".../breeds/hound-afghan/n02088094_1003.jpg" → "Afghan Hound"
function getBreedFromUrl(url) {
  const breedSegment = url.split('/breeds/')[1].split('/')[0]; // "hound-afghan"

  // The API writes sub-breeds as "breed-subbreed", so reverse them to read naturally
  return breedSegment
    .split('-')
    .reverse()
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Step 4 – show the dog image with its breed as a caption above it
function displayDog(data) {
  const container = document.getElementById('dog-container');

  // Replace the previous dog rather than adding another one below it
  container.innerHTML = '';

  const imageUrl = data.message;
  const breed = getBreedFromUrl(imageUrl);

  const caption = document.createElement('h3');
  caption.textContent = breed;

  const img = document.createElement('img');
  img.src = imageUrl;
  img.alt = `A ${breed} dog`;
  img.className = 'dog-image';

  container.appendChild(caption);
  container.appendChild(img);
}

// Step 7 – loading state that targets only the dog section
function showDogLoading() {
  document.getElementById('dog-loading').style.display = 'block';
}

function hideDogLoading() {
  document.getElementById('dog-loading').style.display = 'none';
}

// Step 6 – fetch, display, and handle errors in the DOM (no alert)
async function loadDog() {
  const errorEl = document.getElementById('dog-error');
  errorEl.textContent = '';
  errorEl.style.display = 'none';

  showDogLoading();

  try {
    const data = await fetchDog();
    displayDog(data);
  } catch (error) {
    console.error(error);
    document.getElementById('dog-container').innerHTML = '';
    errorEl.textContent = 'Sorry, we couldn\'t fetch a dog right now. Please try again.';
    errorEl.style.display = 'block';
  } finally {
    hideDogLoading();
  }
}

// Step 8 – click listener on the button
document.getElementById('dog-btn').addEventListener('click', loadDog);