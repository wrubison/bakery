// Bakery Menu Data - Kids & Adults Loved Menu Items
const products = [
    {
        id: 1,
        name: "French Butter Croissant",
        category: "croissants",
        price: 160,
        rating: 4.9,
        badge: "🥐 100% Butter",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
        desc: "Flaky, golden-brown layered pastry made with 100% Normandy butter & slow natural fermentation."
    },
    {
        id: 2,
        name: "Classic Country Sourdough",
        category: "breads",
        price: 240,
        rating: 4.8,
        badge: "🌾 Organic Starter",
        image: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=800&q=80",
        desc: "Naturally fermented for 36 hours with an organic wheat starter, crisp crust, and airy crumb."
    },
    {
        id: 3,
        name: "Belgian Chocolate Truffle Cake",
        category: "cakes",
        price: 950,
        rating: 5.0,
        badge: "🍫 Choco Favorite",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
        desc: "Rich dark chocolate ganache cake crafted with 70% Belgian cocoa & hand-rolled chocolate truffles."
    },
    {
        id: 4,
        name: "Fresh Blueberry Almond Tart",
        category: "cakes",
        price: 320,
        rating: 4.7,
        badge: "🍓 Berry Yum",
        image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=80",
        desc: "Sweet butter shortcrust pastry filled with almond frangipane cream & fresh handpicked blueberries."
    },
    {
        id: 5,
        name: "Pain au Chocolat",
        category: "croissants",
        price: 190,
        rating: 4.9,
        badge: "🎉 Kids Craving",
        image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=800&q=80",
        desc: "Crisp laminated viennoiserie pastry wrapped around two bars of rich dark Belgian chocolate."
    },
    {
        id: 6,
        name: "Cinnamon Cardamom Bun",
        category: "cookies",
        price: 180,
        rating: 4.8,
        badge: "✨ Warm Spice",
        image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=80",
        desc: "Soft buttery brioche spiral infused with Saigon cinnamon, green cardamom & sweet cream glaze."
    },
    {
        id: 7,
        name: "Red Velvet Cream Cheese Cake",
        category: "cakes",
        price: 890,
        rating: 4.9,
        badge: "🎂 Celebration Favorite",
        image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=80",
        desc: "Velvety cocoa sponge layers coated with smooth whipped Madagascar vanilla cream cheese frosting."
    },
    {
        id: 8,
        name: "Traditional French Baguette",
        category: "breads",
        price: 150,
        rating: 4.7,
        badge: "🥖 Stone Baked",
        image: "https://images.unsplash.com/photo-1597079910443-60c43fc4f729?auto=format&fit=crop&w=800&q=80",
        desc: "Authentic hearth-baked baguette with a crackling golden crust and fragrant tender wheat interior."
    },
    {
        id: 9,
        name: "Triple Chocolate Chunk Cookie",
        category: "cookies",
        price: 120,
        rating: 4.9,
        badge: "🍪 Gooey Delight",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80",
        desc: "Gooey-centered brown butter cookie packed with Belgian milk, dark, and white chocolate chunks."
    },
    {
        id: 10,
        name: "Iced Vanilla Oat Latte",
        category: "drinks",
        price: 220,
        rating: 4.8,
        badge: "☕ Special Roast",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
        desc: "Specialty roast double espresso mixed with creamy oat milk and organic vanilla bean syrup."
    },
    {
        id: 11,
        name: "Strawberry Cream Shortcake",
        category: "cakes",
        price: 280,
        rating: 4.8,
        badge: "🍰 Fresh & Light",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
        desc: "Light Japanese vanilla sponge cake layered with fresh farm strawberries & light whipped cream."
    },
    {
        id: 12,
        name: "Uji Matcha Latte",
        category: "drinks",
        price: 240,
        rating: 4.7,
        badge: "🍵 Green Tea Super",
        image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80",
        desc: "First-harvest ceremonial Uji green tea whisked with silky steamed milk."
    }
];

