
/* =========================================
   ÉTOILE FINE DINING
   Complete Website JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. RESTAURANT MENU DATA
    // =====================================

    const products = [
        {
            id: "burrata-001",
            name: "Burrata Salad",
            category: "Starters",
            description: "Creamy burrata, heirloom tomatoes, fresh basil, and aged balsamic.",
            price: 680,
            image: "burratasalad.jpg",
        },
        {
            id: "soup-001",
            name: "French Onion Soup",
            category: "Starters",
            description: "Slow-caramelized onions, rich beef consommé, and toasted Gruyère.",
            price: 520,
            image: "frenchonion.jpg",
            emoji: "🥣"
        },
        {
            id: "prawn-001",
            name: "Classic Prawn Cocktail",
            category: "Starters",
            description: "Chilled prawns, crisp greens, and our signature cocktail sauce.",
            price: 850,
            image: "prawncocktail.jpg",
          
        },
        {
            id: "steak-001",
            name: "Prime Beef Tenderloin",
            category: "Main Courses",
            description: "Premium tenderloin, seasonal vegetables, and red wine jus.",
            price: 1850,
            image: "beeftenderloin.jpg",
           
        },
        {
            id: "wagyu-001",
            name: "Wagyu Ribeye",
            category: "Main Courses",
            description: "Marbled Wagyu beef, roasted garlic, and truffle butter.",
            price: 2200,
            image: "wagyuribeye.jpg",
            
        },
        {
            id: "lamb-001",
            name: "Herb-Crusted Lamb Rack",
            category: "Main Courses",
            description: "Roasted lamb, fragrant herbs, and rosemary jus.",
            price: 2350,
            image: "lambrack.jpg",
        },
        {
            id: "salmon-001",
            name: "Atlantic Salmon",
            category: "Main Courses",
            description: "Pan-seared salmon, lemon beurre blanc, and seasonal greens.",
            price: 1250,
            image: "atlanticsalmon.jpg",
        },
        {
            id: "scallops-001",
            name: "Seared Scallops",
            category: "Main Courses",
            description: "Golden-seared scallops, cauliflower purée, and delicate herbs.",
            price: 1650,
            image: "searedscallops.jpg",
        },
        {
            id: "lobster-001",
            name: "Lobster Thermidor",
            category: "Main Courses",
            description: "Lobster in a rich creamy sauce, finished with cheese and herbs.",
            price: 2800,
            image: "lobsterthermidor.jpg",
        },
        {
            id: "duck-001",
            name: "Roasted Duck Breast",
            category: "Main Courses",
            description: "Succulent duck, seasonal vegetables, and orange reduction.",
            price: 1750,
            image: "roastedduck.jpg",
        },
        {
            id: "risotto-001",
            name: "Truffle Risotto",
            category: "Pasta & Rice",
            description: "Creamy Arborio rice, wild mushrooms, Parmesan, and truffle.",
            price: 980,
            image: "trufflerisotto.jpg",
        },
        {
            id: "paella-001",
            name: "Seafood Paella",
            category: "Pasta & Rice",
            description: "Saffron rice, prawns, mussels, squid, and fresh seafood.",
            price: 1680,
            image: "seafoodpaella.jpg",
        },
        {
            id: "dessert-001",
            name: "Crème Brûlée",
            category: "Desserts",
            description: "Silky vanilla custard beneath a delicate caramelized sugar crust.",
            price: 450,
            image: "cremebrulee.jpg",
        },
        {
            id: "fondant-001",
            name: "Chocolate Fondant",
            category: "Desserts",
            description: "Warm chocolate cake with a soft center and vanilla ice cream.",
            price: 520,
            image: "chocolatefondant.jpg",
        },
        {
            id: "panna-001",
            name: "Mango Panna Cotta",
            category: "Desserts",
            description: "Delicate vanilla panna cotta with fresh Philippine mango.",
            price: 420,
            image: "mangopanna.jpg",
        }
    ];


    // =====================================
    // 2. HTML ELEMENTS
    // =====================================

    const getElement = (id) => document.getElementById(id);

    const menuToggle = getElement("mobileMenuToggle");
    const primaryNav = getElement("primaryNav");

    const categoryFilters = getElement("categoryFilters");
    const menuSearch = getElement("menuSearch");
    const productGrid = getElement("productGrid");
    const resultsLabel = getElement("resultsLabel");
    const emptyMenu = getElement("emptyMenu");

    const cartTrigger = getElement("cartTrigger");
    const cartDrawer = getElement("cartDrawer");
    const drawerBackdrop = getElement("drawerBackdrop");
    const closeCartButton = getElement("closeCart");
    const continueShopping = getElement("continueShopping");

    const cartCount = getElement("cartCount");
    const cartItems = getElement("cartItems");
    const cartSubtotal = getElement("cartSubtotal");

    const checkoutButton = getElement("checkoutButton");
    const checkoutDialog = getElement("checkoutDialog");
    const closeCheckout = getElement("closeCheckout");
    const checkoutForm = getElement("checkoutForm");
    const checkoutTotal = getElement("checkoutTotal");

    const orderSuccess = getElement("orderSuccess");
    const successOrderNumber = getElement("successOrderNumber");
    const finishOrder = getElement("finishOrder");

    const toast = getElement("toast");


    // Check that the important HTML elements exist.

    if (!productGrid || !cartDrawer || !checkoutForm) {
        console.error("Étoile: Required HTML elements are missing.");
        return;
    }


    // =====================================
    // 3. REMOVE THE OLD DUPLICATE MENU
    // =====================================

    // Your original HTML has an extra static menu
    // inside .menu-tools. The JavaScript below
    // creates the menu from the products array.

    const oldDuplicateMenu = document.querySelector(
        ".menu-tools > .menu-section"
    );

    if (oldDuplicateMenu) {
        oldDuplicateMenu.remove();
    }


    // =====================================
    // 4. HELPER FUNCTIONS
    // =====================================

    function formatMoney(amount) {
        return "₱" + amount.toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];
        });
    }

    function showToast(message) {
        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("is-visible");

        clearTimeout(showToast.timer);

        showToast.timer = setTimeout(() => {
            toast.classList.remove("is-visible");
        }, 2500);
    }


    // =====================================
    // 5. MENU FILTERS AND SEARCH
    // =====================================

    let selectedCategory = "All";
    let searchTerm = "";

    function renderProducts() {

        const filteredProducts = products.filter(product => {

            const matchesCategory =
                selectedCategory === "All" ||
                product.category === selectedCategory;

            const matchesSearch =
                product.name.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm);

            return matchesCategory && matchesSearch;
        });

        productGrid.innerHTML = filteredProducts.map(product => {

            return `
                <article class="product-card">

                    <div class="dish-image">

                        <span
                            class="dish-fallback"
                            aria-hidden="true"
                            style="position:absolute;inset:0;display:grid;place-items:center;font-size:42px;">
                            ${product.emoji}
                        </span>

                        <img
                            src="${product.image}"
                            alt="${escapeHTML(product.name)}"
                            loading="lazy">

                        <span class="dish-tag">
                            ${escapeHTML(product.category)}
                        </span>

                    </div>

                    <div class="product-info">

                        <p class="product-category">
                            ${escapeHTML(product.category)}
                        </p>

                        <h3>${escapeHTML(product.name)}</h3>

                        <p class="product-description">
                            ${escapeHTML(product.description)}
                        </p>

                        <div class="product-footer">

                            <strong class="product-price">
                                ${formatMoney(product.price)}
                            </strong>

                            <button
                                class="add-button"
                                type="button"
                                data-add-to-cart="${product.id}">
                                Add to order
                            </button>

                        </div>

                    </div>

                </article>
            `;

        }).join("");

        // Handle missing photographs.

        productGrid.querySelectorAll(".dish-image img").forEach(image => {

            const fallback = image.parentElement.querySelector(
                ".dish-fallback"
            );

            image.addEventListener("load", () => {
                if (fallback) fallback.hidden = true;
            }, { once: true });

            image.addEventListener("error", () => {
                image.hidden = true;
                if (fallback) fallback.hidden = false;
            }, { once: true });

            if (image.complete) {
                if (image.naturalWidth > 0) {
                    if (fallback) fallback.hidden = true;
                } else {
                    image.hidden = true;
                }
            }
        });

        resultsLabel.textContent =
            `Showing ${filteredProducts.length} of ${products.length} creations`;

        emptyMenu.hidden = filteredProducts.length !== 0;
    }


    // Category filter buttons.

    if (categoryFilters) {

        categoryFilters.addEventListener("click", event => {

            const button = event.target.closest("[data-category]");

            if (!button) return;

            selectedCategory = button.dataset.category;

            categoryFilters.querySelectorAll("[data-category]").forEach(filter => {

                const active = filter === button;

                filter.classList.toggle("is-active", active);
                filter.setAttribute("aria-pressed", String(active));

            });

            renderProducts();
        });
    }


    // Search box.

    if (menuSearch) {

        menuSearch.addEventListener("input", () => {

            searchTerm = menuSearch.value.trim().toLowerCase();

            renderProducts();
        });
    }


    // =====================================
    // 6. SHOPPING CART STORAGE
    // =====================================

    const CART_STORAGE_KEY = "etoileCart";
    const ORDER_STORAGE_KEY = "etoileOrders";

    const cart = new Map();

    function saveCart() {

        try {

            localStorage.setItem(
                CART_STORAGE_KEY,
                JSON.stringify(Array.from(cart.entries()))
            );

        } catch (error) {

            console.warn("Cart could not be saved.", error);
        }
    }

    function loadCart() {

        try {

            const savedCart = JSON.parse(
                localStorage.getItem(CART_STORAGE_KEY) || "[]"
            );

            if (!Array.isArray(savedCart)) return;

            savedCart.forEach(entry => {

                if (!Array.isArray(entry) || entry.length !== 2) return;

                const [id, quantity] = entry;

                const productExists = products.some(
                    product => product.id === id
                );

                if (
                    productExists &&
                    Number.isSafeInteger(quantity) &&
                    quantity > 0
                ) {
                    cart.set(id, quantity);
                }
            });

        } catch (error) {

            console.warn("Saved cart could not be loaded.", error);
        }
    }

    function getSubtotal() {

        let subtotal = 0;

        cart.forEach((quantity, id) => {

            const product = products.find(item => item.id === id);

            if (product) {
                subtotal += product.price * quantity;
            }
        });

        return subtotal;
    }


    // =====================================
    // 7. ADD PRODUCTS TO CART
    // =====================================

    function addToCart(productId) {

        const product = products.find(
            item => item.id === productId
        );

        if (!product) return;

        const currentQuantity = cart.get(productId) || 0;

        cart.set(productId, currentQuantity + 1);

        saveCart();
        renderCart();

        showToast(`${product.name} added to your order.`);
    }


    productGrid.addEventListener("click", event => {

        const button = event.target.closest("[data-add-to-cart]");

        if (!button) return;

        addToCart(button.dataset.addToCart);
    });


    // =====================================
    // 8. DISPLAY SHOPPING CART
    // =====================================

    function renderCart() {

        let totalItems = 0;

        cart.forEach(quantity => {
            totalItems += quantity;
        });

        cartCount.textContent = totalItems;

        cartSubtotal.textContent = formatMoney(getSubtotal());

        checkoutButton.disabled = cart.size === 0;

        if (cart.size === 0) {

            cartItems.innerHTML = `
                <div class="cart-empty">

                    <span>✦</span>

                    <h3>Your selection is waiting.</h3>

                    <p>Add a dish from our menu to begin.</p>

                </div>
            `;

            return;
        }

        cartItems.innerHTML = "";

        cart.forEach((quantity, productId) => {

            const product = products.find(
                item => item.id === productId
            );

            if (!product) return;

            const item = document.createElement("article");

            item.className = "cart-item";

            item.innerHTML = `
                <div class="cart-item-visual">
                    <span aria-hidden="true">${product.emoji}</span>
                    <img
                        src="${product.image}"
                        alt="${escapeHTML(product.name)}">
                </div>

                <div>

                    <h3>${escapeHTML(product.name)}</h3>

                    <p class="cart-item-price">
                        ${formatMoney(product.price)} each
                    </p>

                    <div class="quantity-controls">

                        <button
                            type="button"
                            data-cart-action="decrease"
                            data-id="${product.id}"
                            aria-label="Decrease quantity of ${escapeHTML(product.name)}">
                            −
                        </button>

                        <span>${quantity}</span>

                        <button
                            type="button"
                            data-cart-action="increase"
                            data-id="${product.id}"
                            aria-label="Increase quantity of ${escapeHTML(product.name)}">
                            +
                        </button>

                    </div>

                </div>

                <button
                    class="remove-item"
                    type="button"
                    data-cart-action="remove"
                    data-id="${product.id}"
                    aria-label="Remove ${escapeHTML(product.name)}">
                    ×
                </button>
            `;

            const image = item.querySelector(".cart-item-visual img");
            const fallback = item.querySelector(".cart-item-visual span");

            image.addEventListener("load", () => {
                if (fallback) fallback.hidden = true;
            }, { once: true });

            image.addEventListener("error", () => {
                image.hidden = true;
            }, { once: true });

            if (image.complete) {
                if (image.naturalWidth > 0) {
                    if (fallback) fallback.hidden = true;
                } else {
                    image.hidden = true;
                }
            }

            cartItems.appendChild(item);
        });
    }


    // =====================================
    // 9. CHANGE CART QUANTITIES
    // =====================================

    cartItems.addEventListener("click", event => {

        const button = event.target.closest("[data-cart-action]");

        if (!button) return;

        const productId = button.dataset.id;
        const action = button.dataset.cartAction;

        if (!cart.has(productId)) return;

        const currentQuantity = cart.get(productId);

        if (action === "increase") {

            cart.set(productId, currentQuantity + 1);

        } else if (action === "decrease") {

            if (currentQuantity > 1) {
                cart.set(productId, currentQuantity - 1);
            } else {
                cart.delete(productId);
            }

        } else if (action === "remove") {

            cart.delete(productId);
            showToast("Dish removed from your order.");

        }

        saveCart();
        renderCart();
    });


    // =====================================
    // 10. OPEN AND CLOSE SHOPPING CART
    // =====================================

    function openCart() {

        drawerBackdrop.hidden = false;

        cartDrawer.inert = false;
        cartDrawer.setAttribute("aria-hidden", "false");

        cartDrawer.classList.add("is-open");

        document.body.classList.add("no-scroll");

        requestAnimationFrame(() => {
            drawerBackdrop.classList.add("is-visible");
        });

        closeCartButton.focus();
    }

    function closeCart() {

        cartDrawer.classList.remove("is-open");
        drawerBackdrop.classList.remove("is-visible");

        cartDrawer.inert = true;
        cartDrawer.setAttribute("aria-hidden", "true");

        document.body.classList.remove("no-scroll");

        setTimeout(() => {
            drawerBackdrop.hidden = true;
        }, 300);

        cartTrigger.focus();
    }

    cartTrigger.addEventListener("click", openCart);
    closeCartButton.addEventListener("click", closeCart);
    continueShopping.addEventListener("click", closeCart);
    drawerBackdrop.addEventListener("click", closeCart);


    // =====================================
    // 11. MOBILE NAVIGATION
    // =====================================

    if (menuToggle && primaryNav) {

        menuToggle.addEventListener("click", () => {

            const isOpen = primaryNav.classList.toggle("is-open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });

        primaryNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                primaryNav.classList.remove("is-open");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");

            });
        });
    }


    // =====================================
    // 12. HEADER SCROLL EFFECT
    // =====================================

    const header = document.getElementById("siteHeader");

    if (header) {

        window.addEventListener("scroll", () => {

            header.classList.toggle(
                "scrolled",
                window.scrollY > 50
            );

        }, { passive: true });
    }


    // =====================================
    // 13. CHECKOUT WINDOW
    // =====================================

    function resetCheckoutView() {

        checkoutForm.hidden = false;
        orderSuccess.hidden = true;
        checkoutForm.reset();
    }

    checkoutButton.addEventListener("click", () => {

        if (cart.size === 0) {
            showToast("Please add a dish before checkout.");
            return;
        }

        checkoutTotal.textContent = formatMoney(getSubtotal());

        resetCheckoutView();

        closeCart();

        checkoutDialog.showModal();
    });

    closeCheckout.addEventListener("click", () => {
        checkoutDialog.close();
    });

    finishOrder.addEventListener("click", () => {
        checkoutDialog.close();
    });

    checkoutDialog.addEventListener("close", resetCheckoutView);


    // =====================================
    // 14. SAVE SAMPLE ORDERS
    // =====================================

    function saveOrder(order) {

        try {

            const savedOrders = JSON.parse(
                localStorage.getItem(ORDER_STORAGE_KEY) || "[]"
            );

            if (!Array.isArray(savedOrders)) {
                throw new Error("Invalid saved order data.");
            }

            savedOrders.push(order);

            localStorage.setItem(
                ORDER_STORAGE_KEY,
                JSON.stringify(savedOrders)
            );

            return true;

        } catch (error) {

            console.error("Could not save order:", error);

            showToast("Order could not be saved in browser storage.");

            return false;
        }
    }


    // =====================================
    // 15. CHECKOUT FORM SUBMISSION
    // =====================================

    checkoutForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!checkoutForm.reportValidity()) return;

        if (cart.size === 0) {
            showToast("Your cart is empty.");
            return;
        }

        const formData = new FormData(checkoutForm);

        const orderNumber =
            "ETO-" + Date.now().toString(36).toUpperCase();

        const orderItems = Array.from(cart.entries()).map(
            ([productId, quantity]) => {

                const product = products.find(
                    item => item.id === productId
                );

                return {
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: quantity,
                    total: product.price * quantity
                };
            }
        );

        const order = {

            orderNumber: orderNumber,

            customer: {
                name: formData.get("customerName"),
                email: formData.get("customerEmail"),
                phone: formData.get("customerPhone"),
                orderType: formData.get("orderType"),
                notes: formData.get("orderNotes")
            },

            items: orderItems,

            total: getSubtotal(),

            createdAt: new Date().toISOString(),

            status: "Sample Order"
        };

        const saved = saveOrder(order);

        if (!saved) return;

        successOrderNumber.textContent = orderNumber;

        // Clear the shopping cart.

        cart.clear();

        saveCart();
        renderCart();

        // Display confirmation.

        checkoutForm.hidden = true;
        orderSuccess.hidden = false;

        showToast("Your sample order has been created.");
    });


    // =====================================
    // 16. AUTOMATIC COPYRIGHT YEAR
    // =====================================

    const currentYear = getElement("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // =====================================
    // 17. ESCAPE KEY FOR SHOPPING CART
    // =====================================

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            cartDrawer.classList.contains("is-open")
        ) {
            closeCart();
        }
    });


    // =====================================
    // 18. INITIALIZE WEBSITE
    // =====================================

    loadCart();

    renderProducts();

    renderCart();

    console.log("Étoile Fine Dining loaded successfully.");

});
