document.addEventListener("DOMContentLoaded", function () {
    const loginButton = document.getElementById("btn-login");
    const signinButton = document.getElementById("btn-signin");
    const btnLogout = document.getElementById("btn-logout");
    const modal = document.getElementById("welcomeModal");
    const welcomeMessage = document.getElementById("welcomeMessage");
    const closeBtn = document.getElementById("closeModalBtn");
    const btnBuscar = document.getElementById("btn-buscar");
    const barraBusqueda = document.getElementById("barra-busqueda");
    const btnsAgregar = document.querySelectorAll('.btn-anadir-carrito');
    const carritoIcono = document.getElementById("carrito-icono");
    const modalCarrito = document.getElementById("modalCarrito");
    const btnCerrar = document.getElementById("btnCerrar");
    const btnVaciar = document.getElementById("btnVaciar");
    const btnPagar = document.getElementById("btnPagar");
    const paymentForm = document.getElementById("paymentForm");
    const botonesComprar = document.querySelectorAll(".btn-comprar");
    
    
   
    
    
    
    
    

    const productos = [
        
        { nombre: "Audífonos Gaming", categoria: "MejoraTuSetup", precio: 80, imagen: "SetUp/AudifonosGamin.jpg" },
        { nombre: "Cámara 4K para Streaming", categoria: "MejoraTuSetup", precio: 150, imagen: "SetUp/Camara4kGaming.jpg" },
        { nombre: "Fuente de Poder con Disipador y Ventilador", categoria: "MejoraTuSetup", precio: 120, imagen: "SetUp/FuenteDePoderDisipadorYventiladorGaming.jpg" },
        { nombre: "Control/Mando Gaming", categoria: "MejoraTuSetup", precio: 50, imagen: "SetUp/MandoGaming.webp" },
        { nombre: "Mesa para PC Gaming", categoria: "MejoraTuSetup", precio: 180, imagen: "SetUp/MesaParaPcGaming.jpg" },
        { nombre: "Micrófono para Streaming", categoria: "MejoraTuSetup", precio: 90, imagen: "SetUp/Microfono.jpg" },
        { nombre: "Mousepad, Teclado y Mouse Gaming", categoria: "MejoraTuSetup", precio: 110, imagen: "SetUp/MousePadTecladoYMouseGaming.jpg" },
        { nombre: "Soporte para Audífonos Gaming", categoria: "MejoraTuSetup", precio: 25, imagen: "SetUp/SoporteParaAudifonosGaming.jpg" },
    
        
        { nombre: "Bombilla Bluetooth Inteligente", categoria: "HogarInteligente", precio: 25, imagen: "Hogarinteligente/BombillaBluetooh.jpg" },
        { nombre: "Cámara de Vigilancia IP", categoria: "HogarInteligente", precio: 80, imagen: "Hogarinteligente/CamaraDeVigilancia.webp" },
        { nombre: "Echo Dot Asistente de Voz", categoria: "HogarInteligente", precio: 60, imagen: "Hogarinteligente/EchoDot.webp" },
        { nombre: "Enchufe Inteligente con Monitoreo", categoria: "HogarInteligente", precio: 30, imagen: "Hogarinteligente/EnchufeMiniConMonitoreoDeEnergia.webp" },
        { nombre: "Interruptor Inteligente", categoria: "HogarInteligente", precio: 35, imagen: "Hogarinteligente/InterruptorInteligente.jpg" },
        { nombre: "Kit de Hogar Inteligente", categoria: "HogarInteligente", precio: 150, imagen: "Hogarinteligente/KitHogarInteligente.jpg" },
        { nombre: "Nabu Casa Asistente para Smart Home", categoria: "HogarInteligente", precio: 45, imagen: "Hogarinteligente/NabuCasaAsistente.webp" },
        { nombre: "Termostato Inteligente", categoria: "HogarInteligente", precio: 70, imagen: "Hogarinteligente/Termostato.jpg" },
    
        
        { nombre: "Computador Gamer Ryzen 7", categoria: "Computadores", precio: 1200, imagen: "computadores/Computador1.webp" },
        { nombre: "Computador HP All-in-One", categoria: "Computadores", precio: 1000, imagen: "computadores/Computador2.webp" },
        { nombre: "Computador Dell Optiplex", categoria: "Computadores", precio: 950, imagen: "computadores/Computador3.webp" },
        { nombre: "PC de Escritorio Intel Core i5", categoria: "Computadores", precio: 850, imagen: "computadores/Computador4.webp" },
        { nombre: "Laptop Lenovo IdeaPad 3", categoria: "Computadores", precio: 750, imagen: "computadores/Laptop1.jpg" },
        { nombre: "Laptop ASUS VivoBook", categoria: "Computadores", precio: 800, imagen: "computadores/Laptop2.webp" },
        { nombre: "Laptop HP Pavilion 15", categoria: "Computadores", precio: 850, imagen: "computadores/Laptop3.webp" },
        { nombre: "MacBook Air M2", categoria: "Computadores", precio: 1500, imagen: "computadores/Laptop4.avif" },
    
       
        { nombre: "iPhone 15 Pro Max", categoria: "Celulares", precio: 1299, imagen: "ImagenesCelulares/Iphone15ProMax.jpg" },
        { nombre: "Samsung Galaxy A06", categoria: "Celulares", precio: 199, imagen: "ImagenesCelulares/SamsungGalaxyA06.webp" },
        { nombre: "Xiaomi Redmi Note A3", categoria: "Celulares", precio: 180, imagen: "ImagenesCelulares/CelularXiaomiRedmiA3.webp" },
        { nombre: "Iphone 16", categoria: "Celulares", precio: 1399, imagen: "ImagenesCelulares/Iphone16.png" },
        { nombre: "Cargador Inalámbrico", categoria: "Celulares", precio: 25, imagen: "ImagenesCelulares/CargadorInalambrico.jpg" },
        { nombre: "Audífonos Bluetooth", categoria: "Celulares", precio: 45, imagen: "ImagenesCelulares/AuricularesCelular.jpg" },
        { nombre: "Soporte de Celular para Auto", categoria: "Celulares", precio: 20, imagen: "ImagenesCelulares/BaseCelular.webp" },
        { nombre: "Cargador Iphone", categoria: "Celulares", precio: 30, imagen: "ImagenesCelulares/CargadorIphone.png" },

         { nombre: "DIADEMAS LOGITECH G733", categoria: "Promociones", precio: 15, imagen: "Imagenes/Diademas.webp" },
        { nombre: "MONITOR LG 4K", categoria: "Promociones", precio: 30, imagen: "Imagenes/Monitor.avif" },
        { nombre: "MOUSE GS 203", categoria: "Promociones", precio: 10, imagen: "Imagenes/Mouse gs 203.png" },
        { nombre: "MICROFONO RAZER", categoria: "Promociones", precio: 25, imagen: "Imagenes/Microfono razer.png" }
    ];
    

    function actualizarEstadoUsuario() {
        const usuarioActivoRaw = localStorage.getItem("usuarioActivo");
        const usuarioActivo = usuarioActivoRaw ? JSON.parse(usuarioActivoRaw) : null;

        if (usuarioActivo) {
            if (btnLogout) btnLogout.style.display = "block";
            if (loginButton) loginButton.style.display = "none";
        } else {
            if (btnLogout) btnLogout.style.display = "none";
            if (loginButton) loginButton.style.display = "block";
        }

        return usuarioActivo;
    }

    let usuarioActivo = actualizarEstadoUsuario();

    if (btnBuscar && barraBusqueda) {
        btnBuscar.addEventListener("click", () => {
            const texto = barraBusqueda.value.trim().toLowerCase();
            if (!texto) {
                alert("Por favor, escribe el nombre del producto.");
                return;
            }

            const urlActual = window.location.pathname;
            const nombreArchivo = urlActual.substring(urlActual.lastIndexOf('/') + 1);
            const categoriaActual = nombreArchivo.split('.')[0].toLowerCase();

            if (categoriaActual === "paginaprincipal" || categoriaActual === "index" || categoriaActual === "") {
                const productoEncontrado = productos.find(p =>
                    p.nombre.toLowerCase().includes(texto)
                );

                if (productoEncontrado) {
                    window.location.href = `${productoEncontrado.categoria}.html`;
                } else {
                    alert("Producto no encontrado en ninguna categoría.");
                }
            } else {
                const productosDOM = document.querySelectorAll('.producto');
                let encontrados = 0;
                productosDOM.forEach(productoDOM => {
                    const nombreProductoDOM = productoDOM.querySelector('.producto-nombre').textContent.toLowerCase();
                    if (nombreProductoDOM.includes(texto)) {
                        productoDOM.style.display = '';
                        encontrados++;
                    } else {
                        productoDOM.style.display = 'none';
                    }
                });
                if (encontrados === 0) {
                    alert("No se encontraron productos que coincidan con la búsqueda en esta categoría.");
                }
            }
        });

        barraBusqueda.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                btnBuscar.click();
            }
        });
    }

    if (loginButton) {
        loginButton.addEventListener("click", () => {
            window.location.href = "PaginaLogin.html";
        });
    }

    if (signinButton) {
        signinButton.addEventListener("click", () => {
            window.location.href = "PaginaSignin.html";
        });
    }

    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const nombre = document.getElementById("nombre-completo").value.trim();
            const correo = document.getElementById("correo").value.trim();
            const username = document.getElementById("reg-username").value.trim();
            const password = document.getElementById("reg-password").value;
            const confirmPassword = document.getElementById("confirm-password").value;

            if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,}$/.test(nombre)) {
                alert("Ingresa un nombre válido (mínimo 3 letras, sin números).");
                return;
            }

            const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!correoRegex.test(correo)) {
                alert("Ingresa un correo electrónico válido.");
                return;
            }

            if (!/^[a-zA-Z0-9]{4,}$/.test(username)) {
                alert("El nombre de usuario debe tener al menos 4 caracteres, sin espacios.");
                return;
            }

            if (password.length < 6) {
                alert("La contraseña debe tener al menos 6 caracteres.");
                return;
            }

            if (password !== confirmPassword) {
                alert("Las contraseñas no coinciden.");
                return;
            }

            let usuarios = JSON.parse(localStorage.getItem("usuariosRegistrados")) || [];
            const existe = usuarios.find(u => u.correo === correo || u.usuario === username);
            if (existe) {
                alert("El correo o nombre de usuario ya está registrado.");
                return;
            }

            const nuevoUsuario = { nombre, correo, usuario: username, contraseña: password };
            usuarios.push(nuevoUsuario);
            localStorage.setItem("usuariosRegistrados", JSON.stringify(usuarios));

            alert("Registro exitoso. Ahora puedes iniciar sesión.");
            window.location.href = "PaginaLogin.html";
        });
    }

    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const username = document.getElementById("login-username").value.trim();
            const password = document.getElementById("login-password").value;
            const usuarios = JSON.parse(localStorage.getItem("usuariosRegistrados")) || [];

            const usuarioValido = usuarios.find(
                u => u.usuario === username && u.contraseña === password
            );

            if (usuarioValido) {
                localStorage.setItem("usuarioActivo", JSON.stringify(usuarioValido));
                usuarioActivo = usuarioValido;
                if (btnLogout) btnLogout.style.display = "block";
                if (loginButton) loginButton.style.display = "none";

                if (welcomeMessage && modal) {
                    welcomeMessage.textContent = `Bienvenido, ${usuarioValido.usuario}`;
                    modal.style.display = "flex";

                    closeBtn.onclick = () => {
                        modal.style.display = "none";
                        window.location.href = "PaginaPrincipal.html";
                    };
                }
            } else {
                alert("Usuario o contraseña incorrectos.");
            }
        });
    }

    if (btnLogout) {
        btnLogout.addEventListener("click", () => {
            if (usuarioActivo) {
                localStorage.removeItem("usuarioActivo");
                usuarioActivo = null;

                btnLogout.style.display = "none";
                if (loginButton) loginButton.style.display = "block";

                if (welcomeMessage && modal) {
                    welcomeMessage.textContent = `Vuelve pronto, ${usuarioActivo?.usuario || ""}`;
                    modal.style.display = "flex";

                    closeBtn.onclick = () => {
                        modal.style.display = "none";
                        window.location.href = "PaginaLogin.html";
                    };
                }
            } else {
                alert("No hay ningún usuario iniciado.");
            }
        });
    }

    const menuBtn = document.querySelector('.menu-hamburguesa');
    const menuCategorias = document.getElementById('menuCategorias');

    if (menuBtn && menuCategorias) {
        menuBtn.addEventListener('click', function () {
            menuCategorias.style.display = (menuCategorias.style.display === 'block') ? 'none' : 'block';
        });
    }

    window.onclick = function (e) {
        if (menuCategorias && menuBtn && !menuCategorias.contains(e.target) && !menuBtn.contains(e.target)) {
            menuCategorias.style.display = 'none';
        }

        if (modal && e.target === modal) {
            modal.style.display = "none";
            window.location.href = usuarioActivo ? "PaginaPrincipal.html" : "PaginaLogin.html";
        }
    };

    
    
    const contadorElemento = document.getElementById('carritoContador');
    

    btnsAgregar.forEach(btn => {
    btn.addEventListener('click', () => {
        const productoDiv = btn.closest('.producto');
        const nombre = productoDiv.querySelector('.producto-nombre').textContent.trim();
        const precioTexto = productoDiv.querySelector('.producto-precio').textContent.trim();

        const precio = parseFloat(precioTexto.replace(/[^0-9.,]/g, "").replace(",", ""));

        if (!nombre || isNaN(precio)) {
            console.error("Producto con datos inválidos:", { nombre, precio });
            return;
        }

        
        if (!usuarioActivo) {
            alert("Debes iniciar sesión para agregar productos al carrito.");
            return;
        }

        const keyCarrito = `carrito_${usuarioActivo.nombre}`;

        const carrito = JSON.parse(localStorage.getItem(keyCarrito)) || [];

        const productoExistente = carrito.find(p => p.nombre === nombre);

        if (productoExistente) {
            productoExistente.cantidad += 1;
        } else {
            carrito.push({
                nombre: nombre,
                precio: precio,
                cantidad: 1
            });
        }

        localStorage.setItem(keyCarrito, JSON.stringify(carrito));

        if (contadorElemento) {
            const cantidadTotal = carrito.reduce((acc, item) => acc + item.cantidad, 0);
            contadorElemento.textContent = cantidadTotal;
        }

        alert(`"${nombre}" fue añadido al carrito por $${precio}.`);
    });
});


    
      
       document.addEventListener("DOMContentLoaded", function () {
    const carritoIcono = document.getElementById("carritoIcono");
    if(carritoIcono){
        carritoIcono.addEventListener("click", function () {
            mostrarCarrito();
            modalCarrito.style.display = "block";
        });
    } else {
        console.warn("carritoIcono no encontrado en el DOM");
    }
});
    
    if (btnCerrar) {
        btnCerrar.addEventListener("click", function () {
            modalCarrito.style.display = "none";
        });
    }
    function mostrarCarrito() {
    const carritoItems = document.getElementById("carritoItems");
    const totalCarrito = document.getElementById("totalCarrito");

    if (!carritoItems) {
        console.error("Elemento carritoItems no encontrado");
        return;
    }

    carritoItems.innerHTML = "";

    if (!usuarioActivo) {
        carritoItems.innerHTML = "<tr><td colspan='4'>Debes iniciar sesión para ver el carrito.</td></tr>";
        if (totalCarrito) totalCarrito.textContent = "Total: $0.00";
        return;
    }

    const keyCarrito = `carrito_${usuarioActivo.nombre}`;

    const carrito = JSON.parse(localStorage.getItem(keyCarrito)) || [];

    if (carrito.length === 0) {
        carritoItems.innerHTML = "<tr><td colspan='4'>Tu carrito está vacío.</td></tr>";
        if (totalCarrito) totalCarrito.textContent = "Total: $0.00";
        return;
    }

    let total = 0;

    carrito.forEach(producto => {
        if (
            producto &&
            typeof producto.precio === "number" &&
            typeof producto.cantidad === "number"
        ) {
            const subtotal = producto.precio * producto.cantidad;
            total += subtotal;

            carritoItems.innerHTML += `
                <tr>
                    <td>${producto.nombre}</td>
                    <td>$${producto.precio.toFixed(2)}</td>
                    <td>${producto.cantidad}</td>
                    <td>$${subtotal.toFixed(2)}</td>
                </tr>
            `;
        } else {
            console.warn("Producto con datos inválidos en el carrito:", producto);
        }
    });

    if (totalCarrito) {
        totalCarrito.textContent = `Total: $${total.toFixed(2)}`;
    }
}

    
    
    
        if (carritoIcono && modalCarrito) {
            carritoIcono.addEventListener("click", function () {
                mostrarCarrito();
                modalCarrito.style.display = "block";
            });
        }
    
    
        
        if (btnCerrar) {
            btnCerrar.addEventListener("click", function () {
                modalCarrito.style.display = "none";
            });
        }
        if (btnVaciar) {
    btnVaciar.addEventListener("click", () => {
        if (!usuarioActivo) {
            alert("Debes iniciar sesión para vaciar el carrito.");
            return;
        }

        const keyCarrito = `carrito_${usuarioActivo.nombre}`;
        localStorage.removeItem(keyCarrito);

        if (contadorElemento) {
            contadorElemento.textContent = "0";
        }

        mostrarCarrito(); 

        alert("El carrito ha sido vaciado.");
    });
}
 btnPagar?.addEventListener("click", () => {
    
    const usuarioActivoRaw = localStorage.getItem("usuarioActivo");
    if (!usuarioActivoRaw) {
      alert("Debes iniciar sesión para continuar con el pago.");
      return;
    }
    const usuarioActivo = JSON.parse(usuarioActivoRaw);
    const keyCarrito = `carrito_${usuarioActivo.nombre || usuarioActivo.usuario}`; 
    
    const carrito = JSON.parse(localStorage.getItem(keyCarrito)) || [];

    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Añade productos antes de pagar.");
      return;
    }
    
    
    window.location.href = "Pagar.html";
  });
  
