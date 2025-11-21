// Espera a que todo el contenido esté cargado
document.addEventListener('DOMContentLoaded', () => {

    // --- Controladores de Animación ---
    const container = document.getElementById('container');
    const signUpButton = document.getElementById('signUp'); // Botón en el overlay
    const signInButton = document.getElementById('signIn'); // Botón en el overlay

    // Al hacer clic en "Crear Cuenta", añade la clase
    signUpButton.addEventListener('click', () => {
        container.classList.add('right-panel-active');
    });

    // Al hacer clic en "Iniciar Sesión", quita la clase
    signInButton.addEventListener('click', () => {
        container.classList.remove('right-panel-active');
    });

    // --- Controladores de Validación de Formularios ---
    const signInForm = document.getElementById('sign-in-form');
    const signUpForm = document.getElementById('sign-up-form');

    // Prevenir la recarga de la página para "Iniciar Sesión"
    signInForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita que la página se recargue
        alert('¡Validación de LOGIN exitosa! (No se recargó)');
    });

    // Prevenir la recarga de la página para "Crear Cuenta"
    signUpForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita que la página se recargue
        alert('¡Validación de REGISTRO exitosa! (No se recargó)');
    });

});