// Datos de ejemplo para tienda
let trajes = [
    {
        id: 1,
        nombre: "Traje de Paucartambo",
        localidad: "Paucartambo",
        descripcion: "Traje típico usado en la fiesta de la Virgen del Carmen, con colores vibrantes y bordados elaborados.",
        piezas: ["Montera", "Chaleco", "Camisa", "Pantalón", "Faja"],
        materiales: ["Lana de oveja", "Hilos de colores", "Tela bordada"],
        precio: 450.00,
        stock: 15,
        imagen: "images/traje1.jpg"
    },
    {
        id: 2,
        nombre: "Traje de Canas",
        localidad: "Canas",
        descripcion: "Traje tradicional de las mujeres de Canas, conocido por sus faldas plisadas y colores terrosos.",
        piezas: ["Falda", "Blusa", "Chumpi", "Lliclla", "Sombrero"],
        materiales: ["Lana de alpaca", "Tintes naturales", "Fibra vegetal"],
        precio: 1700.00,
        stock: 8,
        imagen: "images/traje2.jpg"
    },
    {
        id: 3,
        nombre: "Traje de Qoyllur Rit'i",
        localidad: "Cusco",
        descripcion: "Traje ceremonial usado en la festividad de Qoyllur Rit'i, con influencias andinas y cristianas.",
        piezas: ["Poncho", "Chullo", "Camisa", "Pantalón", "Ojotas"],
        materiales: ["Lana gruesa", "Cuero", "Plumas"],
        precio: 520.00,
        stock: 5,
        imagen: "images/traje3.jpg"
    },
    {
        id: 4,
        nombre: "Traje de Cholo Qorilazo",
        localidad: "Cusco",
        descripcion: "Traje utilizado en la danza de los Danzaq o tijeras, con elementos rituales y simbólicos.",
        piezas: ["Chaleco", "Pantaloón corto", "Sombrero", "Tijeras", "Faja"],
        materiales: ["Tela bordada", "Lana", "Metal"],
        precio: 490.00,
        stock: 10,
        imagen: "https://www.inkanmilkyway.com/wp-content/uploads/danzas-tipicas-del-cusco_5-1.webp"
    },
    {
        id: 5,
        nombre: "Traje de Pisac",
        localidad: "Pisac",
        descripcion: "Traje típico de la comunidad de Pisac, caracterizado por sus colores tierra y diseños geométricos.",
        piezas: ["Unku", "Chumpi", "Chullo", "Ojotas"],
        materiales: ["Lana de alpaca", "Tintes naturales"],
        precio: 380.00,
        stock: 12,
        imagen: "https://i.postimg.cc/vmLkcpwq/image.png"
    },
    {
        id: 6,
        nombre: "Traje de Ollantaytambo",
        localidad: "Ollantaytambo",
        descripcion: "Traje tradicional de Ollantaytambo con influencias incaicas y coloniales.",
        piezas: ["Poncho", "Camisa", "Pantalón", "Chullo"],
        materiales: ["Lana de oveja", "Algodón"],
        precio: 420.00,
        stock: 7,
        imagen: "https://i.postimg.cc/63bHZKj0/image.png"
    }
];

// Carrito de compras
let carrito = [];

// Variables globales
let currentView = 'table'; // 'table' o 'card'

// Elementos del DOM
const trajesBody = document.getElementById('trajesBody');
const trajesCards = document.getElementById('trajesCards');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const localidadBtns = document.querySelectorAll('.localidad-btn');
const tableViewBtn = document.getElementById('tableViewBtn');
const cardViewBtn = document.getElementById('cardViewBtn');
const tableView = document.getElementById('tableView');
const cardView = document.getElementById('cardView');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const clearCartBtn = document.getElementById('clearCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');

// Cargar datos iniciales
function loadTrajes() {
    loadTableView();
    loadCardView();
    updateCart();
}

// Cargar vista de tabla
function loadTableView() {
    trajesBody.innerHTML = '';
    trajes.forEach(traje => {
        const row = document.createElement('tr');
        row.className = 'animate__animated animate__fadeIn';
        row.innerHTML = `
            <td><img src="${traje.imagen || 'https://via.placeholder.com/100?text=Traje+Típico'}" alt="Traje típico de ${traje.localidad} - ${traje.nombre}" class="traje-image"></td>
            <td>${traje.nombre}</td>
            <td><span class="badge bg-primary">${traje.localidad}</span></td>
            <td>${traje.piezas.join(', ')}</td>
            <td>S/. ${traje.precio.toFixed(2)}</td>
            <td>${traje.stock}</td>
            <td class="actions">
                <button class="btn btn-success btn-sm add-to-cart-btn" data-id="${traje.id}"><i class="fas fa-cart-plus"></i> Agregar</button>
            </td>
        `;
        trajesBody.appendChild(row);
    });
    
    // Agregar eventos a los botones
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', addToCart);
    });
}

