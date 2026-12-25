// ==========================================
// اطلاعات محصولات فروشگاه
// ==========================================

// ==========================================
// خواندن اطلاعات محصولات از کارت‌های HTML
// ==========================================

const products = Array.from(
    document.querySelectorAll(".product-card[data-product-id]")
).map(card => {
    const image = card.querySelector(".product-image img");

    return {
        id: Number(card.dataset.productId),
        name: card.querySelector("h3")?.textContent.trim() || "",
        description: card.querySelector(".product-description")?.textContent.trim() || "",
        price: Number(card.dataset.price),
        image: image?.getAttribute("src") || ""
    };
}).filter(product =>
    Number.isInteger(product.id) &&
    product.id > 0 &&
    product.name &&
    Number.isSafeInteger(product.price) &&
    product.price > 0 &&
    product.image
);

// ==========================================
// تنظیمات ارسال سفارش
// ==========================================

const SHIPPING_COST = 150000;
const FREE_SHIPPING_LIMIT = 10000000;

let isCheckingOut = false;

// ==========================================
// بررسی اعتبار اطلاعات محصول
// ==========================================

function isValidCartItem(item) {
    return (
        item &&
        Number.isInteger(item.id) &&
        item.id > 0 &&
        typeof item.name === "string" &&
        item.name.trim() !== "" &&
        Number.isSafeInteger(item.price) &&
        item.price > 0 &&
        Number.isInteger(item.quantity) &&
        item.quantity >= 1 &&
        item.quantity <= 99
    );
}

// ==========================================
// دریافت اطلاعات سبد خرید
// ==========================================

function loadCart() {
    try {
        const savedCart = JSON.parse(
            localStorage.getItem("radox-cart")
        );

        if (!Array.isArray(savedCart)) {
            return [];
        }

        return savedCart.filter(isValidCartItem);

    } catch (error) {
        console.error("خطا در خواندن سبد خرید:", error);
        return [];
    }
}


let cart = loadCart();

// ==========================================
// ذخیره سبد خرید
// ==========================================

function saveCart() {

    localStorage.setItem(
        "radox-cart",
        JSON.stringify(cart)
    );
}

// ==========================================
// نمایش اعلان داخل صفحه
// ==========================================

function showNotification(message, type = "success") {

    // حذف اعلان قبلی
    const oldNotification = document.querySelector(".notification");

    if (oldNotification) {
        oldNotification.remove();
    }

    // ساخت اعلان جدید
    const notification = document.createElement("div");

    notification.className = "notification " + type;
    notification.textContent = message;

    document.body.appendChild(notification);

    // نمایش اعلان
    setTimeout(function() {
        notification.classList.add("show");
    }, 10);

    // حذف خودکار بعد از 3 ثانیه
    setTimeout(function() {

        notification.classList.remove("show");

        setTimeout(function() {
            notification.remove();
        }, 300);

    }, 3000);
}

// ==========================================
// مدیریت تاریخچه سفارش‌ها
// ==========================================

// بررسی اعتبار سفارش ذخیره‌شده

function isValidOrder(order) {

    return order &&
        Number.isSafeInteger(order.id) &&
        typeof order.date === "string" &&
        Array.isArray(order.items) &&
        order.items.length > 0 &&
        Number.isSafeInteger(order.subtotal) &&
        Number.isSafeInteger(order.shipping) &&
        Number.isSafeInteger(order.total) &&
        order.total > 0 &&
        order.items.every(function(item) {
            return isValidCartItem(item);
        });
}

// دریافت سفارش‌های قبلی

// دریافت سفارش‌های قبلی

function loadOrders() {

    try {

        const savedOrders = JSON.parse(
            localStorage.getItem("radox-orders")
        );

        if (!Array.isArray(savedOrders)) {
            return [];
        }

        return savedOrders.filter(isValidOrder);

    } catch (error) {

        console.log("اطلاعات تاریخچه سفارش‌ها نامعتبر است.");
        return [];
    }
}

// آرایه سفارش‌های قبلی

let orders = loadOrders();

// ذخیره تاریخچه سفارش‌ها

function saveOrders() {

    localStorage.setItem(
        "radox-orders",
        JSON.stringify(orders)
    );
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    })[character]);
}

// ==========================================
// نمایش تاریخچه سفارش‌ها
// ==========================================

