
var listaProductos = [];
var sesion = null;
var imagenActual = "";

// Verificar sesión
window.onload = function () {

    var datosUsuario = localStorage.getItem("sesionUsuario");

    if (!datosUsuario) {
        window.location.href = "index.html";
        return;
    }

    sesion = JSON.parse(datosUsuario);

    document.getElementById("bienvenidaUsuario").innerText =
        sesion.firstName + " " + sesion.lastName;

    obtenerProductos();

    // Seleccionar imagen
    document.getElementById("imagenProd").addEventListener("change", function () {

        var archivo = this.files[0];

        if (archivo) {

            if (!archivo.type.startsWith("image/")) {

                console.log("Selecciona una imagen válida.");

                this.value = "";

                return;
            }

            var lector = new FileReader();

            lector.onload = function (e) {
                imagenActual = e.target.result;
            };

            lector.readAsDataURL(archivo);
        }

    });

};


// Consultar productos
async function obtenerProductos() {

    try {

        var respuesta = await fetch(
            "https://dummyjson.com/products?limit=8"
        );

        if (!respuesta.ok) {
            throw new Error("Error al consultar productos.");
        }

        var datos = await respuesta.json();

        listaProductos = datos.products;

        mostrarProductos();

    } catch (error) {

        console.log(error);

    }

}


// Guardar o actualizar videojuego
async function guardarProductos() {

    var id = document.getElementById("productoId").value;
    var nombre = document.getElementById("nombreProd").value;
    var precio = document.getElementById("precioProd").value;
    var archivo = document.getElementById("imagenProd").files[0];

    if (nombre.trim() == "" || precio == "" || Number(precio) < 0) {

        console.log("Completa los campos correctamente.");

        return;
    }

    // Leer imagen seleccionada
    if (archivo) {

        if (!archivo.type.startsWith("image/")) {
            console.log("Selecciona una imagen válida.");
            return;
        }

        try {

            imagenActual = await new Promise(function (resolve, reject) {

                var lector = new FileReader();

                lector.onload = function () {
                    resolve(lector.result);
                };

                lector.onerror = function () {
                    reject(new Error("No se pudo leer la imagen."));
                };

                lector.readAsDataURL(archivo);

            });

        } catch (error) {

            console.log(error);

            return;
        }

    }

    // Datos del videojuego
    var producto = {
        title: nombre,
        price: Number(precio),
        thumbnail: imagenActual
    };

    var url = "https://dummyjson.com/products/add";
    var metodo = "POST";

    if (id != "") {

        url = "https://dummyjson.com/products/" + id;
        metodo = "PUT";

    }

    try {

        var respuesta = await fetch(url, {

            method: metodo,

            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + sesion.accessToken
            },

            body: JSON.stringify(producto)

        });

        if (!respuesta.ok) {
            throw new Error("Error al guardar el videojuego.");
        }

        var datos = await respuesta.json();

        if (id == "") {

            listaProductos.unshift(datos);

            console.log("Videojuego agregado correctamente.");

        } else {

            for (var i = 0; i < listaProductos.length; i++) {

                if (listaProductos[i].id == id) {
                    listaProductos[i] = datos;
                }

            }

            console.log("Videojuego actualizado correctamente.");

        }

        mostrarProductos();

        limpiarFormulario();

    } catch (error) {

        console.log("Ocurrió un error al guardar:", error);

    }

}


// Eliminar videojuego
async function eliminar(id) {

    if (confirm("¿Deseas eliminar este videojuego?")) {

        try {

            var respuesta = await fetch(
                "https://dummyjson.com/products/" + id,
                {
                    method: "DELETE",
                    headers: {
                        "Authorization": "Bearer " + sesion.accessToken
                    }
                }
            );

            if (!respuesta.ok) {
                throw new Error("Error al eliminar.");
            }

            listaProductos = listaProductos.filter(function (producto) {
                return producto.id != id;
            });

            mostrarProductos();

            console.log("Videojuego eliminado correctamente.");

        } catch (error) {

            console.log(error);

        }

    }

}


// Mostrar videojuegos
function mostrarProductos() {

    var tabla = document.getElementById("tablaProductos");

    tabla.innerHTML = "";

    for (var i = 0; i < listaProductos.length; i++) {

        var producto = listaProductos[i];

        var fila = document.createElement("tr");

        fila.innerHTML =

            '<td><img src="' + (producto.thumbnail || "") +
            '" alt="Imagen" width="70" height="50"></td>' +

            '<td>' + producto.id + '</td>' +

            '<td>' + producto.title + '</td>' +

            '<td>$' + producto.price + '</td>' +

            '<td>' +

            '<button class="btn btn-warning btn-sm me-1" onclick="actualizar(' +
            producto.id + ')">Editar</button>' +

            '<button class="btn btn-danger btn-sm" onclick="eliminar(' +
            producto.id + ')">Eliminar</button>' +

            '</td>';

        tabla.appendChild(fila);

    }

}


// Actualizar videojuego
function actualizar(id) {

    for (var i = 0; i < listaProductos.length; i++) {

        if (listaProductos[i].id == id) {

            document.getElementById("productoId").value =
                listaProductos[i].id;

            document.getElementById("nombreProd").value =
                listaProductos[i].title;

            document.getElementById("precioProd").value =
                listaProductos[i].price;

            imagenActual = listaProductos[i].thumbnail || "";

            document.getElementById("imagenProd").value = "";

            document.getElementById("btnGuardar").innerText =
                "Actualizar videojuego";

        }

    }

}


// Limpiar formulario
function limpiarFormulario() {

    document.getElementById("productoId").value = "";

    document.getElementById("nombreProd").value = "";

    document.getElementById("precioProd").value = "";

    document.getElementById("imagenProd").value = "";

    imagenActual = "";

    document.getElementById("btnGuardar").innerText =
        "Guardar videojuego";

}


// Cerrar sesión
function cerrarSesion() {

    localStorage.removeItem("sesionUsuario");

    window.location.href = "index.html";

}
