const IMG = (id) => `https://pedidosya.dhmedia.io/image/pedidosya/products/${id}.jpeg?quality=90&width=300`;

const menu = [
    {
        id: 1,
        nombre: "Açaí Tradicional 330ml",
        descripcion: "Açaí puro con 3 acompañamientos gratis.",
        precio: 18000,
        categoria: "acai",
        imagen: IMG("c5ced42b-5dc2-412c-a431-86aa77870fec")
    },
    {
        id: 2,
        nombre: "2 Açaí Tradicional 300ml",
        descripcion: "Açaí tradicional, ideal para compartir.",
        precio: 28000,
        categoria: "acai",
        imagen: IMG("6b67224c-627b-456a-bd61-8dc54b3a1de8")
    },
    {
        id: 3,
        nombre: "Açaí 3 Leches",
        descripcion: "El favorito de la casa, para los amantes del açaí.",
        precio: 52000,
        categoria: "acai",
        imagen: IMG("dd8dcded-c91c-4e20-81e8-04c6a92d6f46")
    },
    {
        id: 4,
        nombre: "Helado 1/4 kg",
        descripcion: "Hasta 2 sabores a elección.",
        precio: 15000,
        categoria: "helados",
        imagen: IMG("c1484351-47df-4880-ae97-892774552def")
    },
    {
        id: 5,
        nombre: "Helado 1/2 kg",
        descripcion: "Hasta 3 sabores a elección.",
        precio: 28000,
        categoria: "helados",
        imagen: IMG("f297301e-cbc9-44be-aaeb-1af7a59808d5")
    },
    {
        id: 6,
        nombre: "Helado 1 kg",
        descripcion: "Hasta 4 sabores a elección.",
        precio: 50000,
        categoria: "helados",
        imagen: IMG("3ae2f812-c27f-4393-a3fe-e4f81b9882dc")
    },
    {
        id: 7,
        nombre: "Açaí con Helado",
        descripcion: "Açaí con Nutella, Leite Ninho y Frutilla.",
        precio: 35000,
        categoria: "acai",
        imagen: IMG("1ca38966-a470-4052-b98e-1cbbdfffae36")
    },
    {
        id: 8,
        nombre: "Milkshake Clásico",
        descripcion: "Sabores: Vainilla, Chocolate o Frutilla.",
        precio: 22000,
        categoria: "helados",
        imagen: IMG("f297301e-cbc9-44be-aaeb-1af7a59808d5")
    },
    {
        id: 9,
        nombre: "Combo Familiar",
        descripcion: "1kg Helado + 1kg Açaí + Toppings.",
        precio: 95000,
        categoria: "combos",
        imagen: IMG("1ca38966-a470-4052-b98e-1cbbdfffae36")
    },
    {
        id: 10,
        nombre: "Café Espresso",
        descripcion: "Café intenso 100% Arábica.",
        precio: 8000,
        categoria: "cafeteria",
        imagen: "☕"
    },
    {
        id: 11,
        nombre: "Capuccino Disfruta",
        descripcion: "Con un toque de canela y chocolate.",
        precio: 14000,
        categoria: "cafeteria",
        imagen: "☕"
    },
    {
        id: 12,
        nombre: "Pan de Queso (6 unidades)",
        descripcion: "Receta tradicional brasileña.",
        precio: 12000,
        categoria: "salados",
        imagen: "🥨"
    }
];

let carrito = [];
let modalProduct = null;
let modalQty = 1;

const productGrid = document.getElementById('product-grid');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const cartToggle = document.getElementById('cart-toggle');
const closeCart = document.getElementById('close-cart');
const checkoutBtn = document.getElementById('checkout-btn');
const categoryButtons = document.querySelectorAll('.category-item');

function init() {
    renderProducts('todos');
    setupEventListeners();
}

function renderProducts(categoria) {
    productGrid.innerHTML = '';
    const filteredMenu = categoria === 'todos' ? menu : menu.filter(item => item.categoria === categoria);

    filteredMenu.forEach(item => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => openProductModal(item.id);

        const imgContent = item.imagen.startsWith('http')
            ? `<img src="${item.imagen}" alt="${item.nombre}" loading="lazy">`
            : `<span class="product-emoji">${item.imagen}</span>`;

        card.innerHTML = `
            <div class="product-info">
                <h3 class="product-title">${item.nombre}</h3>
                <p class="product-desc">${item.descripcion}</p>
                <span class="product-price">Gs ${item.precio.toLocaleString()}</span>
            </div>
            <div class="product-image">${imgContent}</div>
        `;
        productGrid.appendChild(card);
    });
    lucide.createIcons();
}

