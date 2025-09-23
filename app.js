// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Almacena todos los nombres agregados por el usuario.
let amigos = [];
// Almacena los nombres que aún no han sido sorteados.
let amigosSorteables = [];

// Función para añadir un nombre a la lista.
function agregarAmigo() {
    const nombreInput = document.getElementById('amigo');
    const nombre = nombreInput.value.trim();

    // Valida que el campo no esté vacío.
    if (nombre === '') {
        alert('Por favor, escribe un nombre.');
        return;
    }

    // Evita nombres duplicados.
    if (amigos.includes(nombre)) {
        alert('Este nombre ya ha sido agregado.');
        nombreInput.value = '';
        return;
    }

    const listaAmigos = document.getElementById('listaAmigos');
    const li = document.createElement('li');
    li.textContent = nombre;
    listaAmigos.appendChild(li);

    amigos.push(nombre);
    nombreInput.value = '';
}

// Función para sortear un nombre aleatorio.
function sortearAmigo() {
    // Requiere un mínimo de 3 amigos para el sorteo.
    if (amigos.length < 3) {
        alert('Debes agregar al menos 3 amigos para el sorteo.');
        return;
    }

    // Inicializa la lista de sorteo en el primer clic.
    if (amigosSorteables.length === 0) {
        amigosSorteables = [...amigos];
    }
    
    // Alerta al usuario si todos los nombres han sido sorteados y reinicia el juego.
    if (amigosSorteables.length === 0) {
        alert('Todos los nombres han sido sorteados. ¡Reinicia el juego!');
        const resultadoLista = document.getElementById('resultado');
        resultadoLista.innerHTML = '';
        amigosSorteables = [...amigos];
        return;
    }

    const resultadoLista = document.getElementById('resultado');
    // Limpia la lista para mostrar solo el último resultado.
    resultadoLista.innerHTML = '';
    
    // Selecciona un nombre al azar.
    const indiceSorteado = Math.floor(Math.random() * amigosSorteables.length);
    const nombreSorteado = amigosSorteables[indiceSorteado];
    
    // Elimina el nombre sorteado para evitar repeticiones.
    amigosSorteables.splice(indiceSorteado, 1);
    
    // Muestra el nombre sorteado en la página.
    const li = document.createElement('li');
    li.textContent = `¡Tú Amigo Secreto Es: ${nombreSorteado}! 🎉`;
    resultadoLista.appendChild(li);
}