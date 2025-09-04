// Datos de ejemplo para alquiler
let trajes = [
    {
        id: 1,
        nombre: "Traje de Paucartambo",
        localidad: "Paucartambo",
        descripcion: "Traje típico usado en la fiesta de la Virgen del Carmen, con colores vibrantes y bordados elaborados.",
        piezas: ["Montera", "Chaleco", "Camisa", "Pantalón", "Faja"],
        materiales: ["Lana de oveja", "Hilos de colores", "Tela bordada"],
        precioDia: 45.00,
        disponibilidad: "disponible",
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
        precioDia: 85.00,
        disponibilidad: "limitado",
        stock: 3,
        imagen: "images/traje2.jpg"
    },
    {
        id: 3,
        nombre: "Traje de Qoyllur Rit'i",
        localidad: "Cusco",
        descripcion: "Traje ceremonial usado en la festividad de Qoyllur Rit'i, con influencias andinas y cristianas.",
        piezas: ["Poncho", "Chullo", "Camisa", "Pantalón", "Ojotas"],
        materiales: ["Lana gruesa", "Cuero", "Plumas"],
        precioDia: 52.00,
        disponibilidad: "disponible",
        stock: 8,
        imagen: "images/traje3.jpg"
    },
    {
        id: 4,
        nombre: "Traje de Cholo Qorilazo",
        localidad: "Cusco",
        descripcion: "Traje utilizado en la danza de los Danzaq o tijeras, con elementos rituales y simbólicos.",
        piezas: ["Chaleco", "Pantaloón corto", "Sombrero", "Tijeras", "Faja"],
        materiales: ["Tela bordada", "Lana", "Metal"],
        precioDia: 49.00,
        disponibilidad: "agotado",
        stock: 0,
        imagen: "https://www.inkanmilkyway.com/wp-content/uploads/danzas-tipicas-del-cusco_5-1.webp"
    },
    {
        id: 5,
        nombre: "Traje de Pisac",
        localidad: "Pisac",
        descripcion: "Traje típico de la comunidad de Pisac, caracterizado por sus colores tierra y diseños geométricos.",
        piezas: ["Unku", "Chumpi", "Chullo", "Ojotas"],
        materiales: ["Lana de alpaca", "Tintes naturales"],
        precioDia: 38.00,
        disponibilidad: "disponible",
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
        precioDia: 42.00,
        disponibilidad: "limitado",
        stock: 2,
        imagen: "https://i.postimg.cc/63bHZKj0/image.png"
    }
];

// Carrito de alquiler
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
        const disponibilidadClass = traje.disponibilidad === "disponible" ? "disponible" : 
                                  traje.disponibilidad === "limitado" ? "limitado" : "agotado";
        
        const row = document.createElement('tr');
        row.className = 'animate__animated animate__fadeIn';
        row.innerHTML = `
            <td><img src="${traje.imagen || 'https://via.placeholder.com/100?text=Traje+Típico'}" alt="${traje.nombre}" class="traje-image"></td>
            <td>${traje.nombre}</td>
            <td><span class="badge bg-primary">${traje.localidad}</span></td>
            <td>S/. ${traje.precioDia.toFixed(2)}</td>
            <td><span class="disponibilidad ${disponibilidadClass}">${traje.disponibilidad}</span></td>
            <td class="actions">
                ${traje.stock > 0 ? 
                    `<button class="btn btn-success btn-sm add-to-cart-btn" data-id="${traje.id}"><i class="fas fa-cart-plus"></i> Alquilar</button>` : 
                    `<button class="btn btn-secondary btn-sm" disabled><i class="fas fa-times-circle"></i> No disponible</button>`
                }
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
        const disponibilidadClass = traje.disponibilidad === "disponible" ? "disponible" : 
                                  traje.disponibilidad === "limitado" ? "limitado" : "agotado";
        
        const card = document.createElement('div');
        card.className = 'card-traje animate__animated animate__fadeIn';
        card.innerHTML = `
            <div class="card_image">
                <img src="${traje.imagen || 'https://via.placeholder.com/300x300?text=Traje+Típico'}" alt="${traje.nombre}" />
            </div>
            <div class="card_title title-white">
                <p>${traje.nombre}</p>
            </div>
            <div class="card_desc">
                <p><strong>Localidad:</strong> ${traje.localidad}</p>
                <p><strong>Precio por día:</strong> S/. ${traje.precioDia.toFixed(2)}</p>
                <p><strong>Disponibilidad:</strong> <span class="disponibilidad ${disponibilidadClass}">${traje.disponibilidad}</span></p>
                <div class="actions" style="margin-top: 10px;">
                    ${traje.stock > 0 ? 
                        `<button class="btn btn-success btn-sm add-to-cart-btn" data-id="${traje.id}" style="padding: 5px 10px;"><i class="fas fa-cart-plus"></i> Alquilar</button>` : 
                        `<button class="btn btn-secondary btn-sm" disabled style="padding: 5px 10px;"><i class="fas fa-times-circle"></i> No disponible</button>`
                    }
                </div>
            </div>
        `;
        trajesCards.appendChild(card);
        
        // Agregar eventos a los botones dentro de la card
        if (traje.stock > 0) {
            card.querySelector('.add-to-cart-btn').addEventListener('click', addToCart);
        }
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
                    text: 'No hay suficiente stock para alquilar más unidades de este traje.',
                    icon: 'warning',
                    confirmButtonColor: '#1E3A8A'
                });
                return;
            }
        } else {
            carrito.push({
                id: traje.id,
                nombre: traje.nombre,
                precio: traje.precioDia,
                imagen: traje.imagen,
                cantidad: 1,
                dias: 1 // Días por defecto
            });
        }
        
        updateCart();
        Swal.fire({
            title: '¡Agregado al carrito!',
            text: `${traje.nombre} ha sido agregado al carrito de alquiler.`,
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
        const subtotal = item.precio * item.cantidad * item.dias;
        total += subtotal;
        count += item.cantidad;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.imagen || 'https://via.placeholder.com/50?text=Traje'}" alt="${item.nombre}">
            <div class="cart-item-info">
                <p><strong>${item.nombre}</strong></p>
                <p>S/. ${item.precio.toFixed(2)} x ${item.cantidad} x ${item.dias} día(s) = S/. ${subtotal.toFixed(2)}</p>
                <div class="form-group">
                    <label>Días de alquiler:</label>
                    <select class="dias-select" data-id="${item.id}">
                        <option value="1" ${item.dias == 1 ? 'selected' : ''}>1 día</option>
                        <option value="2" ${item.dias == 2 ? 'selected' : ''}>2 días</option>
                        <option value="3" ${item.dias == 3 ? 'selected' : ''}>3 días</option>
                        <option value="4" ${item.dias == 4 ? 'selected' : ''}>4 días</option>
                        <option value="5" ${item.dias == 5 ? 'selected' : ''}>5 días</option>
                        <option value="7" ${item.dias == 7 ? 'selected' : ''}>1 semana</option>
                        <option value="14" ${item.dias == 14 ? 'selected' : ''}>2 semanas</option>
                    </select>
                </div>
            </div>
            <div class="cart-item-actions">
                <button class="decrease-btn" data-id="${item.id}">-</button>
                <span>${item.cantidad}</span>
                <button class="increase-btn" data-id="${item.id}">+</button>
                <button class="remove-btn" data-id="${item.id}"><i class="fas fa-trash"></i></button>
            </div>
        `;
        cartItems.appendChild(cartItem);
        
        // Agregar evento al selector de días
        cartItem.querySelector('.dias-select').addEventListener('change', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const item = carrito.find(i => i.id === id);
            
            if (item) {
                item.dias = parseInt(this.value);
                updateCart();
            }
        });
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
                        text: 'No hay suficiente stock para alquilar más unidades de este traje.',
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