// Product Detail Modal
window.openProductModal = (id) => {
    modalProduct = menu.find(p => p.id === id);
    const existing = carrito.find(p => p.id === id);
    modalQty = existing ? existing.cantidad : 1;

    const imgEl = document.getElementById('pm-img');
    if (modalProduct.imagen.startsWith('http')) {
        imgEl.innerHTML = `<img src="${modalProduct.imagen}" alt="${modalProduct.nombre}">`;
    } else {
        imgEl.innerHTML = `<span style="font-size:80px;line-height:1">${modalProduct.imagen}</span>`;
    }

    document.getElementById('pm-topbar-title').textContent = modalProduct.nombre;
    document.getElementById('pm-name').textContent = modalProduct.nombre;
    document.getElementById('pm-desc').textContent = modalProduct.descripcion;
    document.getElementById('pm-notes').value = existing ? (existing.notas || '') : '';
    updateNoteCount();
    updateModalDisplay();

    document.getElementById('product-modal').style.display = 'flex';
};

window.closeProductModal = () => {
    document.getElementById('product-modal').style.display = 'none';
    modalProduct = null;
};

window.modalQtyMinus = () => {
    if (modalQty > 1) { modalQty--; updateModalDisplay(); }
};

window.modalQtyPlus = () => {
    modalQty++;
    updateModalDisplay();
};

function updateModalDisplay() {
    document.getElementById('pm-qty').textContent = modalQty;
    if (modalProduct) {
        const total = modalProduct.precio * modalQty;
        document.getElementById('pm-btn-price').textContent = `Gs ${total.toLocaleString()}`;
    }
}

window.updateNoteCount = () => {
    const notes = document.getElementById('pm-notes').value;
    document.getElementById('pm-note-count').textContent = `${notes.length}/250`;
};

window.addFromModal = () => {
    if (!modalProduct) return;
    const notas = document.getElementById('pm-notes').value.trim();
    const existing = carrito.find(p => p.id === modalProduct.id);

    if (existing) {
        existing.cantidad = modalQty;
        existing.notas = notas;
    } else {
        carrito.push({ ...modalProduct, cantidad: modalQty, notas });
    }

    updateCartUI();
    closeProductModal();
    showToast();
};

// Cart
window.removeFromCart = (id) => {
    const itemEnCarrito = carrito.find(p => p.id === id);
    if (itemEnCarrito.cantidad > 1) {
        itemEnCarrito.cantidad--;
    } else {
        carrito = carrito.filter(p => p.id !== id);
    }
    updateCartUI();
};

window.addFromCart = (id) => {
    const itemEnCarrito = carrito.find(p => p.id === id);
    if (itemEnCarrito) itemEnCarrito.cantidad++;
    updateCartUI();
};

function updateCartUI() {
    const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    cartCount.innerText = totalItems;

    cartItemsContainer.innerHTML = '';
    if (carrito.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart">El carrito está vacío</div>';
    } else {
        carrito.forEach(item => {
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.nombre}</h4>
                    <p>${(item.precio * item.cantidad).toLocaleString()} GS</p>
                    ${item.notas ? `<p class="cart-item-notes">"${item.notas}"</p>` : ''}
                </div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="removeFromCart(${item.id})">−</button>
                    <span>${item.cantidad}</span>
                    <button class="qty-btn" onclick="addFromCart(${item.id})">+</button>
                </div>
            `;
            cartItemsContainer.appendChild(div);
        });
    }

    const total = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    cartTotal.innerText = `${total.toLocaleString()} GS`;
}

function setupEventListeners() {
    cartToggle.addEventListener('click', () => {
        cartModal.style.display = 'flex';
    });

    closeCart.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.style.display = 'none';
        if (e.target === document.getElementById('product-modal')) closeProductModal();
    });

    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.category);
        });
    });

    checkoutBtn.addEventListener('click', confirmOrder);
}

function confirmOrder() {
    if (carrito.length === 0) return;

    let mensaje = `*NUEVO PEDIDO - DISFRUTA CDE*\n\n`;
    carrito.forEach(item => {
        mensaje += `• ${item.cantidad}x ${item.nombre} - ${(item.precio * item.cantidad).toLocaleString()} GS\n`;
        if (item.notas) {
            mensaje += `  _Nota: ${item.notas}_\n`;
        }
    });

    const total = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    mensaje += `\n*TOTAL: ${total.toLocaleString()} GS*`;
    mensaje += `\n\n_Generado desde la App de Ventas_`;

    const encodedMessage = encodeURIComponent(mensaje);
    window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
}

function showToast() {
    const toast = document.getElementById('toast');
    toast.innerText = "Agregado al carrito";
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

init();