// Cargar vista de cards
function loadCardView() {
    trajesCards.innerHTML = '';
    trajes.forEach(traje => {
        const card = document.createElement('div');
        card.className = 'card-traje animate__animated animate__fadeIn';
        card.innerHTML = `
            <div class="card_image">
                <img src="${traje.imagen || 'https://via.placeholder.com/300x300?text=Traje+Típico'}" alt="Traje típico de ${traje.localidad} - ${traje.nombre}" />
            </div>
            <div class="card_title title-white">
                <p>${traje.nombre}</p>
            </div>
            <div class="card_desc">
                <p><strong>Localidad:</strong> ${traje.localidad}</p>
                <p><strong>Piezas:</strong> ${traje.piezas.join(', ')}</p>
                <p><strong>Precio:</strong> S/. ${traje.precio.toFixed(2)}</p>
                <p><strong>Stock:</strong> ${traje.stock}</p>
                <div class="actions" style="margin-top: 10px;">
                    <button class="btn btn-success btn-sm add-to-cart-btn" data-id="${traje.id}" style="padding: 5px 10px;"><i class="fas fa-cart-plus"></i> Agregar</button>
                </div>
            </div>
        `;
        trajesCards.appendChild(card);
        
        // Agregar eventos a los botones dentro de la card
        card.querySelector('.add-to-cart-btn').addEventListener('click', addToCart);
    });
}

// Cambiar entre vistas
function toggleView(view) {
    currentView = view;
    
    if (view === 'table') {
        tableView.style.display = 'block';
        cardView.style.display = 'none';
        tableViewBtn.classList.add('active');
        cardViewBtn.classList.remove('active');
    } else {
        tableView.style.display = 'none';
        cardView.style.display = 'block';
        tableViewBtn.classList.remove('active');
        cardViewBtn.classList.add('active');
        loadCardView();
    }
}

// Agregar producto al carrito
function addToCart(e) {
    const id = parseInt(e.currentTarget.getAttribute('data-id'));
    const traje = trajes.find(t => t.id === id);
    
    if (traje) {
        const existingItem = carrito.find(item => item.id === id);
        
        if (existingItem) {
            if (existingItem.cantidad < traje.stock) {
                existingItem.cantidad += 1;
            } else {
                Swal.fire({
                    title: 'Stock no disponible',
                    text: 'No hay suficiente stock para este producto.',
                    icon: 'warning',
                    confirmButtonColor: '#1E3A8A'
                });
                return;
            }
        } else {
            carrito.push({
                id: traje.id,
                nombre: traje.nombre,
                precio: traje.precio,
                imagen: traje.imagen,
                cantidad: 1
            });
        }
        
        updateCart();
        Swal.fire({
            title: '¡Agregado al carrito!',
            text: `${traje.nombre} ha sido agregado al carrito.`,
            icon: 'success',
            confirmButtonColor: '#1E3A8A'
        });
    }
}

// Actualizar el carrito
function updateCart() {
    cartItems.innerHTML = '';
    let total = 0;
    let count = 0;
    
    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        count += item.cantidad;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.imagen || 'https://via.placeholder.com/50?text=Traje'}" alt="${item.nombre}">
            <div class="cart-item-info">
                <p><strong>${item.nombre}</strong></p>
                <p>S/. ${item.precio.toFixed(2)} x ${item.cantidad} = S/. ${subtotal.toFixed(2)}</p>
            </div>
            <div class="cart-item-actions">
                <button class="decrease-btn" data-id="${item.id}">-</button>
                <span>${item.cantidad}</span>
                <button class="increase-btn" data-id="${item.id}">+</button>
                <button class="remove-btn" data-id="${item.id}"><i class="fas fa-trash"></i></button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = total.toFixed(2);
    cartCount.textContent = count;
    
    // Agregar eventos a los botones del carrito
    document.querySelectorAll('.increase-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const item = carrito.find(i => i.id === id);
            const traje = trajes.find(t => t.id === id);
            
            if (item && traje) {
                if (item.cantidad < traje.stock) {
                    item.cantidad += 1;
                    updateCart();
                } else {
                    Swal.fire({
                        title: 'Stock no disponible',
                        text: 'No hay suficiente stock para este producto.',
                        icon: 'warning',
                        confirmButtonColor: '#1E3A8A'
                    });
                }
            }
        });
    });
    
    document.querySelectorAll('.decrease-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const item = carrito.find(i => i.id === id);
            
            if (item) {
                if (item.cantidad > 1) {
                    item.cantidad -= 1;
                    updateCart();
                } else {
                    carrito = carrito.filter(i => i.id !== id);
                    updateCart();
                }
            }
        });
    });
    
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            carrito = carrito.filter(i => i.id !== id);
            updateCart();
        });
    });
}

