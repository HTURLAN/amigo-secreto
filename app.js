// Array para almacenar los nombres de los amigos
let amigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
    const nuevoAmigo = document.getElementById('amigo');
    const nombreAmigo = nuevoAmigo.value.trim();
    
    // Validar que el campo no esté vacío
    if (nombreAmigo === '') {
        alert('Por favor ingresa un nombre');
        return;
    }
    
    // Validar que el nombre no esté en la lista
    if (amigos.includes(nombreAmigo)) {
        alert('Este nombre ya está en la lista');
        return;
    }
    
    // Agregar el nombre al array
    amigos.push(nombreAmigo);
    
    // Actualizar la lista visual
    actualizarListaAmigos();
    
    // Limpiar el campo de entrada
    nuevoAmigo.value = '';
    nuevoAmigo.focus();
}

// Función para actualizar la lista visual de amigos
function actualizarListaAmigos() {
    const listaAmigos = document.getElementById('listaAmigos');
    listaAmigos.innerHTML = ''; // Limpiar la lista
    
    // Agregar cada amigo como un elemento de lista
    amigos.forEach(amigo => {
        const li = document.createElement('li');
        li.textContent = amigo;
        li.className = 'list-item';
        listaAmigos.appendChild(li);
    });
}

// Función para sortear un amigo secreto
function sortearAmigo() {
    // Validar que haya al menos 2 amigos en la lista
    if (amigos.length < 2) {
        alert('Necesitas al menos 2 amigos para hacer el sorteo');
        return;
    }
    
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = ''; // Limpiar resultados anteriores
    
    // Seleccionar un amigo secreto al azar
    if (amigos.length === 0) {
        return alert('Debes agregar al menos 2 amigos')
    } else{
        const indiceAleatorio = Math.floor(Math.random() * amigos.length);
        const amigoSecreto = amigos[indiceAleatorio];
                
        // Crear elemento de lista para mostrar el resultado
        const li = document.createElement('li');
        li.textContent = `El amigo secreto es ${amigoSecreto}`;
        li.className = 'result-item';
        resultado.appendChild(li);
    }
  
}