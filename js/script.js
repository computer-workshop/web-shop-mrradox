// اطلاعات محصولات فروشگاه
const products = [
    {
        id: 1,
        name: "دسته بازی حرفه‌ای",
        description: "مناسب برای تجربه بهتر بازی",
        price: 3500000,
        image: "🎮"
    },
    {
        id: 2,
        name: "مانیتور گیمینگ",
        description: "تصویر شفاف و کیفیت بالا",
        price: 12000000,
        image: "🖥️"
    },
    {
        id: 3,
        name: "میکروفون حرفه‌ای",
        description: "مناسب استریم و ضبط صدا",
        price: 2800000,
        image: "🎙️"
    },
    {
        id: 4,
        name: "صندلی گیمینگ",
        description: "طراحی مناسب برای بازی و کار",
        price: 8500000,
        image: "🪑"
    }
];

// بررسی اعتبار اطلاعات یک محصول در سبد خرید
function isValidCartItem(item) {
    return item &&
        Number.isInteger(item.id) &&
        products.some(function(product) {
            return product.id === item.id;
        }) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= 99;
}

// دریافت و اعتبارسنجی سبد خرید
function loadCart() {
    try {
        const savedCart = JSON.parse(
            localStorage.getItem("radox-cart")
        );

        if (!Array.isArray(savedCart)) {
            return [];
        }

        return savedCart
            .filter(isValidCartItem)
            .map(function(item) {
                const product = products.find(function(product) {
                    return product.id === item.id;
                });

                return {
                    ...product,
                    quantity: item.quantity
                };
            });

    } catch (error) {
        console.log("اطلاعات سبد خرید نامعتبر است.");
        return [];
    }
}

let cart = loadCart();

// ذخیره سبد خرید
function saveCart() {
    localStorage.setItem("radox-cart", JSON.stringify(cart));
}

// نمایش محصولات
function renderProducts() {

    const productList = document.getElementById("product-list");

    if (!productList) return;

    productList.innerHTML = "";

    products.forEach(function(product) {

        productList.innerHTML += `
            <article class="product-card">
                <div class="product-image">
                    ${product.image}
                </div>

                <h3>${product.name}</h3>
                <p>${product.description}</p>

                <strong>
                    ${product.price.toLocaleString("fa-IR")} تومان
                </strong>

                <button class="product-button"
                    onclick="addToCart(${product.id})">
                    افزودن به سبد خرید
                </button>
            </article>
        `;
    });
}

// افزودن محصول به سبد خرید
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
            alert("حداکثر تعداد مجاز برای هر محصول ۹۹ عدد است.");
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
    alert(selectedProduct.name + " به سبد خرید اضافه شد.");
}

// نمایش تعداد محصولات
function updateCartCount() {

    const cartCount = document.getElementById("cart-count");

    if (!cartCount) return;

    let count = 0;

    cart.forEach(function(product) {
        count += product.quantity;
    });

    cartCount.textContent = count.toLocaleString("fa-IR");
}

// نمایش سبد خرید
function renderCart() {

    const cartItems = document.getElementById("cart-items");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>سبد خرید شما خالی است.</p>";

    } else {

        cart.forEach(function(product, index) {

            const productTotal = product.price * product.quantity;

            total += productTotal;

            cartItems.innerHTML += `
                <article class="product-card">

                    <h3>${product.name}</h3>

                    <p>
                        قیمت واحد:
                        ${product.price.toLocaleString("fa-IR")} تومان
                    </p>

                    <p>تعداد: ${product.quantity}</p>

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

    const cartTotal = document.getElementById("cart-total");

    if (cartTotal) {
        cartTotal.textContent =
            "مبلغ کل: " + total.toLocaleString("fa-IR") + " تومان";
    }
}

// تغییر تعداد محصول
function changeQuantity(index, amount) {

    if (!Number.isInteger(index) ||
        !Number.isInteger(amount) ||
        !cart[index]) {
        return;
    }

    const newQuantity = cart[index].quantity + amount;

    if (newQuantity > 99) {
        alert("حداکثر تعداد مجاز ۹۹ عدد است.");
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

// حذف محصول
function removeFromCart(index) {

    if (!Number.isInteger(index) || !cart[index]) {
        return;
    }

    cart.splice(index, 1);

    saveCart();
    renderCart();
    updateCartCount();
}

// خالی کردن سبد خرید
function clearCart() {

    cart = [];

    saveCart();
    renderCart();
    updateCartCount();
}

// ثبت سفارش آزمایشی
function checkout() {

    const message = document.getElementById("checkout-message");

    if (cart.length === 0) {

        if (message) {
            message.textContent = "سبد خرید شما خالی است!";
        }

        return;
    }

    let total = 0;

    cart.forEach(function(product) {
        total += product.price * product.quantity;
    });

    if (message) {
        message.textContent =
            "سفارش آزمایشی شما با مبلغ " +
            total.toLocaleString("fa-IR") +
            " تومان ثبت شد.";
    }

    cart = [];

    saveCart();
    renderCart();
    updateCartCount();
}

// اجرای توابع
saveCart();
renderProducts();
renderCart();
updateCartCount();