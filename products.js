// DATA JSON
const data = {
    "product": [
        {
            "image": "photos/cable-signature-passion-bangle.png",
            "name": "Cable Signature Passion Bangle",
            "brand": "Charriol",
            "price": "₱10500",
            "design": ["Steel", "Yellow Gold"],
            "size": ["S", "M", "L", "XL"]
        },
        {
            "image": "photos/celtic-barrel-bangle.png",
            "name": "Celtic Barrel Bangle",
            "brand": "Charriol",
            "price": "₱8900",
            "design": ["Steel", "Steel"],
            "size": ["S", "M", "L", "XL"]
        },
        {
            "image": "photos/celtic-bourse-bangle.png",
            "name": "Celtic Bourse Bangle",
            "brand": "Charriol",
            "price": "₱10900",
            "design": ["Steel", "Yellow Gold"],
            "size": ["S", "M", "L"]
        },
        {
            "image": "photos/celtic-knot-bangle.png",
            "name": "Celtic Knot Bangle",
            "brand": "Charriol",
            "price": "₱13100",
            "design": ["Yellow Gold", "Steel"],
            "size": ["S", "M", "L"]
        },
        {
            "image": "photos/celtic-urban-bangle.png",
            "name": "Celtic Urban Bangle",
            "brand": "Charriol",
            "price": "₱16300",
            "design": ["Black & Blue", "Steel"],
            "size": ["S", "M", "L", "XL"]
        },
        {
            "image": "photos/forever-magnifique-necklace-40-zirconia.png",
            "name": "Forever Magnifique Necklace 40 Zirconia",
            "brand": "Charriol",
            "price": "₱15300",
            "design": ["Yellow Gold", "Yellow Gold"],
            "size": ["40cm to 50cm"]
        }
    ]
};

// GLOBAL CART STATE
let cart = [];

