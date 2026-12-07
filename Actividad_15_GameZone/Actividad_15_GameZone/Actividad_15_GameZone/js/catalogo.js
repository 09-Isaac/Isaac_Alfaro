// Función para consultar los videojuegos
async function obtenerCatalogo() {
    var catalogo = document.getElementById("catalogo");
    var cargando = document.getElementById("cargando");
    var errorCatalogo = document.getElementById("errorCatalogo");

    try {
        var respuesta = await fetch("https://www.freetogame.com/api/games");

        if (!respuesta.ok) {
            throw new Error("No se pudo consultar el catálogo.");
        }

        var datos = await respuesta.json();
        cargando.style.display = "none";

        // Mostrar los primeros 12 videojuegos
        for (var i = 0; i < 12 && i < datos.length; i++) {
            var juego = datos[i];

            catalogo.innerHTML += `
                <div class="col-md-4 col-lg-3">
                    <div class="card">
                        <img src="${juego.thumbnail}" class="card-img-top" alt="${juego.title}">
                        <div class="card-body">
                            <h5 class="card-title">${juego.title}</h5>
                            <p class="card-text">${juego.short_description}</p>
                            <p><strong>Género:</strong> ${juego.genre}</p>
                            <p><strong>Plataforma:</strong> ${juego.platform}</p>
                        </div>
                    </div>
                </div>
            `;
        }
    } catch (error) {
        cargando.style.display = "none";
        errorCatalogo.innerText = "No se pudo cargar el catálogo de videojuegos.";
        console.log("Error al consultar la API:", error);
    }
}

// Ejecutar la función
obtenerCatalogo();
