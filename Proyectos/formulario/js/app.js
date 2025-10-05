// Constantes 
const formulario = document.querySelector(".formulario");
const datosT = document.querySelector("#datosT");

// Función para mostrar datos
function mostrarDatos(nombre, apellido, edad, email, telefono, pais) {
    const fila = document.createElement("tr");
    
    fila.innerHTML = `
        <td>${nombre}</td>
        <td>${apellido}</td>
        <td>${edad}</td>
        <td>${email}</td>
        <td>${telefono}</td>
        <td>${pais}</td>
    `;
    
    datosT.appendChild(fila); // Agregar la fila a la tabla
}

// Eventos
formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.querySelector("#nombre").value.trim();
    const apellido = document.querySelector("#apellido").value.trim();
    const edad = document.querySelector("#edad").value.trim();
    const email = document.querySelector("#email").value.trim();
    const telefono = document.querySelector("#number").value.trim();
    const pais = document.querySelector("#pais").value.trim();

    // Validación básica
    if (!nombre || !apellido || !edad || !email || !telefono || !pais) {
        alert(" completa todos los campos😉.");
        return;
    }

    mostrarDatos(nombre, apellido, edad, email, telefono, pais);
    
    // Limpiar el formulario
    formulario.reset();
});