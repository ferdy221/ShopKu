
/* ==============================
   DATA PRODUK
============================== */

const products = [
    {
        id: 1,
        name: "Kaos Oversize",
        category: "Fashion",
        price: 85000,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 2,
        name: "Hoodie Premium",
        category: "Fashion",
        price: 175000,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"
    },
    {
        id: 3,
        name: "Sepatu Sneakers",
        category: "Fashion",
        price: 250000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Tas Selempang",
        category: "Fashion",
        price: 120000,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"
    },
    {
        id: 5,
        name: "Headphone Wireless",
        category: "Elektronik",
        price: 199000,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 6,
        name: "Smartwatch",
        category: "Elektronik",
        price: 350000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 7,
        name: "Keyboard Mechanical",
        category: "Elektronik",
        price: 275000,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
    },
    {
        id: 8,
        name: "Mouse Wireless",
        category: "Elektronik",
        price: 95000,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500"
    },
    {
        id: 9,
        name: "Jam Tangan",
        category: "Aksesoris",
        price: 150000,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500"
    },
    {
        id: 10,
        name: "Kacamata Fashion",
        category: "Aksesoris",
        price: 75000,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 11,
        name: "Topi Casual",
        category: "Aksesoris",
        price: 65000,
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500"
    },
    {
        id: 12,
        name: "Gelang Minimalis",
        category: "Aksesoris",
        price: 45000,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500"
    }
];


/* ==============================
   VARIABEL
============================== */

let cart = JSON.parse(localStorage.getItem("shopku-cart")) || [];

let selectedCategory = "Semua";


/* ==============================
   FORMAT RUPIAH
============================== */

function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(number);
}


/* ==============================
   MENAMPILKAN PRODUK
============================== */

function renderProducts() {
    const productList = document.getElementById("product-list");
    const searchInput = document.getElementById("search");

    const keyword = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product => {
        const matchCategory =
            selectedCategory === "Semua" ||
            product.category === selectedCategory;

        const matchSearch =
            product.name.toLowerCase().includes(keyword) ||
            product.category.toLowerCase().includes(keyword);

        return matchCategory && matchSearch;
    });

    if (filteredProducts.length === 0) {
        productList.innerHTML = `
            <div class="no-product">
                <h3>Produk tidak ditemukan!</h3>
                <p>Coba gunakan kata kunci lainnya.</p>
            </div>
        `;
        return;
    }

    productList.innerHTML = filteredProducts.map(product => `
        <div class="product-card">

            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
                onerror="this.onerror=null;this.src='https://placehold.co/500x400?text=ShopKu'"
            >

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p class="product-price">
                    ${formatRupiah(product.price)}
                </p>

                <button
                    class="add-cart-btn"
                    onclick="addToCart(${product.id})"
                >
                    + Tambah ke Keranjang
                </button>

            </div>
        </div>
    `).join("");
}


/* ==============================
   FILTER KATEGORI
============================== */

function filterCategory(category, button) {
    selectedCategory = category;

    document.querySelectorAll(".categories button")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    renderProducts();
}


/* ==============================
   TAMBAH KE KERANJANG
============================== */

function addToCart(productId) {

    const product = products.find(p => p.id === productId);

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    renderCart();

}


/* ==============================
   SIMPAN KERANJANG
============================== */

function saveCart() {
    localStorage.setItem("shopku-cart", JSON.stringify(cart));
}


/* ==============================
   TAMPILKAN KERANJANG
============================== */

function renderCart() {

    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;
    });

    cartCount.textContent = totalItems;
    cartTotal.textContent = formatRupiah(totalPrice);

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <div style="font-size:45px;">🛒</div>
                <p>Keranjang masih kosong.</p>
                <p>Yuk, mulai belanja!</p>
            </div>
        `;

        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>${formatRupiah(item.price)}</p>

                <div class="quantity-control">

                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                </div>

            </div>

            <button
                class="remove-btn"
                onclick="removeFromCart(${item.id})"
                title="Hapus produk"
            >
                🗑
            </button>

        </div>
    `).join("");

}


/* ==============================
   UBAH JUMLAH PRODUK
============================== */

function changeQuantity(productId, change) {

    const item = cart.find(item => item.id === productId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
    }

    saveCart();
    renderCart();

}


/* ==============================
   HAPUS PRODUK
============================== */

function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    saveCart();
    renderCart();

}


/* ==============================
   BUKA / TUTUP KERANJANG
============================== */

function toggleCart() {

    document.body.classList.toggle("cart-open");

}


/* ==============================
   CHECKOUT WHATSAPP
============================== */

function checkout() {

    if (cart.length === 0) {
        alert("Keranjang belanja masih kosong!");
        return;
    }

    // GANTI DENGAN NOMOR WHATSAPP TOKO
    // Gunakan kode negara 62 tanpa tanda +

    const nomorWhatsApp = "6281234567890";

    let total = 0;

    let message = "Halo ShopKu! Saya ingin memesan produk berikut:\n\n";

    cart.forEach((item, index) => {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        message += `${index + 1}. ${item.name}\n`;
        message += `   Jumlah: ${item.quantity}\n`;
        message += `   Harga: ${formatRupiah(item.price)}\n`;
        message += `   Subtotal: ${formatRupiah(subtotal)}\n\n`;

    });

    message += "--------------------------\n";
    message += `TOTAL PEMBAYARAN: ${formatRupiah(total)}\n\n`;
    message += "Mohon informasi mengenai pembayaran dan pengiriman. Terima kasih!";

    const whatsappURL =
        `https://wa.me/${nomorWhatsApp}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

}


/* ==============================
   INISIALISASI WEBSITE
============================== */

document.addEventListener("DOMContentLoaded", function() {

    renderProducts();

    renderCart();

});