// Vaciar el carrito
function clearCart() {
    carrito = [];
    updateCart();
    cartModal.style.display = 'none';
    
    Swal.fire({
        title: 'Carrito vaciado',
        text: 'Todos los productos han sido removidos del carrito.',
        icon: 'success',
        confirmButtonColor: '#1E3A8A'
    });
}

// Procesar compra
function checkout() {
    if (carrito.length === 0) {
        Swal.fire({
            title: 'Carrito vacío',
            text: 'Agrega productos al carrito antes de proceder al pago.',
            icon: 'warning',
            confirmButtonColor: '#1E3A8A'
        });
        return;
    }
    
    Swal.fire({
        title: '¡Compra exitosa!',
        text: `Gracias por tu compra. Total: S/. ${parseFloat(cartTotal.textContent).toFixed(2)}`,
        icon: 'success',
        confirmButtonColor: '#1E3A8A'
    });
    
    carrito = [];
    updateCart();
    cartModal.style.display = 'none';
}

// Buscar trajes
function searchTrajes() {
    const searchTerm = searchInput.value.toLowerCase();
    
    if (currentView === 'table') {
        const rows = trajesBody.querySelectorAll('tr');
        
        rows.forEach(row => {
            const nombre = row.cells[1].textContent.toLowerCase();
            const localidad = row.cells[2].textContent.toLowerCase();
            const piezas = row.cells[3].textContent.toLowerCase();
            
            if (nombre.includes(searchTerm) || localidad.includes(searchTerm) || piezas.includes(searchTerm)) {
                row.style.display = '';
                row.className = 'animate__animated animate__fadeIn';
            } else {
                row.style.display = 'none';
            }
        });
    } else {
        const cards = trajesCards.querySelectorAll('.card-traje');
        
        cards.forEach(card => {
            const nombre = card.querySelector('.card_title p').textContent.toLowerCase();
            const desc = card.querySelector('.card_desc').textContent.toLowerCase();
            
            if (nombre.includes(searchTerm) || desc.includes(searchTerm)) {
                card.style.display = '';
                card.className = 'card-traje animate__animated animate__fadeIn';
            } else {
                card.style.display = 'none';
            }
        });
    }
}

// Filtrar por localidad
function filterByLocalidad(localidad) {
    if (currentView === 'table') {
        const rows = trajesBody.querySelectorAll('tr');
        
        rows.forEach(row => {
            const trajeLocalidad = row.cells[2].textContent;
            
            if (localidad === 'all' || trajeLocalidad === localidad) {
                row.style.display = '';
                row.className = 'animate__animated animate__fadeIn';
            } else {
                row.style.display = 'none';
            }
        });
    } else {
        const cards = trajesCards.querySelectorAll('.card-traje');
        
        cards.forEach(card => {
            const trajeLocalidad = card.querySelector('.card_desc p:first-child').textContent.split(': ')[1];
            
            if (localidad === 'all' || trajeLocalidad === localidad) {
                card.style.display = '';
                card.className = 'card-traje animate__animated animate__fadeIn';
            } else {
                card.style.display = 'none';
            }
        });
    }
}

// Event Listeners
searchBtn.addEventListener('click', searchTrajes);
searchInput.addEventListener('keyup', function(e) {
    if (e.key === 'Enter') {
        searchTrajes();
    }
});

tableViewBtn.addEventListener('click', () => toggleView('table'));
cardViewBtn.addEventListener('click', () => toggleView('card'));

localidadBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        localidadBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        filterByLocalidad(this.getAttribute('data-localidad'));
    });
});

// Carrito eventos
cartBtn.addEventListener('click', function() {
    cartModal.style.display = cartModal.style.display === 'block' ? 'none' : 'block';
});

clearCartBtn.addEventListener('click', clearCart);
checkoutBtn.addEventListener('click', checkout);

window.addEventListener('click', function(event) {
    if (event.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

// Cargar datos iniciales
document.addEventListener('DOMContentLoaded', function() {
    loadTrajes();
});