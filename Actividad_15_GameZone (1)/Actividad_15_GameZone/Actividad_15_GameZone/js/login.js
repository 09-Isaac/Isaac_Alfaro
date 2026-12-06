// Función para iniciar sesión
async function iniciarSesion() {
    var usuario = document.getElementById("usuario").value;
    var contrasena = document.getElementById("contrasena").value;
    var errorLogin = document.getElementById("errorLogin");

    if (usuario.trim() == "" || contrasena.trim() == "") {
        errorLogin.innerText = "Completa todos los campos.";
        return;
    }

    try {
        var respuesta = await fetch("https://dummyjson.com/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: usuario,
                password: contrasena,
                expiresInMins: 30
            })
        });

        var datos = await respuesta.json();

        if (respuesta.ok) {
            localStorage.setItem("sesionUsuario", JSON.stringify(datos));
            window.location.href = "IndexAdmin.html";
        } else {
            errorLogin.innerText = "Usuario o contraseña incorrectos.";
        }
    } catch (error) {
        errorLogin.innerText = "Error de conexión con la API.";
        console.log(error);
    }
}