function formatCardNumber() {
  const input = document.getElementById("cardNumber");
  let value = input.value.replace(/\D/g, '').substring(0,16);
  for (let i = 0; i < value.length; i++) {
    if (i > 0 && i % 4 === 0) formatted += ' ';
    formatted += value[i];
  }
  input.value = formatted;
}


function formatExpiryDate() {
  const input = document.getElementById("expiryDate");
  let value = input.value.replace(/\D/g, '').substring(0,4); 
  if (value.length >= 3) {
    value = value.substring(0, 2) + '/' + value.substring(2);
  }
  input.value = value;
}


if (paymentForm) {
  paymentForm.addEventListener("submit", function(e) {
  e.preventDefault();
  if (validateForm()) {
    
    const compraRapidaRaw = localStorage.getItem("compraRapida");
    let totalPagar = 0;

    if (compraRapidaRaw) {
      totalPagar = obtenerTotalCompraRapida();
      limpiarCompraRapida();
    } else {
       totalPagar = obtenerTotalCarrito();
      limpiarCarrito();
    }
    

    alert(`Pago realizado con éxito. Gracias por tu compra. Total: $${totalPagar.toFixed(2)}`);
    
    window.location.href = "PaginaPrincipal.html";
  }
});

}


function validateForm() {
  const fullName = document.getElementById("fullName").value.trim();
  const cardNumber = document.getElementById("cardNumber").value.replace(/\s/g, '');
  const expiryDate = document.getElementById("expiryDate").value.trim();
  const cvv = document.getElementById("cvv").value.trim();

  if (fullName.length < 3) {
    alert("Ingresa un nombre válido.");
    return false;
  }

  if (!/^\d{16}$/.test(cardNumber)) {
    alert("Número de tarjeta inválido. Debe tener 16 dígitos.");
    return false;
  }

  if (!/^\d{2}\/\d{2}$/.test(expiryDate)) {
    alert("Fecha de expiración inválida. Usa formato MM/AA.");
    return false;
  }

  if (!/^\d{3}$/.test(cvv)) {
    alert("CVV inválido. Debe tener 3 dígitos.");
    return false;
  }

  return true;
}

