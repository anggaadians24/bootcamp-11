// 50 Data Produk Furniture
const products = [
  // Kategori: Ruang Tamu (1-10)
  {
    id: 1,
    name: "Sofa Minimalis Oslo 3 Dudukan",
    description: "Sofa fabric abu-abu charcoal dengan rangka kayu solid yang kokoh dan bantal empuk.",
    category: "Ruang Tamu",
    image: "img/Sofa-Minimalis-Oslo.webp",
    price: 4500000
  },
  {
    id: 2,
    name: "Sofa Bed Lipat Nordik",
    description: "Sofa multifungsi yang dapat diubah menjadi tempat tidur nyaman dalam hitungan detik.",
    category: "Ruang Tamu",
    image: "img/Sofa-Bed-Lipat-Nordik.webp",
    price: 3250000
  },
  {
    id: 3,
    name: "Meja Tamu Kaca Rangka Besi",
    description: "Coffee table modern dengan permukaan kaca tempered dan rangka baja matte black.",
    category: "Ruang Tamu",
    image: "img/Meja-Tamu-Kaca-Rangka-Besi.webp",
    price: 1350000
  },
  {
    id: 4,
    name: "Meja TV Industrial Kencana",
    description: "Rak TV panjang 160 cm dengan kombinasi kayu jati belanda dan besi hollow hitam.",
    category: "Ruang Tamu",
    image: "img/Meja-TV-Industrial.webp",
    price: 1850000
  },
  {
    id: 5,
    name: "Armchair Kulit Vintage",
    description: "Kursi santai satu dudukan berbalut kulit sintetis premium berwarna cokelat tua.",
    category: "Ruang Tamu",
    image: "img/arm-chair-kulit.webp",
    price: 2100000
  },
  {
    id: 6,
    name: "Meja Samping Bundar Marmer",
    description: "Side table ringkas bermotif marmer putih dengan kaki logam ramping.",
    category: "Ruang Tamu",
    image: "img/Meja-Samping-Bundar-Marmer.webp",
    price: 750000
  },
  {
    id: 7,
    name: "Rak Buku Terbuka 5 Tingkat",
    description: "Rak pajangan bergaya modern minimalis untuk buku, tanaman hias, dan dekorasi.",
    category: "Ruang Tamu",
    image: "img/Rak-Buku-Terbuka-5-Tingkat.webp",
    price: 1450000
  },
  {
    id: 8,
    name: "Sofa L-Shape Modern Jakarta",
    description: "Sofa sudut berukuran besar dengan dudukan busa high-density yang tahan lama.",
    category: "Ruang Tamu",
    image: "img/Sofa-L-Shape-Modern.webp",
    price: 6800000
  },
  {
    id: 9,
    name: "Ottoman Penyimpanan Velvet",
    description: "Bangku kaki bulat dengan ruang penyimpanan tersembunyi di bawah bantalan.",
    category: "Ruang Tamu",
    image: "img/Ottoman-Penyimpanan-Velvet.webp",
    price: 550000
  },
  {
    id: 10,
    name: "Kabinet Sepatu Minimalis 3 Pintu",
    description: "Lemari sepatu ramping berkapasitas hingga 18 pasang dengan ventilasi udara belakang.",
    category: "Ruang Tamu",
    image: "img/Kabinet-Sepatu-Minimalis-3.webp",
    price: 1200000
  },

  // Kategori: Kamar Tidur (11-20)
  {
    id: 11,
    name: "Dipan Kayu Jati Queen Size",
    description: "Rangka tempat tidur ukuran 160x200 cm dari kayu jati pilihan dengan headboard minimalis.",
    category: "Kamar Tidur",
    image: "img/Dipan-Kayu-Jati-Queen-Size.webp",
    price: 3900000
  },
  {
    id: 12,
    name: "Lemari Pakaian Sliding 2 Pintu",
    description: "Lemari geser hemat tempat dilengkapi cermin penuh dan rak gantung luas.",
    category: "Kamar Tidur",
    image: "img/Lemari-Pakaian-Sliding-2-Pintu.webp",
    price: 3400000
  },
  {
    id: 13,
    name: "Nakas Minimalis 2 Laci",
    description: "Meja samping tempat tidur ringkas berwarna putih doff dengan rel laci soft-close.",
    category: "Kamar Tidur",
    image: "img/Nakas-Minimalis-2-Laci.webp",
    price: 650000
  },
  {
    id: 14,
    name: "Meja Rias LED Cermin Bulat",
    description: "Meja rias elegan dengan cermin berlampu LED sentuh dan kursi stool empuk.",
    category: "Kamar Tidur",
    image: "img/Meja-Rias-LED-Cermin-Bulat.webp",
    price: 2250000
  },
  {
    id: 15,
    name: "Kasur Pocket Spring Orthopedic",
    description: "Matras queen size dengan pegas independen untuk menopang tulang belakang secara optimal.",
    category: "Kamar Tidur",
    image: "img/Kasur-Pocket-Spring-Orthopedic.webp",
    price: 4200000
  },
  {
    id: 16,
    name: "Chest of Drawers 4 Laci",
    description: "Lemari laci tinggi untuk menyimpan pakaian lipat agar kamar selalu rapi.",
    category: "Kamar Tidur",
    image: "img/Chest-of-Drawers-4-Laci.webp",
    price: 1950000
  },
  {
    id: 17,
    name: "Dipan Single Besi Industrial",
    description: "Rangka tempat tidur ukuran 120x200 cm berbahan besi kokoh anti karat.",
    category: "Kamar Tidur",
    image: "img/Dipan-Single-Besi-Industrial.webp",
    price: 1600000
  },
  {
    id: 18,
    name: "Lemari Pakaian 3 Pintu Kayu Oak",
    description: "Lemari pakaian klasik modern dengan tiga pintu dan dua laci bawah.",
    category: "Kamar Tidur",
    image: "img/Lemari-Pakaian-3-Pintu-Kayu-Oak.webp",
    price: 4750000
  },
  {
    id: 19,
    name: "Gantungan Baju Standing Hanger",
    description: "Rak gantung pakaian berdiri dari baja hitam dengan rak sepatu di bagian bawah.",
    category: "Kamar Tidur",
    image: "img/Gantungan-Baju-Standing-Hanger.webp",
    price: 420000
  },
  {
    id: 20,
    name: "Bench Ujung Ranjang Minimalis",
    description: "Bangku panjang berlapis linen abu-abu untuk diletakkan di ujung tempat tidur.",
    category: "Kamar Tidur",
    image: "img/Bench-Ujung-Ranjang-Minimalis.webp",
    price: 1100000
  },

  // Kategori: Ruang Makan (21-30)
  {
    id: 21,
    name: "Set Meja Makan 4 Kursi Kayu",
    description: "Satu meja makan solid dan empat kursi ergonomis bergaya Skandinavia.",
    category: "Ruang Makan",
    image: "img/Set-Meja-Makan-4-Kursi-Kayu.webp",
    price: 3600000
  },
  {
    id: 22,
    name: "Kursi Makan Rotan Sintetis",
    description: "Kursi makan ringan dan stylish dengan sandaran anyaman rotan estetik.",
    category: "Ruang Makan",
    image: "img/Kursi-Makan-Rotan-Sintetis.webp",
    price: 680000
  },
  {
    id: 23,
    name: "Meja Makan Bundar 6 Orang",
    description: "Meja makan berdiameter 130 cm dengan permukaan kayu halus tahan panas.",
    category: "Ruang Makan",
    image: "img/Meja-Makan-Bundar-6-Orang.webp",
    price: 2950000
  },
  {
    id: 24,
    name: "Kursi Bar Tinggi Matte Black",
    description: "Bar stool berputar dengan pengatur ketinggian hidrolik untuk mini bar dapur.",
    category: "Ruang Makan",
    image: "img/Kursi-Bar-Tinggi-Matte-Black.webp",
    price: 590000
  },
  {
    id: 25,
    name: "Bufet Dapur Minimalis 140 cm",
    description: "Kabinet penyimpanan piring dan gelas dengan pintu geser kaca bertekstur.",
    category: "Ruang Makan",
    image: "img/Bufet-Dapur-Minimalis-140-cm.webp",
    price: 2700000
  },
  {
    id: 26,
    name: "Troli Dapur Beroda 3 Susun",
    description: "Rak dorong serbaguna dari besi powder-coated untuk bumbu dan perlengkapan makan.",
    category: "Ruang Makan",
    image: "img/Troli-Dapur-Beroda-3-Susun.webp",
    price: 495000
  },
  {
    id: 27,
    name: "Meja Makan Lipat Hemat Ruang",
    description: "Meja makan kompak yang dapat dilipat separuh saat tidak digunakan.",
    category: "Ruang Makan",
    image: "img/Meja-Makan-Lipat-Hemat-Ruang.webp",
    price: 1550000
  },
  {
    id: 28,
    name: "Set Meja Makan 6 Kursi Mewah",
    description: "Meja makan motif marmer ukuran 180 cm lengkap dengan enam kursi berlapis velvet.",
    category: "Ruang Makan",
    image: "img/Set-Meja-Makan-6-Kursi-Mewah.webp",
    price: 7200000
  },
  {
    id: 29,
    name: "Rak Gelas & Botol Gantung",
    description: "Rak dinding fungsional untuk menata cangkir kopi dan koleksi botol minuman.",
    category: "Ruang Makan",
    image: "img/Rak-Gelas-&-Botol-Gantung.webp",
    price: 380000
  },
  {
    id: 30,
    name: "Bangku Panjang Meja Makan",
    description: "Dining bench kayu solid sepanjang 150 cm yang dapat memuat hingga tiga orang.",
    category: "Ruang Makan",
    image: "img/Bangku-Panjang-Meja-Makan.webp",
    price: 1250000
  },

  // Kategori: Ruang Kerja (31-40)
  {
    id: 31,
    name: "Meja Kerja Komputer 140 cm",
    description: "Meja desk setup luas dengan lubang kabel rapi dan rangka baja anti goyang.",
    category: "Ruang Kerja",
    image: "img/Meja-Kerja-Komputer-140-cm.webp",
    price: 1650000
  },
  {
    id: 32,
    name: "Kursi Kerja Ergonomis Mesh",
    description: "Kursi kantor jaring breathable dengan penyangga pinggang dan sandaran kepala.",
    category: "Ruang Kerja",
    image: "img/Kursi-Kerja-Ergonomis-Mesh.webp",
    price: 1950000
  },
  {
    id: 33,
    name: "Standing Desk Elektrik Dual Motor",
    description: "Meja kerja naik-turun otomatis dengan panel memori tinggi dan kapasitas 100 kg.",
    category: "Ruang Kerja",
    image: "img/Standing-Desk-Elektrik-Dual-Motor.webp",
    price: 4800000
  },
  {
    id: 34,
    name: "Laci Arsip Besi 3 Susun",
    description: "Kabinet dokumen beroda dilengkapi kunci sentral untuk diletakkan di bawah meja.",
    category: "Ruang Kerja",
    image: "img/Laci-Arsip-Besi-3-Susun.webp",
    price: 980000
  },
  {
    id: 35,
    name: "Meja Sudut L-Shape Gaming",
    description: "Meja kerja sudut bertekstur carbon fiber dengan ruang monitor ganda yang lega.",
    category: "Ruang Kerja",
    image: "img/Meja-Sudut-L-Shape-Gaming.webp",
    price: 2350000
  },
  {
    id: 36,
    name: "Monitor Stand Kayu Walnut",
    description: "Tatakan monitor ergonomis dengan ruang simpan keyboard di bagian bawahnya.",
    category: "Ruang Kerja",
    image: "img/Monitor-Stand-Kayu-Walnut.webp",
    price: 320000
  },
  {
    id: 37,
    name: "Rak Buku Kantor Berpintu",
    description: "Lemari arsip tinggi dengan kombinasi rak terbuka dan kabinet berpintu di bawah.",
    category: "Ruang Kerja",
    image: "img/Rak-Buku-Kantor-Berpintu.webp",
    price: 2150000
  },
  {
    id: 38,
    name: "Kursi Direktur Kulit Hitam",
    description: "Kursi eksekutif sandaran tinggi dengan mekanisme tilting dan bantalan ekstra tebal.",
    category: "Ruang Kerja",
    image: "img/Kursi-Direktur-Kulit-Hitam.webp",
    price: 2850000
  },
  {
    id: 39,
    name: "Pegboard Organizer Dinding",
    description: "Papan penyimpanan modular lengkap dengan pengait untuk merapikan meja kerja.",
    category: "Ruang Kerja",
    image: "img/Pegboard-Organizer-Dinding.webp",
    price: 275000
  },
  {
    id: 40,
    name: "Lampu Meja Belajar Arsitek",
    description: "Lampu kerja fleksibel berbahan logam hitam dengan tiga mode warna cahaya.",
    category: "Ruang Kerja",
    image: "img/Lampu-Meja-Belajar-Arsitek.webp",
    price: 310000
  },

  // Kategori: Dekorasi (41-50)
  {
    id: 41,
    name: "Cermin Berdiri Full Body",
    description: "Cermin lantai ukuran 165x50 cm dengan bingkai aluminium hitam tipis modern.",
    category: "Dekorasi",
    image: "img/Cermin-Berdiri-Full-Body.webp",
    price: 890000
  },
  {
    id: 42,
    name: "Karpet Bulu Pendek 160x230",
    description: "Karpet area ruang tamu motif geometris monokrom yang lembut di kaki.",
    category: "Dekorasi",
    image: "img/Karpet-Bulu-Pendek-160x230.webp",
    price: 780000
  },
  {
    id: 43,
    name: "Lampu Lantai Tripod Minimalis",
    description: "Standing lamp berkaki kayu solid dengan kap kain linen untuk suasana hangat.",
    category: "Dekorasi",
    image: "img/Lampu-Lantai-Tripod-Minimalis.webp",
    price: 620000
  },
  {
    id: 44,
    name: "Jam Dinding Besi Industrial",
    description: "Jam dinding diameter 50 cm dengan angka romawi metal dan mesin silent sweep.",
    category: "Dekorasi",
    image: "img/Jam-Dinding-Besi-Industrial.webp",
    price: 350000
  },
  {
    id: 45,
    name: "Rak Ambalan Dinding Set 3",
    description: "Tiga buah rak melayang kayu minimalis untuk pajangan foto dan tanaman kecil.",
    category: "Dekorasi",
    image: "img/Rak-Ambalan-Dinding-Set-3.webp",
    price: 225000
  },
  {
    id: 46,
    name: "Vas Bunga Keramik Matte",
    description: "Vas estetik berwarna charcoal doff yang cocok untuk bunga kering maupun segar.",
    category: "Dekorasi",
    image: "img/Vas-Bunga-Keramik-Matte.webp",
    price: 185000
  },
  {
    id: 47,
    name: "Lukisan Kanvas Abstrak Monokrom",
    description: "Hiasan dinding cetak kanvas berbingkai kayu ukuran 60x90 cm.",
    category: "Dekorasi",
    image: "img/Lukisan-Kanvas-Abstrak-Monokrom.webp",
    price: 460000
  },
  {
    id: 48,
    name: "Partisi Ruangan Kayu 4 Panel",
    description: "Pembatas ruangan lipat bermotif garis vertikal untuk menjaga privasi ruangan.",
    category: "Dekorasi",
    image: "img/Partisi-Ruangan-Kayu-4-Panel.webp",
    price: 1380000
  },
  {
    id: 49,
    name: "Pot Tanaman Kaki Kayu",
    description: "Stand pot tanaman indoor dari kayu solid lengkap dengan pot keramik putih.",
    category: "Dekorasi",
    image: "img/Pot-Tanaman-Kaki-Kayu.webp",
    price: 295000
  },
  {
    id: 50,
    name: "Set Bantal Sofa Linen 4 Pcs",
    description: "Empat buah bantal dekorasi ukuran 45x45 cm dengan sarung bertekstur halus.",
    category: "Dekorasi",
    image: "img/Set-Bantal-Sofa-Linen-4-Pcs.webp",
    price: 260000
  }
];

