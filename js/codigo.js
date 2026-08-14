// Obtener elementos del DOM
const modal = document.getElementById('modal-contacto');
const btnAbrir = document.getElementById('btn-contacto');
const btnCerrar = document.getElementById('btn-cerrar');

// Función para abrir el modal
btnAbrir.addEventListener('click', () => {
    modal.style.display = 'flex';
});

// Función para cerrar el modal
btnCerrar.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Cerrar al hacer clic fuera del recuadro blanco
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});