function limpiarCarrito() {
  const usuarioActivoRaw = localStorage.getItem("usuarioActivo");
  if (!usuarioActivoRaw) return;

  const usuarioActivo = JSON.parse(usuarioActivoRaw);
  const nombreUsuario = usuarioActivo.nombre || usuarioActivo.usuario; 

  if (!nombreUsuario) return;

  const keyCarrito = `carrito_${nombreUsuario}`;
  localStorage.removeItem(keyCarrito);
}

const cardInput = document.getElementById("cardNumber");
if (cardInput) {
  cardInput.addEventListener("input", formatCardNumber);
}
function formatCardNumber() {
  const input = document.getElementById("cardNumber");
  let value = input.value.replace(/\D/g, ''); 
  if (value.length > 16) value = value.slice(0, 16); 

 
  let formatted = '';
  for (let i = 0; i < value.length; i++) {
    if (i > 0 && i % 4 === 0) formatted += ' ';
    formatted += value[i];
  }

  input.value = formatted;
}

 botonesComprar.forEach(boton => {
    boton.addEventListener("click", function () {
      const producto = this.closest(".producto");
      const nombre = producto.querySelector(".producto-nombre").textContent;
      const precioTexto = producto.querySelector(".producto-precio").textContent;
      const precio = parseFloat(precioTexto.replace("$", ""));
      const imagen = producto.querySelector("img").getAttribute("src");

      const productoSeleccionado = {
        nombre: nombre,
        precio: precio,
        imagen: imagen,
        cantidad: 1
      };

      
      localStorage.setItem("compraRapida", JSON.stringify([productoSeleccionado]));

      
      window.location.href = "Pagar.html";
    });
  });
  function obtenerTotalCompraRapida() {
  const compraRapidaRaw = localStorage.getItem("compraRapida");
  if (!compraRapidaRaw) return 0;

  const compraRapida = JSON.parse(compraRapidaRaw);
  let total = 0;
  compraRapida.forEach(producto => {
    total += producto.precio * (producto.cantidad || 1);
  });

  return total;
}
function limpiarCompraRapida() {
  localStorage.removeItem("compraRapida");
}
function obtenerTotalCarrito() {
  const usuarioActivoRaw = localStorage.getItem("usuarioActivo");
  if (!usuarioActivoRaw) {
    console.log("No hay usuario activo");
    return 0;
  }

  const usuarioActivo = JSON.parse(usuarioActivoRaw);
  const nombreUsuario = usuarioActivo.nombre || usuarioActivo.usuario;
  if (!nombreUsuario) {
    console.log("No hay nombre o usuario definido");
    return 0;
  }

  const keyCarrito = `carrito_${nombreUsuario}`;
  const carritoRaw = localStorage.getItem(keyCarrito);

  if (!carritoRaw) {
    console.log("No hay carrito guardado para la clave", keyCarrito);
    return 0;
  }

  const carrito = JSON.parse(carritoRaw);

  let total = 0;
  carrito.forEach(producto => {
    console.log(`Producto: ${producto.nombre}, Precio: ${producto.precio}, Cantidad: ${producto.cantidad || 1}`);
    total += producto.precio * (producto.cantidad || 1);
  });

  console.log("Total calculado:", total);
  return total;
}
const imagenesAgregar = document.querySelectorAll('img.agregarCarrito');