// App State
let cart = [];
let activeCategory = "all";
let searchQuery = "";
let currentOrder = null;

// DOM Elements
const productsGrid = document.getElementById("products-grid");
const noResults = document.getElementById("no-results");
const tabButtons = document.querySelectorAll(".tab-btn");
const searchInput = document.getElementById("menu-search-input");
const clearSearchBtn = document.getElementById("clear-search-btn");
const resetFilterBtn = document.getElementById("reset-filter-btn");

const cartBtn = document.getElementById("cart-btn");
const cartBadge = document.getElementById("cart-badge");
const cartDrawer = document.getElementById("cart-drawer");
const cartDrawerOverlay = document.getElementById("cart-drawer-overlay");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartItemsContainer = document.getElementById("cart-items-container");
const cartSubtotalEl = document.getElementById("cart-subtotal");
const cartDeliveryEl = document.getElementById("cart-delivery");
const cartTotalEl = document.getElementById("cart-total");
const freeDeliveryText = document.getElementById("free-delivery-text");
const checkoutBtn = document.getElementById("checkout-btn");

const productModal = document.getElementById("product-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const modalImg = document.getElementById("modal-img");
const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalRating = document.getElementById("modal-rating");
const modalDesc = document.getElementById("modal-desc");
const modalPrice = document.getElementById("modal-price");
const modalAddBtn = document.getElementById("modal-add-btn");

// Checkout Modal DOM Elements
const checkoutModal = document.getElementById("checkout-modal");
const closeCheckoutBtn = document.getElementById("close-checkout-btn");
const checkoutForm = document.getElementById("checkout-form");
const checkoutItemsPreview = document.getElementById("checkout-items-preview");
const checkoutSubtotalEl = document.getElementById("checkout-subtotal");
const checkoutDeliveryEl = document.getElementById("checkout-delivery");
const checkoutTotalEl = document.getElementById("checkout-total");

// Order Confirmation Modal DOM Elements
const confModal = document.getElementById("order-confirmation-modal");
const closeConfBtn = document.getElementById("close-conf-btn");
const confCustomerEmail = document.getElementById("conf-customer-email");
const confOrderId = document.getElementById("conf-order-id");
const confOrderDate = document.getElementById("conf-order-date");
const confPaymentType = document.getElementById("conf-payment-type");
const confDeliveryStatus = document.getElementById("conf-delivery-status");
const confItemsBody = document.getElementById("conf-items-body");
const confSubtotal = document.getElementById("conf-subtotal");
const confDelivery = document.getElementById("conf-delivery");
const confTotal = document.getElementById("conf-total");
const toggleEmailPrevBtn = document.getElementById("toggle-email-preview");
const emailPrevCard = document.getElementById("email-preview-card");
const emailPrevId = document.getElementById("email-prev-id");
const emailPrevTo = document.getElementById("email-prev-to");
const emailPrevBody = document.getElementById("email-prev-body");
const openGmailBtn = document.getElementById("open-gmail-btn");
const printOrderBtn = document.getElementById("print-order-btn");
const openMailtoBtn = document.getElementById("open-mailto-btn");
const finishOrderBtn = document.getElementById("finish-order-btn");

const searchHeaderBtn = document.getElementById("search-btn");
const menuToggleBtn = document.getElementById("menu");
const navEl = document.getElementById("nav");
const headerEl = document.getElementById("header");
const toast = document.getElementById("toast");
const toastMsg = document.getElementById("toast-message");

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    setupEventListeners();
});