// State aplikasi
const ITEMS_PER_PAGE = 8;
let currentPage = 1;
let filteredProducts = [...products];
let cart = [];

// Elemen DOM
const productGrid = document.getElementById("productGrid");
const paginationEl = document.getElementById("pagination");
const productInfo = document.getElementById("productInfo");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortPrice = document.getElementById("sortPrice");
const resetBtn = document.getElementById("resetBtn");

// Elemen Modal
const productModal = new bootstrap.Modal(document.getElementById("productModal"));
const modalCategory = document.getElementById("modalCategory");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalDescription = document.getElementById("modalDescription");
const modalAddCartBtn = document.getElementById("modalAddCartBtn");

// Elemen Keranjang
const cartBadge = document.getElementById("cartBadge");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

// Format Rupiah
function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(number);
}

// Terapkan Filter, Pencarian, dan Urutan
function applyFilters() {
  const keyword = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const sortOrder = sortPrice.value;

  filteredProducts = products.filter((item) => {
    const matchCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchKeyword =
      item.name.toLowerCase().includes(keyword) ||
      item.description.toLowerCase().includes(keyword);
    return matchCategory && matchKeyword;
  });

  if (sortOrder === "low-to-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high-to-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else {
    filteredProducts.sort((a, b) => a.id - b.id);
  }

  currentPage = 1;
  renderProducts();
}