imagenesAgregar.forEach(img => {
  img.addEventListener('click', () => {
    const productoDiv = img.closest('.producto');
    if (!productoDiv) return;

    const nombre = productoDiv.querySelector('.producto-nombre')?.textContent.trim();
    const precioTexto = productoDiv.querySelector('.producto-precio')?.textContent.trim();

    if (!nombre || !precioTexto) {
      console.error("No se encontraron datos del producto.");
      return;
    }

    const precio = parseFloat(precioTexto.replace(/[^0-9.,]/g, "").replace(",", ""));

    if (isNaN(precio)) {
      console.error("Precio inválido:", precioTexto);
      return;
    }

    if (!usuarioActivo) {
      alert("Debes iniciar sesión para agregar productos al carrito.");
      return;
    }

    const keyCarrito = `carrito_${usuarioActivo.nombre || usuarioActivo.usuario}`;

    const carrito = JSON.parse(localStorage.getItem(keyCarrito)) || [];

    const productoExistente = carrito.find(p => p.nombre === nombre);

    if (productoExistente) {
      productoExistente.cantidad += 1;
    } else {
      carrito.push({
        nombre: nombre,
        precio: precio,
        cantidad: 1
      });
    }

    localStorage.setItem(keyCarrito, JSON.stringify(carrito));

    if (contadorElemento) {
      const cantidadTotal = carrito.reduce((acc, item) => acc + item.cantidad, 0);
      contadorElemento.textContent = cantidadTotal;
    }

    alert(`"${nombre}" fue añadido al carrito por $${precio}.`);
  });
});


    });

