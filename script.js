const products = [
    {
        id: 1,
        name: "Keripik Pisang",
        category: "Makanan",
        price: 15000,
        image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500"
    },
    {
        id: 2,
        name: "Kopi Lokal",
        category: "Minuman",
        price: 25000,
        image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500"
    },
    {
        id: 3,
        name: "Tas Anyaman",
        category: "Kerajinan",
        price: 50000,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500"
    },
    {
        id: 4,
        name: "Baju Batik",
        category: "Fashion",
        price: 85000,
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500"
    },
    {
        id: 5,
        name: "Kue Tradisional",
        category: "Makanan",
        price: 20000,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
        id: 6,
        name: "Jus Buah",
        category: "Minuman",
        price: 12000,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
    },
    {
        id: 7,
        name: "Kerajinan Lokal",
        category: "Kerajinan",
        price: 45000,
        image: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=500"
    },
    {
        id: 8,
        name: "Kaos Lokal",
        category: "Fashion",
        price: 65000,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    }
];

// Keranjang belanja
let cart = [];

// Format harga rupiah
function formatRupiah(number) {
    return "Rp" + number.toLocaleString("id-ID");
}

// Menampilkan produk
function showProducts(data) {
    const productList = document.getElementById("product-list");

    if (!productList) return;

    if (data.length === 0) {
        productList.innerHTML = "<p>Produk tidak ditemukan.</p>";
        return;
    }

    productList.innerHTML = data.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <div class="price">
                    ${formatRupiah(product.price)}
                </div>
                <button class="add-cart"
                    onclick="addToCart(${product.id})">
                    + Keranjang
                </button>
            </div>
        </div>
    `).join("");
}

// Menambahkan produk ke keranjang
function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    showCart();
}

// Menampilkan isi keranjang
function showCart() {
    const cartList = document.getElementById("cart-list");
    const totalElement = document.getElementById("total");
    const cartCount = document.getElementById("cart-count");

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;
    });

    if (cartList) {
        if (cart.length === 0) {
            cartList.innerHTML = "Keranjang masih kosong.";
        } else {
            cartList.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <span>
                        ${item.name} (${item.quantity}x)
                    </span>

                    <span>
                        ${formatRupiah(item.price * item.quantity)}
                    </span>

                    <button onclick="removeCart(${item.id})">
                        Hapus
                    </button>
                </div>
            `).join("");
        }
    }

    if (cartCount) {
        cartCount.textContent = count;
    }

    if (totalElement) {
        totalElement.textContent =
            "Total: " + formatRupiah(total);
    }
}

// Menghapus produk dari keranjang
function removeCart(id) {
    cart = cart.filter(item => item.id !== id);
    showCart();
}

// Filter kategori produk
function filterCategory(category) {
    if (category === "Semua") {
        showProducts(products);
    } else {
        const filtered = products.filter(
            item => item.category === category
        );

        showProducts(filtered);
    }
}

// Pencarian produk
function searchProducts() {
    const searchInput = document.getElementById("search");

    if (!searchInput) return;

    const keyword = searchInput.value.toLowerCase().trim();

    const result = products.filter(item =>
        item.name.toLowerCase().includes(keyword)
    );

    showProducts(result);
}

// Proses checkout
function checkout() {
    if (cart.length === 0) {
        alert("Keranjang belanja masih kosong!");
        return;
    }

    alert(
        "Pesanan berhasil dibuat! Terima kasih sudah berbelanja."
    );

    cart = [];
    showCart();
}

// Menampilkan produk ketika halaman dibuka
showProducts(products);
showCart();