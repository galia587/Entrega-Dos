let descuento = 15; //siempre 15%
let usuario = null;
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Productos
const productosDisponibles = [
  { id: 1, nombre: "Cuaderno", precio: 1200 },
  { id: 2, nombre: "Lapicera", precio: 25 },
  { id: 3, nombre: "Lapiz", precio: 80 },
  { id: 4, nombre: "Cartuchera", precio: 15000 },
  { id: 5, nombre: "Mochila", precio: 30000 }
];


function cargarProductos() {
  const select = document.getElementById("producto");
  productosDisponibles.forEach(p => {
    const option = document.createElement("option");
    option.value = p.id;
    option.textContent = `${p.nombre} - $${p.precio}`;
    select.appendChild(option);
  });
}
cargarProductos();

// usuario
document.getElementById("btnLogin").addEventListener("click", () => {
  const pass = document.getElementById("password").value;

  if (pass === "2500") {
    usuario = "admin";
    document.getElementById("mensajeLogin").textContent = "Bienvenido Administrador";
    descuento = parseFloat(prompt("Ingrese el porcentaje de descuento inicial:")) || descuento;
    document.getElementById("compra").style.display = "block";
  } else if (pass === "3000") {
    usuario = "vendedor";
    document.getElementById("mensajeLogin").textContent = `Bienvenido Vendedor (descuento actual: ${descuento}%)`;
    document.getElementById("compra").style.display = "block";
  } else {
    document.getElementById("mensajeLogin").textContent = "Contraseña incorrecta";
  }
});



document.getElementById("btnAgregar").addEventListener("click", () => {
  const productoId = parseInt(document.getElementById("producto").value);
  const cantidad = parseInt(document.getElementById("cantidad").value);

  const producto = productosDisponibles.find(p => p.id === productoId);

  if (producto && cantidad > 0) {
    let subtotal = producto.precio * cantidad;

    
    if (cantidad >= 10 && descuento > 0) {
      subtotal *= (1 - descuento / 100);
    }

    // aplicar IVA
    let iva = subtotal * 0.21;
    subtotal += iva;

    carrito.push({ nombre: producto.nombre, precio: producto.precio, cantidad, subtotal });
    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();
    document.getElementById("mensajeCompra").textContent = "Producto agregado correctamente";
  } else {
    document.getElementById("mensajeCompra").textContent = "Debe seleccionar un producto y cantidad válida";
  }
});

// carrito
function mostrarCarrito() {
  const lista = document.getElementById("carrito");
  lista.innerHTML = "";
  let total = 0;

  carrito.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `Producto ${index+1}: ${item.nombre} – Cantidad ${item.cantidad}, Subtotal $${item.subtotal.toFixed(2)}`;
    lista.appendChild(li);
    total += item.subtotal;
  });

  document.getElementById("total").textContent = `Total de la compra: $${total.toFixed(2)}`;
}

// Limpia
document.getElementById("btnVaciar").addEventListener("click", () => {
  carrito = [];
  localStorage.removeItem("carrito");
  mostrarCarrito();
  document.getElementById("mensajeCompra").textContent = "Vaciar";
});


mostrarCarrito();