// Render Daftar Produk
function renderProducts() {
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  if (totalItems === 0) {
    productGrid.innerHTML = "";
    paginationEl.innerHTML = "";
    emptyState.classList.remove("d-none");
    productInfo.textContent = "Menampilkan 0 produk";
    return;
  }

  emptyState.classList.add("d-none");

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, totalItems);
  const currentItems = filteredProducts.slice(startIndex, endIndex);

  productInfo.textContent = `Menampilkan ${startIndex + 1}–${endIndex} dari ${totalItems} produk`;

  productGrid.innerHTML = currentItems
    .map(
      (product) => `
      <div class="col">
        <div class="card h-100 shadow-sm product-card">
          <div class="product-img-wrapper">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            <span class="badge bg-dark category-badge">${product.category}</span>
          </div>
          <div class="card-body d-flex flex-column">
            <h5 class="product-title mb-1">${product.name}</h5>
            <p class="product-desc mb-3">${product.description}</p>
            <div class="mt-auto">
              <div class="product-price mb-3">${formatRupiah(product.price)}</div>
              <div class="d-flex gap-2">
                <button
                  class="btn btn-outline-dark btn-sm flex-grow-1"
                  onclick="showProductDetail(${product.id})"
                >
                  Detail
                </button>
                <button
                  class="btn btn-dark btn-sm"
                  onclick="addToCart(${product.id})"
                  title="Tambah ke Keranjang"
                >
                  <i class="bi bi-cart-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  renderPagination(totalPages);
}

// Render Pagination
function renderPagination(totalPages) {
  if (totalPages <= 1) {
    paginationEl.innerHTML = "";
    return;
  }

  let html = "";

  // Tombol Sebelumnya
  html += `
    <li class="page-item ${currentPage === 1 ? "disabled" : ""}">
      <button class="page-link" onclick="goToPage(${currentPage - 1})">&laquo; Prev</button>
    </li>
  `;

  // Nomor Halaman
  for (let i = 1; i <= totalPages; i++) {
    html += `
      <li class="page-item ${currentPage === i ? "active" : ""}">
        <button class="page-link" onclick="goToPage(${i})">${i}</button>
      </li>
    `;
  }

  // Tombol Selanjutnya
  html += `
    <li class="page-item ${currentPage === totalPages ? "disabled" : ""}">
      <button class="page-link" onclick="goToPage(${currentPage + 1})">Next &raquo;</button>
    </li>
  `;

  paginationEl.innerHTML = html;
}

// Pindah Halaman
function goToPage(page) {
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  renderProducts();
  document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
}

// Detail Produk Modal
function showProductDetail(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  modalCategory.textContent = product.category;
  modalImage.src = product.image;
  modalImage.alt = product.name;
  modalTitle.textContent = product.name;
  modalPrice.textContent = formatRupiah(product.price);
  modalDescription.textContent = product.description;

  modalAddCartBtn.onclick = () => {
    addToCart(product.id);
    productModal.hide();
  };

  productModal.show();
}

// Tambah ke Keranjang
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
}

// Hapus dari Keranjang
function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  renderCart();
}

// Render Isi Keranjang
function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartBadge.textContent = totalQty;
  cartTotalEl.textContent = formatRupiah(totalPrice);
  checkoutBtn.disabled = cart.length === 0;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="text-muted text-center mt-5">Keranjang Anda masih kosong.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="d-flex align-items-center gap-3 mb-3 pb-3 border-bottom">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
        <div class="flex-grow-1">
          <div class="fw-semibold small">${item.name}</div>
          <div class="text-muted small">${item.qty} x ${formatRupiah(item.price)}</div>
        </div>
        <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${item.id})">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    `
    )
    .join("");
}

// Event Listeners
searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
sortPrice.addEventListener("change", applyFilters);

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  categoryFilter.value = "all";
  sortPrice.value = "default";
  applyFilters();
});

checkoutBtn.addEventListener("click", () => {
  alert("Terima kasih! Pesanan Anda sedang diproses.");
  cart = [];
  renderCart();
});

// Inisialisasi awal
renderProducts();