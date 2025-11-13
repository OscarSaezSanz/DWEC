// Función para obtener un número aleatorio dentro de un rango
function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Clase Usuario con atributos y método de presentación
class Usuario {
    constructor(nombre, edad, email, activo) {
        this.nombre = nombre;
        this.edad = edad;
        this.email = email;
        this.activo = activo;
    }

    // Método para devolver un texto descriptivo del usuario dentro de la tarjeta
    presentar() {
        let estado = this.activo ? "Activo" : "Inactivo";
        return `${this.nombre} (${this.edad} años) - ${estado}`;
    }
}

// Función que genera un número definido de usuarios
function generarUsuarios(cantidad) {
    let usuarios = [];

    // Arrays de nombres para añadir dentro de las tarjetas
    const nombres = ["Oscar", "Raul", "Alejandro", "Mauricio", "Javier", "Alonso", "Juan", "Caballito"];

    for (let i = 0; i < cantidad; i++) {
        let nombre = nombres[numeroAleatorio(0, nombres.length - 1)];
        let edad = numeroAleatorio(18, 60);
        let email = `${nombre.toLowerCase()}${edad}@correo.com`;
        let activo = Math.random() > 0.5; // booleano aleatorio que aplica la funcion Random

        // Crear instancia de Usuario
        let usuario = new Usuario(nombre, edad, email, activo);

        usuarios.push(usuario);
    }

    return usuarios;
}

// Función que hace que aparezcan usuarios en el DOM
function mostrarTarjetas(usuarios) {
    const contenedor = document.getElementById('contenedor-tarjetas');
    
    // Limpia los datos antes de volver a generar las tarjetas de usuario
    contenedor.innerHTML = "";

    usuarios.forEach(usuario => {
        // Crear tarjeta
        const tarjeta = document.createElement('div');
        tarjeta.classList.add('tarjeta');

        // Título de la tarjeta
        const titulo = document.createElement('h2');
        titulo.textContent = usuario.nombre;

        // Contenido de la tarjeta
        const edadP = document.createElement('p');
        edadP.textContent = `Edad: ${usuario.edad}`;

        const emailP = document.createElement('p');
        emailP.textContent = `Email: ${usuario.email}`;

        const estadoP = document.createElement('p');
        estadoP.textContent = usuario.activo ? "Estado: Activo" : "Estado: Inactivo";

        // Muestra el dia actual en el que estamos
        const diaP = document.createElement('p');
        diaP.textContent = "Día de hoy: " + obtenerDiaDeHoy();

        // Añadir elementos a la tarjeta para que salga informacion en la tarjeta de los usuarios
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(edadP);
        tarjeta.appendChild(emailP);
        tarjeta.appendChild(estadoP);
        tarjeta.appendChild(diaP); 

        // Insertar tarjeta al contenedor
        contenedor.appendChild(tarjeta);
    });
}

// Evento del botón generar usuarios al pulsar y pedir cuántas tarjetas quiere el usuario
document.getElementById('generar-btn').addEventListener('click', () => {
    // Pedir cantidad al usuario
    let cantidad = prompt("¿Cuántas tarjetas quieres generar?");

    // Convertir a número
    cantidad = parseInt(cantidad);

    // Validar el número
    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Por favor, introduce un número válido mayor que 0.");
        return;
    }

    const usuarios = generarUsuarios(cantidad);
    mostrarTarjetas(usuarios);
});

// Función que muestra la Fecha del día actual
function obtenerDiaDeHoy() {
    const dias = [
        "domingo", "lunes", "martes", "miércoles",
        "jueves", "viernes", "sábado"
    ];

    const hoy = new Date();
    const diaSemana = hoy.getDay(); // 0 = domingo, 6 = sábado

    return dias[diaSemana];
}