function renderOrderHistory() {

    const historyElement = document.getElementById("order-history");

    if (!historyElement) return;

    historyElement.innerHTML = "";

    // بررسی خالی بودن تاریخچه سفارش‌ها

    if (orders.length === 0) {

        historyElement.innerHTML = `
            <div class="empty-orders">

                <div class="empty-orders-icon">📦</div>

                <h3>هنوز سفارشی ثبت نکرده‌اید</h3>

                <p>
                    بعد از ثبت سفارش، اطلاعات آن در این قسمت نمایش داده می‌شود.
                </p>

                <a href="products.html" class="orders-shop-button">
                    مشاهده محصولات
                </a>

            </div>
        `;

        return;
    }

    // نمایش سفارش‌ها

    orders.forEach(function(order) {

        let itemsHTML = "";

        order.items.forEach(function(item) {

            itemsHTML += `
                <div class="order-item">

                    <span class="order-item-name">
                        ${item.name}
                    </span>

                    <span>
                        تعداد: ${item.quantity.toLocaleString("fa-IR")}
                    </span>

                    <span>
                        ${item.price.toLocaleString("fa-IR")} تومان
                    </span>

                </div>
            `;
        });

        historyElement.innerHTML += `

            <article class="order-card">

                <div class="order-header">

                    <h3>
                        سفارش شماره
                        ${order.id.toLocaleString("fa-IR")}
                    </h3>

                    <span class="order-status">
                        ثبت شده
                    </span>

                </div>

                <p class="order-date">
                    تاریخ ثبت: ${order.date}
                </p>

                ${order.buyer ? `
                    <div class="order-buyer-details">
                        <h4>اطلاعات خریدار</h4>
                        <p>نام: ${escapeHTML(order.buyer.name)}</p>
                        <p>تلفن: ${escapeHTML(order.buyer.phone)}</p>
                        <p>استان: ${escapeHTML(order.buyer.province)}</p>
                        <p>کد پستی: ${escapeHTML(order.buyer.postalCode)}</p>
                        <p>نشانی: ${escapeHTML(order.buyer.address)}</p>
                        <p>روش ارسال: ${escapeHTML(order.buyer.shippingMethod)}</p>
                    </div>
                ` : ""}

                <div class="order-items">

                    <h4>محصولات سفارش</h4>

                    ${itemsHTML}

                </div>

                <div class="order-totals">

                    <p>
                        مبلغ کالاها:
                        <strong>
                            ${order.subtotal.toLocaleString("fa-IR")} تومان
                        </strong>
                    </p>

                    <p>
                        هزینه ارسال:
                        <strong>
                            ${order.shipping.toLocaleString("fa-IR")} تومان
                        </strong>
                    </p>

                    <div class="order-final-total">

                        مبلغ نهایی:

                        <strong>
                            ${order.total.toLocaleString("fa-IR")} تومان
                        </strong>

                    </div>

                </div>

            </article>
        `;
    });
}


// ==========================================
// نمایش جزئیات محصول
// ==========================================

function showProductDetails(productId) {

    const product = products.find(function(item) {
        return item.id === productId;
    });

    if (!product) return;

    // حذف پنجره قبلی در صورت وجود
    closeProductDetails();

    // ساخت پنجره جزئیات
    const modal = document.createElement("div");

    modal.className = "product-modal";
    modal.id = "product-modal";

    modal.innerHTML = `
        <div class="product-modal-content">

            <button
                class="modal-close"
                onclick="closeProductDetails()">
                ×
            </button>

            <div class="modal-product-image">
                <img
                    src="${product.image}"
                    alt="${product.name}">
            </div>

            <h2>${product.name}</h2>

            <p>${product.description}</p>

            <strong>
                ${product.price.toLocaleString("fa-IR")} تومان
            </strong>

            <button
                class="product-button"
                onclick="addToCart(${product.id}); closeProductDetails();">
                افزودن به سبد خرید
            </button>

        </div>
    `;

    document.body.appendChild(modal);

    // بستن با کلیک روی فضای بیرون پنجره
    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            closeProductDetails();
        }
    });
}


// ==========================================
// بستن پنجره جزئیات محصول
// ==========================================

function closeProductDetails() {

    const modal = document.getElementById("product-modal");

    if (modal) {
        modal.remove();
    }
}


