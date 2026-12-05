// ===== CARRITO DE COMPRAS =====

let carrito = [];

function agregarAlCarrito(nombre, precio) {
    const productoExistente = carrito.find(producto => producto.nombre === nombre);

    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({ nombre: nombre, precio: precio, cantidad: 1 });
    }

    actualizarCarrito();
    alert("¡Producto agregado al carrito! 💗");
}

function actualizarCarrito() {
    const listaCarrito = document.getElementById("lista-carrito");
    const totalCarrito = document.getElementById("total-carrito");
    const cantidadCarrito = document.getElementById("cantidad-carrito");

    listaCarrito.innerHTML = "";

    let total = 0;
    let cantidadTotal = 0;

    carrito.forEach((producto, indice) => {
        const subtotal = producto.precio * producto.cantidad;
        total += subtotal;
        cantidadTotal += producto.cantidad;

        const elemento = document.createElement("div");
        elemento.classList.add("producto-carrito");
        elemento.innerHTML = `
            <div>
                <strong>${producto.nombre}</strong>
                <p>L ${producto.precio.toFixed(2)} x ${producto.cantidad}</p>
            </div>
            <button onclick="eliminarDelCarrito(${indice})">Eliminar</button>
        `;
        listaCarrito.appendChild(elemento);
    });

    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío.</p>';
    }

    totalCarrito.textContent = `L ${total.toFixed(2)}`;
    cantidadCarrito.textContent = cantidadTotal;
}

function eliminarDelCarrito(indice) {
    carrito.splice(indice, 1);
    actualizarCarrito();
}

function vaciarCarrito() {
    carrito = [];
    actualizarCarrito();
}

function mostrarCarrito() {
    const carritoVentana = document.getElementById("carrito");
    carritoVentana.classList.toggle("mostrar");
}

function finalizarCompra() {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío. Agrega un producto antes de comprar.");
        return;
    }

    let mensaje = "Hola, quiero realizar un pedido en COSMETICS:\n\n";
    let total = 0;

    carrito.forEach(producto => {
        const subtotal = producto.precio * producto.cantidad;
        total += subtotal;

        mensaje +=
            "• " + producto.nombre + "\n" +
            "  Cantidad: " + producto.cantidad + "\n" +
            "  Precio: L " + producto.precio.toFixed(2) + "\n" +
            "  Subtotal: L " + subtotal.toFixed(2) + "\n\n";
    });

    mensaje += "Total del pedido: L " + total.toFixed(2);

    const numero = "50497306339";
    const enlace = "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensaje);
    window.location.href = enlace;
}
