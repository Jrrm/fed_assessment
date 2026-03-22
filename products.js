// DATA JSON
const data = {
    "product": [
        {
            "image": "photos/cable-signature-passion-bangle.png",
            "name": "Cable Signature Passion Bangle",
            "brand": "Charriol",
            "price": "₱10500",
            "desc": ["Steel", "Yellow Gold", "S, M, L, XL"]
        },
        {
            "image": "photos/celtic-barrel-bangle.png",
            "name": "Celtic Barrel Bangle",
            "brand": "Charriol",
            "price": "₱8900",
            "desc": ["Steel", "Steel", "S, M, L, XL"]
        },
        {
            "image": "photos/celtic-bourse-bangle.png",
            "name": "Celtic Bourse Bangle",
            "brand": "Charriol",
            "price": "₱10900",
            "desc": ["Steel", "Yellow Gold", "S, M, L"]
        },
        {
            "image": "photos/celtic-knot-bangle.png",
            "name": "Celtic Knot Bangle",
            "brand": "Charriol",
            "price": "₱13100",
            "desc": ["Yellow Gold", "Steel", "S, M, L"]
        },
        {
            "image": "photos/celtic-urban-bangle.png",
            "name": "Celtic Urban Bangle",
            "brand": "Charriol",
            "price": "₱16300",
            "desc": ["Black & Blue", "Steel", "S, M, L, XL"]
        },
        {
            "image": "photos/forever-magnifique-necklace-40-zirconia.png",
            "name": "Forever Magnifique Necklace 40 Zirconia",
            "brand": "Charriol",
            "price": "₱15300",
            "desc": ["Yellow Gold", "Yellow Gold", "40cm to 50cm"]
        }
    ]
};

{
// PRODUCT CONTAINER
const productContainer = document.getElementById("productContainer");

data.product.forEach(products => {
    const productCard = document.createElement("div");
    productCard.classList.add("charriol-card");

    productCard.innerHTML = `
                <img class="image" src="${products.image}" alt="${products.name}">
                <div class="content">
                    <h2 class="name">${products.name}</h2>
                    <p class="brand">${products.brand}</p>
                    <p class="desc">${products.desc.join(", ")}</p>
                    <p class="price">${products.price}</p>
                    <button class="add-to-cart">Add to Cart</button>
                </div>`;

    const button = productCard.querySelector(".add-to-cart");

    button.addEventListener("click", () => {
        addToCart(products.name);
    });

    productContainer.appendChild(productCard);
});
}

// SHOW ADD TO CART MESSAGE
function showOrderPlaced(order) {
    document.getElementById("alertMessage").textContent = order;
    document.getElementById("customAlert").style.display = "flex";
}

function closeOrderPlaced() {
    document.getElementById("customAlert").style.display = "none";
}

function addToCart(productName) {
    showOrderPlaced(productName + " added to cart")
}

// SHOW CART CONTENT
{
    let cart = [];
    
    function addToCart(productName) {
        const product = data.product.find(p => p.name === productName);

        cart.push(product);

        updateCartUI();
        showOrderPlaced(productName + " added to cart");
    }

    function updateCartUI() {
        const cartGrid = document.getElementById("cartGrid");
        const cartCount = document.getElementById("cartCount");
        const cartTotal = document.getElementById("cartTotal");

        cartGrid.innerHTML = "";

        let total = 0;

        cartCount.textContent = `Number of items in the cart: ${cart.length}`;
       
        cart.forEach(products => {
            const card = document.createElement("div");
            card.classList.add("cart-card");

            card.innerHTML = `
            <img src="${products.image}" alt="${products.name}">
            <p><strong>Name:</strong> ${products.name}</p>
            <p><strong>Price:</strong> ${products.price}</p>
        `;
            
            cartGrid.appendChild(card);

            const price = parseFloat(products.price.replace("₱", ""));
            total += price;
        });

        cartTotal.textContent = total.toLocaleString();
    }

    document.getElementById("cart").addEventListener("click", openCart);

    function openCart() {
        document.getElementById("cartModal").style.display = "flex";
    }

    function closeCart() {
        document.getElementById("cartModal").style.display = "none";
    }
}

// SLIDESHOW
{
let slides = document.querySelectorAll(".slide");
let currentIndex = 0;
let interval;

// Show slide
function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));

    currentIndex = (index + slides.length) % slides.length;
    slides[currentIndex].classList.add("active");
}

// Next / Prev
function nextSlide() {
    showSlide(currentIndex + 1);
}

function prevSlide() {
    showSlide(currentIndex - 1);
}

// Auto slide
function startAutoSlide() {
    interval = setInterval(nextSlide, 3000); // 3 seconds
}

function stopAutoSlide() {
    clearInterval(interval);
}

// Button events
document.querySelector(".next").addEventListener("click", nextSlide);
document.querySelector(".prev").addEventListener("click", prevSlide);

// Hover pause
const slideshow = document.getElementById("slideShow");

slideshow.addEventListener("mouseenter", stopAutoSlide);
slideshow.addEventListener("mouseleave", startAutoSlide);

// Start autoplay
startAutoSlide();
}