// بستن پنجره جزئیات با کلید Escape

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeProductDetails();
    }

});

// ==========================================
// افزودن محصول به سبد خرید
// ==========================================

function addToCart(productId) {

    const selectedProduct = products.find(function(product) {
        return product.id === productId;
    });

    if (!selectedProduct) return;

    const existingProduct = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingProduct) {

        if (existingProduct.quantity >= 99) {

            showNotification(
                "حداکثر تعداد مجاز ۹۹ عدد است.",
                "error"
            );

            return;
        }

        existingProduct.quantity++;

    } else {

        cart.push({
            ...selectedProduct,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();

    showNotification(
        selectedProduct.name + " به سبد خرید اضافه شد."
    );
}

// ==========================================
// نمایش تعداد محصولات در منو
// ==========================================

function updateCartCount() {

    const cartCount = document.getElementById("cart-count");

    if (!cartCount) return;

    let count = 0;

    cart.forEach(function(product) {
        count += product.quantity;
    });

    cartCount.textContent = count.toLocaleString("fa-IR");
}

// ==========================================
// محاسبه خلاصه سفارش
// ==========================================

function calculateOrderSummary() {

    let subtotal = 0;
    let quantity = 0;

    cart.forEach(function(product) {

        subtotal += product.price * product.quantity;
        quantity += product.quantity;
    });

    let shipping = 0;

    if (quantity > 0 && subtotal < FREE_SHIPPING_LIMIT) {
        shipping = SHIPPING_COST;
    }

    const total = subtotal + shipping;

    return {
        subtotal: subtotal,
        quantity: quantity,
        shipping: shipping,
        total: total
    };
}

// ==========================================
// نمایش خلاصه سفارش
// ==========================================

function renderOrderSummary() {

    const summary = calculateOrderSummary();

    const quantityElement = document.getElementById("cart-quantity");
    const subtotalElement = document.getElementById("cart-subtotal");
    const shippingElement = document.getElementById("shipping-cost");
    const shippingMessage = document.getElementById("shipping-message");
    const totalElement = document.getElementById("cart-total");

    if (quantityElement) {

        quantityElement.textContent =
            summary.quantity.toLocaleString("fa-IR");
    }

    if (subtotalElement) {

        subtotalElement.textContent =
            summary.subtotal.toLocaleString("fa-IR") + " تومان";
    }

    if (shippingElement) {

        shippingElement.textContent =
            summary.shipping.toLocaleString("fa-IR") + " تومان";
    }

    if (shippingMessage) {

        if (summary.quantity === 0) {

            shippingMessage.textContent =
                "هنوز محصولی انتخاب نکرده‌اید.";

        } else if (summary.shipping === 0) {

            shippingMessage.textContent =
                "تبریک! ارسال سفارش شما رایگان است.";

        } else {

            shippingMessage.textContent =
                "با خرید ۱۰ میلیون تومان، ارسال رایگان می‌شود.";
        }
    }

    if (totalElement) {

        totalElement.textContent =
            "مبلغ نهایی: " +
            summary.total.toLocaleString("fa-IR") +
            " تومان";
    }
}

// ==========================================
// نمایش سبد خرید
// ==========================================

function renderCart() {

    const cartItems = document.getElementById("cart-items");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>سبد خرید شما خالی است.</p>";

    } else {

        cart.forEach(function(product, index) {

            const productTotal =
                product.price * product.quantity;

            cartItems.innerHTML += `
                <article class="product-card">

                    <h3>${product.name}</h3>

                    <p>
                        قیمت واحد:
                        ${product.price.toLocaleString("fa-IR")} تومان
                    </p>

                    <p>
                        تعداد:
                        ${product.quantity.toLocaleString("fa-IR")}
                    </p>

                    <p>
                        قیمت کل:
                        ${productTotal.toLocaleString("fa-IR")} تومان
                    </p>

                    <button class="product-button"
                        onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                    <button class="product-button"
                        onclick="changeQuantity(${index}, -1)">
                        -
                    </button>

                    <button class="product-button"
                        onclick="removeFromCart(${index})">
                        حذف محصول
                    </button>

                </article>
            `;
        });
    }

    renderOrderSummary();
}

// ==========================================
// تغییر تعداد محصول
// ==========================================

function changeQuantity(index, amount) {

    if (!Number.isInteger(index) ||
        !Number.isInteger(amount) ||
        !cart[index]) {

        return;
    }

    const newQuantity =
        cart[index].quantity + amount;

    if (newQuantity > 99) {

        showNotification(
            "حداکثر تعداد مجاز ۹۹ عدد است.",
            "error"
        );

        return;
    }

    if (newQuantity <= 0) {

        cart.splice(index, 1);

    } else {

        cart[index].quantity = newQuantity;
    }

    saveCart();
    renderCart();
    updateCartCount();
}

// ==========================================
// حذف محصول
// ==========================================

function removeFromCart(index) {

    if (!Number.isInteger(index) || !cart[index]) {
        return;
    }

    cart.splice(index, 1);

    saveCart();
    renderCart();
    updateCartCount();
}

// ==========================================
// خالی کردن سبد خرید
// ==========================================

function clearCart() {

    cart = [];

    saveCart();
    renderCart();
    updateCartCount();
}

// ==========================================
// ثبت سفارش آزمایشی
// ==========================================

function checkout(event) {

    if (event) event.preventDefault();

    const form = document.getElementById("buyer-form");
    const message = document.getElementById("checkout-message");
    const submitButton = form ? form.querySelector('button[type="submit"]') : null;

    if (isCheckingOut) return;

    if (cart.length === 0) {
        if (message) message.textContent = "سبد خرید شما خالی است! ابتدا محصولی به سبد خرید اضافه کنید.";
        return;
    }

    if (!form || !form.reportValidity()) return;

    const summary = calculateOrderSummary();
    if (!Number.isSafeInteger(summary.total) || summary.total <= 0) {
        if (message) message.textContent = "خطا در محاسبه مبلغ سفارش!";
        return;
    }

    const formData = new FormData(form);
    const buyer = {
        name: String(formData.get("buyerName") || "").trim(),
        phone: String(formData.get("buyerPhone") || "").trim(),
        province: String(formData.get("buyerProvince") || "").trim(),
        postalCode: String(formData.get("buyerPostal") || "").trim(),
        address: String(formData.get("buyerAddress") || "").trim(),
        shippingMethod: String(formData.get("shippingMethod") || "").trim()
    };

    if (Object.values(buyer).some(value => !value)) {
        if (message) message.textContent = "لطفاً تمام مشخصات خریدار را تکمیل کنید.";
        return;
    }

    isCheckingOut = true;
    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "در حال ثبت سفارش...";
    }

    const orderItems = cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
    }));

    const newOrder = {
        id: Date.now(),
        date: new Date().toLocaleString("fa-IR"),
        buyer: buyer,
        items: orderItems,
        subtotal: summary.subtotal,
        shipping: summary.shipping,
        total: summary.total
    };

    try {
        orders.push(newOrder);
        saveOrders();
        localStorage.setItem("radox-last-order", JSON.stringify(newOrder));
        cart = [];
        saveCart();
        window.location.href = "success.html";
    } catch (error) {
        orders = orders.filter(order => order.id !== newOrder.id);
        if (message) message.textContent = "ثبت سفارش انجام نشد. فضای ذخیره‌سازی مرورگر را بررسی کنید.";
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "ثبت نهایی سفارش";
        }
        isCheckingOut = false;
    }
}

// ==========================================
// اجرای توابع هنگام بارگذاری صفحه
// ==========================================

saveCart();

renderCart();

updateCartCount();

renderOrderHistory();
// ==========================================
// منوی همبرگری موبایل
// ==========================================

function toggleMenu() {

    const nav = document.getElementById("main-nav");
    const button = document.getElementById("menu-toggle");

    if (!nav || !button) return;

    nav.classList.toggle("active");

    const isOpen = nav.classList.contains("active");

    button.setAttribute("aria-expanded", isOpen);

    button.textContent = isOpen ? "✕" : "☰";
}


// بستن منو بعد از انتخاب لینک

document.querySelectorAll("#main-nav a").forEach(function(link) {

    link.addEventListener("click", function() {

        const nav = document.getElementById("main-nav");
        const button = document.getElementById("menu-toggle");

        if (nav && button) {
            nav.classList.remove("active");
            button.setAttribute("aria-expanded", "false");
            button.textContent = "☰";
        }

    });

});