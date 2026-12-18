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

// دریافت سبد خرید از حافظه مرورگر
let cart = JSON.parse(localStorage.getItem("radox-cart")) || [];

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

    if (selectedProduct) {

        const existingProduct = cart.find(function(item) {
            return item.id === productId;
        });

        if (existingProduct) {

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
}

// نمایش تعداد محصولات
function updateCartCount() {

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {

        let count = 0;

        cart.forEach(function(product) {
            count += product.quantity;
        });

        cartCount.textContent = count;
    }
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

    document.getElementById("cart-total").textContent =
        "مبلغ کل: " + total.toLocaleString("fa-IR") + " تومان";
}

// تغییر تعداد محصول
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    renderCart();
    updateCartCount();
}

// حذف محصول
function removeFromCart(index) {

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

        message.textContent = "سبد خرید شما خالی است!";

        return;
    }

    let total = 0;

    cart.forEach(function(product) {
        total += product.price * product.quantity;
    });

    message.textContent =
        "سفارش آزمایشی شما با مبلغ " +
        total.toLocaleString("fa-IR") +
        " تومان ثبت شد.";

    cart = [];

    saveCart();
    renderCart();
    updateCartCount();
}

// اجرای توابع
renderProducts();
renderCart();
updateCartCount();