// DOM LOADER
document.addEventListener("DOMContentLoaded", () => {
    const productContainer = document.getElementById("productContainer");

    if (productContainer) {
        data.product.forEach(product => {
            const productCard = document.createElement("div");
            productCard.classList.add("charriol-card");
            productCard.innerHTML = `
            <img class="image" src="${product.image}" alt="${product.name}">
            <div class="content">
                <h2 class="brand">${product.brand}</h2>
                <p class="name">${product.name}</p>
                <p class="design">Design: ${product.design.join(", ")}</p>
                <p class="size">Size: ${product.size.join(", ")}</p>
                <p class="price">Price: ${product.price}</p>
                <button class="add-to-cart">Add to Cart</button>
            </div>`;

            productCard.querySelector(".add-to-cart").addEventListener("click", () => {
                addToCart(product.name);
            });
            productContainer.appendChild(productCard);
        });
    }

    // ADD TO CART
    function addToCart(productName) {
        const product = data.product.find(p => p.name === productName);
        if (product) {
            cart.push(product);
            updateCartUI();
            showOrderPlaced(productName + " added to cart");
        }
    }

    function updateCartUI() {
        const cartGrid = document.getElementById("cartGrid");
        const cartCount = document.getElementById("cartCount");
        const cartTotal = document.getElementById("cartTotal");

        if (!cartGrid) return;

        cartGrid.innerHTML = "";
        let total = 0;

        cartCount.textContent = `Number of items: ${cart.length}`;

        cart.forEach((item, index) => {
            const card = document.createElement("div");
            card.classList.add("cart-card");

            card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <p><strong>Name:</strong> ${item.name}</p>
            <p><strong>Price:</strong> ${item.price}</p>
            <button class="remove-btn" data-index="${index}">Remove</button>
        `;

            card.querySelector(".remove-btn").addEventListener("click", () => {
                removeFromCart(index);
            });

            cartGrid.appendChild(card);

            const priceNum = parseFloat(item.price.replace(/[^0-9.]/g, ""));
            total += priceNum;
        });

        cartTotal.textContent = `₱${total.toLocaleString()}`;
    }

    // REMOVE ITEM IN CART
    function removeFromCart(index) {
        cart.splice(index, 1);

        updateCartUI();
    }

    // SHOW ORDER PLACED
    function showOrderPlaced(message) {
        const alertMsg = document.getElementById("alertMessage");
        const customAlert = document.getElementById("customAlert");
        if (alertMsg && customAlert) {
            alertMsg.textContent = message;
            customAlert.style.display = "flex";
        }
    }

    function closeOrderPlaced() {
        document.getElementById("customAlert").style.display = "none";
    }

    // OPTIONAL LOGIC
    document.querySelector(".close-button")?.addEventListener("click", closeOrderPlaced);
    document.getElementById("cart")?.addEventListener("click", () => document.getElementById("cartModal").style.display = "flex");
    document.querySelector(".close-btn")?.addEventListener("click", () => document.getElementById("cartModal").style.display = "none");

    // SLIDESHOW DATA
    const slideData = [{
        "title": "Cable Signature Passion Bangle",
        "description": "A timeless fusion of strength and elegance. Featuring a meticulous twisted cable design adorned with twin golden hearts, this passion bangle symbolizes enduring love.",
        "image": "photos/cable-signature-passion-bangle.png"
    },
    {
        "title": "Celtic Barrel Bangle",
        "description": "Inspired by ancient artistry, the Celtic Barrel bangle features intricate weaving patterns that capture the essence of heritage and modern luxury.",
        "image": "photos/celtic-barrel-bangle.png"
    },
    {
        "title": "Celtic Bourse Bangle",
        "description": "Bold and luxurious. The 'Bourse' design features flared, bell-shaped end caps in brilliant yellow gold, providing a striking contrast to the silver cable.",
        "image": "photos/celtic-bourse-bangle.png"
    },
    {
        "title": "Celtic Knot Bangle",
        "description": "A symbol of eternity and strength. This bangle features a unique interlocking 'knot' front that blends the raw texture of the cable with smooth, polished gold-plated bands.",
        "image": "photos/celtic-knot-bangle.png"
    },
    {
        "title": "Celtic Urban Bangle",
        "description": "Dark, edgy, and contemporary. This variation uses a dual-tone 'Urban' cable—interweaving deep blue or black finishes with classic steel.",
        "image": "photos/celtic-urban-bangle.png"
    },
    {
        "title": "Forever Magnifique Necklace 40 Zirconia",
        "description": "Pure opulence. This necklace features a barrel-shaped pendant encrusted with sparkling Zirconia, framing the signature cable core and the Charriol insignia.",
        "image": "photos/forever-magnifique-necklace-40-zirconia.png"
    }];

    const slideShowContainer = document.getElementById("slideShow");
    if (!slideShowContainer) return;

    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");
    let currentIndex = 0;
    let interval;

    function renderSlides() {
        const htmlContent = slideData.map((item, index) => `
            <div class="slide ${index === 0 ? 'active' : ''}">
                <div class="slide-content">
                    <div class="product-info">
                        <h2>${item.title}</h2>
                        <p>${item.description}</p>
                    </div>
                    <div class="product-image">
                        <img src="${item.image}" alt="${item.title}">
                    </div>
                </div>
            </div>
        `).join('');
        slideShowContainer.insertAdjacentHTML('afterbegin', htmlContent);
    }

    function showSlide(index) {
        const slides = document.querySelectorAll(".slide");
        if (slides.length === 0) return;
        slides.forEach(s => s.classList.remove("active"));
        currentIndex = (index + slides.length) % slides.length;
        slides[currentIndex].classList.add("active");
    }

    function startAutoSlide() {
        clearInterval(interval);
        interval = setInterval(() => showSlide(currentIndex + 1), 5000);
    }

    renderSlides();
    startAutoSlide();

    nextBtn?.addEventListener("click", () => { showSlide(currentIndex + 1); startAutoSlide(); });
    prevBtn?.addEventListener("click", () => { showSlide(currentIndex - 1); startAutoSlide(); });
    slideShowContainer.addEventListener("mouseenter", () => clearInterval(interval));
    slideShowContainer.addEventListener("mouseleave", startAutoSlide);
});