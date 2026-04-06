// --- BASE DE DATOS DE USUARIOS SIMULADA (MOCKUP) ---
// Aquí centralizamos a los actores definidos en su proyecto 
const usersDB = [
    {
        email: "admin@atlanticcity.com.pe",
        password: "Admin123",
        nombre: "Ricardo Mendoza",
        rol: "Administrador",
        redirect: "views/admin/usuarios-lista.html" // Redirige a P-03 
    },
    {
        email: "operador@atlanticcity.com.pe",
        password: "Operador123",
        nombre: "Sofía Cárdenas",
        rol: "Operador",
        redirect: "views/admin/clientes-lista.html" // Redirige a P-05 
    },
    {
        email: "juan@ejemplo.com",
        password: "Cliente123",
        nombre: "Juan Gonzales",
        rol: "Cliente",
        redirect: "views/cliente/home.html" // Redirige a P-26 
    }
];

// --- LÓGICA DE INICIO DE SESIÓN ---
document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Captura de datos 
    const emailInput = document.getElementById('email').value.trim();
    const passInput = document.getElementById('password').value;

    // Buscar si el usuario existe en nuestra "DB"
    const userFound = usersDB.find(user => user.email === emailInput && user.password === passInput);

    if (userFound) {
        // Guardar sesión en el navegador (Local Storage)
        localStorage.setItem('sessionActive', 'true');
        localStorage.setItem('userName', userFound.nombre);
        localStorage.setItem('userRole', userFound.rol);

        alert(`¡Bienvenido ${userFound.nombre}! Rol: ${userFound.rol}`);

        // Redirección dinámica según el rol configurado arriba
        window.location.href = userFound.redirect;
    } else {
        // Feedback de error para el usuario 
        alert("Error: Credenciales no válidas. Verifique su correo y contraseña.");
    }
});

// --- FUNCIÓN DE CERRAR SESIÓN (Para el botón 'Salir') ---
function logout() {
    localStorage.clear();
    // Ajustar ruta según la ubicación de la página actual
    window.location.href = "../../index.html";
}

// --- FUNCIONALIDAD DEL OJITO (VER CONTRASEÑA) ---
const togglePassword = document.querySelector('#togglePassword');
const passwordInput = document.querySelector('#password');

if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function () {
        // Alternar el tipo de atributo
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);

        // Alternar el icono (de ojo a ojo tachado)
        this.classList.toggle('bi-eye');
        this.classList.toggle('bi-eye-slash');

        // Opcional: Cambiar color al estar activo
        if (type === 'text') {
            this.style.color = '#ffc107'; // Amarillo cuando se ve
        } else {
            this.style.color = '#6c757d'; // Gris cuando está oculto
        }
    });
}