// Procesar alquiler
function checkout() {
    if (carrito.length === 0) {
        Swal.fire({
            title: 'Carrito vacío',
            text: 'Agrega productos al carrito antes de proceder al alquiler.',
            icon: 'warning',
            confirmButtonColor: '#1E3A8A'
        });
        return;
    }
    
    // Mostrar formulario de datos de alquiler
    Swal.fire({
        title: 'Completar información de alquiler',
        html: `
            <div class="form-group">
                <label for="nombre">Nombre completo:</label>
                <input type="text" id="nombre" class="swal2-input" placeholder="Nombre completo" required>
            </div>
            <div class="form-group">
                <label for="telefono">Teléfono:</label>
                <input type="tel" id="telefono" class="swal2-input" placeholder="Teléfono" required>
            </div>
            <div class="form-group">
                <label for="fecha">Fecha de recogida:</label>
                <input type="date" id="fecha" class="swal2-input" required>
            </div>
        `,
        confirmButtonText: 'Confirmar alquiler',
        confirmButtonColor: '#1E3A8A',
        focusConfirm: false,
        preConfirm: () => {
            const nombre = Swal.getPopup().querySelector('#nombre').value;
            const telefono = Swal.getPopup().querySelector('#telefono').value;
            const fecha = Swal.getPopup().querySelector('#fecha').value;
            
            if (!nombre || !telefono || !fecha) {
                Swal.showValidationMessage('Por favor complete todos los campos');
            }
            
            return { nombre, telefono, fecha };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: '¡Alquiler confirmado!',
                html: `
                    <p>Gracias por tu alquiler, ${result.value.nombre}.</p>
                    <p>Total: S/. ${parseFloat(cartTotal.textContent).toFixed(2)}</p>
                    <p>Fecha de recogida: ${result.value.fecha}</p>
                    <p>Te contactaremos al ${result.value.telefono} para confirmar los detalles.</p>
                `,
                icon: 'success',
                confirmButtonColor: '#1E3A8A'
            });
            
            // Actualizar stock (en un caso real, esto se haría con una llamada al servidor)
            carrito.forEach(itemCarrito => {
                const traje = trajes.find(t => t.id === itemCarrito.id);
                if (traje) {
                    traje.stock -= itemCarrito.cantidad;
                    traje.disponibilidad = traje.stock > 3 ? "disponible" : 
                                         traje.stock > 0 ? "limitado" : "agotado";
                }
            });
            
            carrito = [];
            updateCart();
            loadTrajes(); // Recargar la vista para actualizar disponibilidades
            cartModal.style.display = 'none';
        }
    });
}

// Buscar trajes
function searchTrajes() {
    const searchTerm = searchInput.value.toLowerCase();
    
    if (currentView === 'table') {
        const rows = trajesBody.querySelectorAll('tr');
        
        rows.forEach(row => {
            const nombre = row.cells[1].textContent.toLowerCase();
            const localidad = row.cells[2].textContent.toLowerCase();
            
            if (nombre.includes(searchTerm) || localidad.includes(searchTerm)) {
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