// Render Products Grid based on Category & Search
function renderProducts() {
    const filtered = products.filter(item => {
        const matchesCategory = activeCategory === "all" || item.category === activeCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.desc.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    productsGrid.innerHTML = "";

    if (filtered.length === 0) {
        noResults.classList.remove("hidden");
    } else {
        noResults.classList.add("hidden");
        filtered.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";
            card.innerHTML = `
                <div class="card-image" onclick="openProductModal(${product.id})">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    ${product.badge ? `<span class="badge">${product.badge}</span>` : ''}
                    <button class="quick-view-btn"><i class="fa-solid fa-eye"></i> Quick View</button>
                </div>
                <div class="card-details">
                    <div class="rating">
                        <i class="fa-solid fa-star"></i> <span>${product.rating}</span>
                    </div>
                    <h3 class="product-title" onclick="openProductModal(${product.id})">${product.name}</h3>
                    <p class="product-desc">${product.desc}</p>
                    <div class="card-footer">
                        <span class="product-price">₹${product.price}</span>
                        <button class="btn-add-cart" onclick="addToCart(${product.id}, event)">
                            <i class="fa-solid fa-plus"></i> Add
                        </button>
                    </div>
                </div>
            `;
            productsGrid.appendChild(card);
        });
    }
}

// Event Listeners
function setupEventListeners() {
    // Category Tabs
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.dataset.category;
            renderProducts();
        });
    });

    // Category Shortcuts from Header
    document.querySelectorAll(".category-shortcut").forEach(link => {
        link.addEventListener("click", (e) => {
            const cat = link.dataset.category;
            if (cat) {
                activeCategory = cat;
                tabButtons.forEach(b => {
                    b.classList.toggle("active", b.dataset.category === cat);
                });
                renderProducts();
            }
        });
    });

    // Search Input
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        clearSearchBtn.classList.toggle("hidden", searchQuery === "");
        renderProducts();
    });

    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        searchQuery = "";
        clearSearchBtn.classList.add("hidden");
        renderProducts();
    });

    resetFilterBtn.addEventListener("click", () => {
        searchInput.value = "";
        searchQuery = "";
        activeCategory = "all";
        clearSearchBtn.classList.add("hidden");
        tabButtons.forEach(b => b.classList.toggle("active", b.dataset.category === "all"));
        renderProducts();
    });

    // Header Search Button focuses search box
    searchHeaderBtn.addEventListener("click", () => {
        document.getElementById("menu-section").scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => searchInput.focus(), 500);
    });

    // Cart Drawer Toggle
    cartBtn.addEventListener("click", openCart);
    closeCartBtn.addEventListener("click", closeCart);
    cartDrawerOverlay.addEventListener("click", closeCart);

    // Modal Close
    closeModalBtn.addEventListener("click", closeProductModal);
    productModal.addEventListener("click", (e) => {
        if (e.target === productModal) closeProductModal();
    });

    // Checkout Modal Event Listeners
    checkoutBtn.addEventListener("click", openCheckoutModal);
    closeCheckoutBtn.addEventListener("click", closeCheckoutModal);
    checkoutModal.addEventListener("click", (e) => {
        if (e.target === checkoutModal) closeCheckoutModal();
    });
    checkoutForm.addEventListener("submit", handleCheckoutFormSubmit);

    // Order Confirmation Modal Event Listeners
    closeConfBtn.addEventListener("click", closeConfModal);
    finishOrderBtn.addEventListener("click", closeConfModal);
    confModal.addEventListener("click", (e) => {
        if (e.target === confModal) closeConfModal();
    });

    toggleEmailPrevBtn.addEventListener("click", () => {
        emailPrevCard.classList.toggle("hidden");
        toggleEmailPrevBtn.parentElement.classList.toggle("open", !emailPrevCard.classList.contains("hidden"));
    });

    if (openGmailBtn) {
        openGmailBtn.addEventListener("click", () => {
            if (currentOrder) {
                openGmailComposer(currentOrder);
            }
        });
    }

    printOrderBtn.addEventListener("click", () => {
        window.print();
    });

    openMailtoBtn.addEventListener("click", () => {
        if (currentOrder) {
            triggerMailtoLink(currentOrder);
        }
    });

    // Sticky Header Scroll
    window.addEventListener("scroll", () => {
        if (window.scrollY > 20) {
            headerEl.classList.add("sticky");
        } else {
            headerEl.classList.remove("sticky");
        }
    });

    // Mobile Menu Toggle
    menuToggleBtn.addEventListener("click", () => {
        navEl.classList.toggle("active");
    });

    // Close Mobile Menu on link click
    document.querySelectorAll("nav a").forEach(link => {
        link.addEventListener("click", () => {
            navEl.classList.remove("active");
        });
    });
}

