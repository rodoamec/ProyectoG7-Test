//espera a que todo el contenido del documento html este completamente cargado antes de ejecutar el código
document. addEventListener('DOMContentLoaded', () => {
//Obtiene el formulario de inicio de sesión por su ID
const loginform = document.getElementById('loginForm');
// Obtiene el botón de cerrar sesión por su id (es el único en la página actual)
const logoutButton = document.getElementById('logoutButton');
 
// Obtiene el contenedor de mensajes donde se mostrarán información de error o éxito
const message = document.getElementById('message');
 
// Manejo del inicio de sesión
if (loginForm) {
  // Escucha el evento submit del formulario
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
 
    // Obtiene los valores ingresados por el usuario
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
 
// Envía una solicitud POST al servidor con los datos del usuario
fetch('http://localhost:3005/users/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' }, // Indica que se está enviando JSON
 
  body: JSON.stringify({ username, password }) // Convierte los datos a formato JSON
})
  .then(response => response.json()) // Convierte la respuesta a objeto JSON
  .then(data => {
    // Según el rol del usuario, redirige al menú correspondiente
if (data.role === 'admin') {
    window.location.href = '/views/adminMenu.html';
} else if (data.role === 'user') {
    window.location.href = '/views/userMenu.html';
}else{
 
// Si el rol no es válido o hay error, muestra mensaje en pantalla
if (message) {
message.textContent = data.message || 'Error de autenticación';
    }
  }
})
.catch(() => {
  // Si ocurre un error en la petición (por ejemplo, el servidor está caído), se muestra mensaje de error
  if (message) {
    message.textContent = 'Error de servidor';
  }
});
});
}
// Manejo del cierre de sesión
If (loginButton);{
// Escucha el clic en el botón de cerrar sesión
logoutButton.addEventListener('click', () => {
    // Envia una solicitud POST al servidor para cerrar sesión
    fetch('http://localhost:3005/users/logout', { method: 'POST' })
        .then(response => response.json())
        .then(data => {
            // Redirige al usuario a la página principal y limpia el historial
            window.location.replace('/views/index.html');
        })
        .catch(() => {
            // Si ocurre un error, también redirige al inicio como medida de seguridad
            window.location.replace('/views/index.html');
        });
});
}
});