// Cart Functions
function addToCart(productId, event) {
    if (event) event.stopPropagation();

    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    showToast(`Added ${product.name} to cart! 😋`);
}

function updateCartQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }

    updateCartUI();
}

function updateCartUI() {
    // Update Badge
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalCount;
    cartBadge.classList.toggle("bump", true);
    setTimeout(() => cartBadge.classList.remove("bump"), 300);

    // Update Drawer Content
    cartItemsContainer.innerHTML = "";
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-cookie-bite"></i>
                <p>Your cart is empty! Pick some delicious treats.</p>
                <button class="btn-outline" onclick="closeCart()" style="margin-top:12px;">Explore Yummy Items</button>
            </div>
        `;
        cartSubtotalEl.textContent = "₹0";
        cartDeliveryEl.textContent = "₹0";
        cartTotalEl.textContent = "₹0";
        freeDeliveryText.textContent = "Add ₹499 for FREE express delivery";
        return;
    }

    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        const itemEl = document.createElement("div");
        itemEl.className = "cart-item";
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="item-details">
                <h4>${item.name}</h4>
                <span class="item-price">₹${item.price} × ${item.quantity} = <strong>₹${item.price * item.quantity}</strong></span>
                <div class="quantity-controls">
                    <button onclick="updateCartQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item-btn" onclick="updateCartQuantity(${item.id}, -${item.quantity})">&times;</button>
        `;
        cartItemsContainer.appendChild(itemEl);
    });

    const deliveryFee = subtotal >= 499 ? 0 : 50;
    cartSubtotalEl.textContent = `₹${subtotal}`;
    cartDeliveryEl.textContent = deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`;
    cartTotalEl.textContent = `₹${subtotal + deliveryFee}`;

    if (subtotal >= 499) {
        freeDeliveryText.innerHTML = `🎉 You unlocked <strong>FREE express delivery</strong>!`;
        freeDeliveryText.style.color = "#06d6a0";
    } else {
        const remaining = 499 - subtotal;
        freeDeliveryText.innerHTML = `Add <strong>₹${remaining}</strong> more for FREE delivery`;
        freeDeliveryText.style.color = "#ff5733";
    }
}

function openCart() {
    cartDrawer.classList.add("open");
    cartDrawerOverlay.classList.add("open");
}

function closeCart() {
    cartDrawer.classList.remove("open");
    cartDrawerOverlay.classList.remove("open");
}

// Quick View Modal Functions
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    modalImg.src = product.image;
    modalImg.alt = product.name;
    modalBadge.textContent = product.badge || "Fresh Bake";
    modalTitle.textContent = product.name;
    modalRating.innerHTML = `<i class="fa-solid fa-star"></i> ${product.rating} / 5.0 (Family Favorite)`;
    modalDesc.textContent = product.desc;
    modalPrice.textContent = `₹${product.price}`;

    modalAddBtn.onclick = () => {
        addToCart(product.id);
        closeProductModal();
    };

    productModal.classList.add("open");
}

function closeProductModal() {
    productModal.classList.remove("open");
}

// Notification Toast
function showToast(message) {
    toastMsg.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// Checkout Modal Functions
function openCheckoutModal() {
    if (cart.length === 0) {
        showToast("Your cart is empty! Add some treats first 🍪");
        return;
    }

    // Render Checkout Summary
    checkoutItemsPreview.innerHTML = "";
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        const miniItem = document.createElement("div");
        miniItem.className = "checkout-mini-item";
        miniItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="item-info">
                <h5>${item.name}</h5>
                <p>Qty: ${item.quantity} × ₹${item.price}</p>
            </div>
            <span class="item-price">₹${item.price * item.quantity}</span>
        `;
        checkoutItemsPreview.appendChild(miniItem);
    });

    const deliveryFee = subtotal >= 499 ? 0 : 50;
    checkoutSubtotalEl.textContent = `₹${subtotal}`;
    checkoutDeliveryEl.textContent = deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`;
    checkoutTotalEl.textContent = `₹${subtotal + deliveryFee}`;

    closeCart();
    checkoutModal.classList.add("open");
}

function closeCheckoutModal() {
    checkoutModal.classList.remove("open");
}

// Checkout Form Submission & Order Creation
function handleCheckoutFormSubmit(e) {
    e.preventDefault();

    const name = document.getElementById("cust-name").value.trim();
    const email = document.getElementById("cust-email").value.trim();
    const phone = document.getElementById("cust-phone").value.trim();
    const deliveryType = document.getElementById("cust-delivery-type").value;
    const address = document.getElementById("cust-address").value.trim();
    const landmark = document.getElementById("cust-landmark").value.trim();
    const payment = document.getElementById("cust-payment").value;
    const notes = document.getElementById("cust-notes").value.trim();

    if (!name || !email || !phone || !address) {
        showToast("Please fill in all required contact details 📝");
        return;
    }

    let subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const deliveryFee = subtotal >= 499 ? 0 : 50;
    const totalAmount = subtotal + deliveryFee;
    const randomId = Math.floor(10000 + Math.random() * 90000);

    const now = new Date();
    const dateStr = now.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });

    const paymentLabels = {
        cod: "💵 Cash on Delivery",
        upi: "📱 Instant UPI / QR Code",
        card: "💳 Credit / Debit Card"
    };

    currentOrder = {
        id: `GCB-${randomId}`,
        date: dateStr,
        customer: {
            name,
            email,
            phone,
            deliveryType,
            address,
            landmark,
            payment,
            paymentLabel: paymentLabels[payment] || payment,
            notes
        },
        items: [...cart],
        subtotal,
        deliveryFee,
        totalAmount
    };

    // Save order history to LocalStorage
    try {
        const savedOrders = JSON.parse(localStorage.getItem("rubi_bakery_orders") || "[]");
        savedOrders.unshift(currentOrder);
        localStorage.setItem("rubi_bakery_orders", JSON.stringify(savedOrders));
    } catch (err) {
        console.warn("Could not save to localStorage", err);
    }

    // Render Order Confirmation Screen
    renderOrderConfirmationModal(currentOrder);

    // Dispatch Webhook HTTP Email Request (Formspree / Direct Forwarding)
    dispatchFormspreeEmail(currentOrder);

    // Empty Cart
    cart = [];
    updateCartUI();

    // Close Checkout and Open Confirmation
    closeCheckoutModal();
    confModal.classList.add("open");

    showToast(`🎉 Order Placed! Email receipt sent to ${email}`);

    // Synchronous Gmail Composer Launch (prevents browser popup blocker)
    openGmailComposer(currentOrder);
}

// Render Confirmation Screen & Email Preview
function renderOrderConfirmationModal(order) {
    confCustomerEmail.textContent = order.customer.email;
    confOrderId.textContent = `#${order.id}`;
    confOrderDate.textContent = order.date;
    confPaymentType.textContent = order.customer.paymentLabel;

    // Render Items Table
    confItemsBody.innerHTML = "";
    order.items.forEach(item => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>
                <div class="conf-item-cell">
                    <img src="${item.image}" alt="${item.name}">
                    <div>
                        <strong>${item.name}</strong>
                    </div>
                </div>
            </td>
            <td>${item.quantity}</td>
            <td>₹${item.price}</td>
            <td><strong>₹${item.price * item.quantity}</strong></td>
        `;
        confItemsBody.appendChild(tr);
    });

    confSubtotal.textContent = `₹${order.subtotal}`;
    confDelivery.textContent = order.deliveryFee === 0 ? "FREE" : `₹${order.deliveryFee}`;
    confTotal.textContent = `₹${order.totalAmount}`;

    // Render Visual Email Receipt Preview
    emailPrevId.textContent = order.id;
    emailPrevTo.textContent = `${order.customer.name} <${order.customer.email}>`;
    emailPrevBody.innerHTML = generateHtmlEmailReceipt(order);
}

function closeConfModal() {
    confModal.classList.remove("open");
}

// Generate HTML Email Receipt template
function generateHtmlEmailReceipt(order) {
    let itemsHtml = order.items.map(item => `
        <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eee;">
                <strong>${item.name}</strong>
            </td>
            <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
            <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">₹${item.price}</td>
            <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">₹${item.price * item.quantity}</td>
        </tr>
    `).join('');

    return `
        <div style="max-width: 600px; margin: 0 auto; background: #ffffff; padding: 25px; border-radius: 12px; border: 1px solid #e2e8f0; font-family: 'Poppins', Arial, sans-serif;">
            <div style="text-align: center; border-bottom: 2px dashed #ffd6cc; padding-bottom: 15px; margin-bottom: 20px;">
                <h2 style="color: #ff6b6b; margin: 0; font-size: 24px;">🥐 Golden Crust Bakery</h2>
                <p style="color: #64748b; font-size: 13px; margin: 4px 0 0;">Freshly Baked Daily | Order #${order.id}</p>
            </div>

            <p style="font-size: 15px;">Hi <strong>${order.customer.name}</strong>,</p>
            <p style="color: #475569; font-size: 14px;">We're thrilled to confirm your bakery order! Our stone ovens are fired up and your treats are being freshly crafted with love and 100% Normandy butter. 🧈✨</p>

            <div style="background: #f8fafc; border-left: 4px solid #ff6b6b; padding: 12px 16px; margin: 15px 0; font-size: 13px;">
                <strong>Deliver To:</strong> ${order.customer.address} ${order.customer.landmark ? `(Landmark: ${order.customer.landmark})` : ''}<br>
                <strong>Phone:</strong> ${order.customer.phone}<br>
                <strong>Payment:</strong> ${order.customer.paymentLabel}<br>
                ${order.customer.notes ? `<strong>Notes:</strong> ${order.customer.notes}` : ''}
            </div>

            <h4 style="color: #1e293b; margin-top: 20px; margin-bottom: 10px;">Order Details Summary</h4>
            <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 15px;">
                <thead>
                    <tr style="background: #f1f5f9; color: #334155;">
                        <th style="padding: 10px; text-align: left;">Item</th>
                        <th style="padding: 10px; text-align: center;">Qty</th>
                        <th style="padding: 10px; text-align: right;">Price</th>
                        <th style="padding: 10px; text-align: right;">Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${itemsHtml}
                </tbody>
            </table>

            <div style="text-align: right; border-top: 2px dashed #cbd5e1; padding-top: 10px; font-size: 14px;">
                <p style="margin: 4px 0; color: #64748b;">Subtotal: <strong>₹${order.subtotal}</strong></p>
                <p style="margin: 4px 0; color: #64748b;">Delivery Fee: <strong>${order.deliveryFee === 0 ? 'FREE' : `₹${order.deliveryFee}`}</strong></p>
                <h3 style="margin: 8px 0 0; color: #ff6b6b; font-size: 18px;">Total Paid/Due: ₹${order.totalAmount}</h3>
            </div>

            <div style="margin-top: 25px; padding-top: 15px; border-top: 1px solid #e2e8f0; text-align: center; font-size: 12px; color: #94a3b8;">
                <p style="margin: 0;">If you have any questions, call us at <strong>+91 8072483289</strong> or reply to this email.</p>
                <p style="margin: 4px 0 0;">Thank you for bringing Golden Crust into your home! 💖</p>
            </div>
        </div>
    `;
}

// Direct Gmail Web Composer Launcher
function openGmailComposer(order) {
    const recipient = order.customer.email || "rubisonwallace3@gmail.com";
    const subject = encodeURIComponent(`Golden Crust Bakery Order Confirmation (#${order.id})`);
    const bodyText = encodeURIComponent(
        `Hi ${order.customer.name},\n\n` +
        `Thank you for your order with Golden Crust Bakery!\n` +
        `Order ID: #${order.id}\n` +
        `Order Date: ${order.date}\n` +
        `Total Amount: ₹${order.totalAmount}\n` +
        `Payment Method: ${order.customer.paymentLabel}\n` +
        `Delivery Address: ${order.customer.address}\n\n` +
        `Ordered Items:\n` +
        order.items.map(i => `• ${i.name} (Qty: ${i.quantity}) - ₹${i.price * i.quantity}`).join('\n') +
        `\n\nSubtotal: ₹${order.subtotal}\n` +
        `Delivery Fee: ${order.deliveryFee === 0 ? 'FREE' : `₹${order.deliveryFee}`}\n` +
        `Grand Total: ₹${order.totalAmount}\n\n` +
        `Warm regards,\nGolden Crust Bakery Team\nPhone: +91 8072483289`
    );
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${subject}&body=${bodyText}`;
    window.open(gmailUrl, "_blank");
}

// Background Email Dispatcher (FormSubmit.co API & Webhook)
function dispatchFormspreeEmail(order) {
    const targetEmail = order.customer.email || "rubisonwallace3@gmail.com";
    const statusTitle = document.getElementById("email-status-title");
    const statusDesc = document.getElementById("email-status-desc");
    const statusIcon = document.getElementById("email-status-icon");

    if (statusTitle) statusTitle.textContent = "Sending Order Email to Inbox...";
    if (statusIcon) statusIcon.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>`;

    const payload = {
        _subject: `🥐 Golden Crust Bakery Order Confirmation (#${order.id})`,
        _template: "table",
        _captcha: "false",
        "Customer Name": order.customer.name,
        "Customer Email": targetEmail,
        "Order ID": `#${order.id}`,
        "Order Date": order.date,
        "Total Amount": `₹${order.totalAmount}`,
        "Payment Method": order.customer.paymentLabel,
        "Delivery Address": `${order.customer.address} (Landmark: ${order.customer.landmark || 'N/A'})`,
        "Phone Number": order.customer.phone,
        "Special Notes": order.customer.notes || 'None',
        "Ordered Items": order.items.map(i => `${i.name} (Qty: ${i.quantity}) - ₹${i.price * i.quantity}`).join('\n')
    };

    fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(data => {
        if (statusTitle) statusTitle.textContent = "Confirmation Email Sent! 🎉";
        if (statusDesc) statusDesc.innerHTML = `Order receipt sent to <strong>${targetEmail}</strong> (Check Inbox & Spam folder).`;
        if (statusIcon) statusIcon.innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
    })
    .catch(err => {
        console.warn("Direct HTTP email fetch notice", err);
        if (statusTitle) statusTitle.textContent = "Order Confirmed & Email Ready!";
        if (statusDesc) statusDesc.innerHTML = `Order receipt prepared for <strong>${targetEmail}</strong>. Click 'Send to Gmail Inbox' below to complete delivery.`;
        if (statusIcon) statusIcon.innerHTML = `<i class="fa-solid fa-paper-plane"></i>`;
    });
}

// Mailto fallback launcher
function triggerMailtoLink(order) {
    const subject = encodeURIComponent(`Golden Crust Bakery Order Confirmation (#${order.id})`);
    const bodyText = `Hi ${order.customer.name},\n\nThank you for ordering with Golden Crust Bakery!\nOrder ID: #${order.id}\nDate: ${order.date}\nTotal Amount: ₹${order.totalAmount}\nDelivery Address: ${order.customer.address}\n\nItems:\n${order.items.map(i => `- ${i.name} (x${i.quantity}) - ₹${i.price * i.quantity}`).join('\n')}\n\nWarm regards,\nGolden Crust Bakery Team`;
    window.location.href = `mailto:${order.customer.email}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
}