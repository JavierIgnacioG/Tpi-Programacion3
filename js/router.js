export function Router() {
    let hash = location.hash;
    
    //hash por defecto
    if (!hash || hash === '#' || hash === '') {
        const user = getCurrentUser();
        if (user) {
            hash = user.role === 'admin' ? '#/dashboard' : '#/buscar';
        } else {
            hash = '#/buscar';
        }
        location.hash = hash;
        return;
    }
    
    //Cambiar menú activo
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => item.classList.remove('active'));
    
    const activeLink = document.querySelector(`a[href="${hash}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    //Ocultar todas las secciones
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.remove('active'));
    
    //Mostrar la sección según el hash
    if (hash === '#/dashboard') {
        document.getElementById('dashboard').classList.add('active');
        if (typeof loadDashboard === 'function') {
            loadDashboard();
        }
    } else if (hash === '#/cars') {
        document.getElementById('cars').classList.add('active');
        if (typeof loadCarsTable === 'function') {
            loadCarsTable();
        }
    } else if (hash === '#/rentals') {
        document.getElementById('rentals').classList.add('active');
        if (typeof loadRentalsTable === 'function') {
            loadRentalsTable();
        }
    } else if (hash === '#/users') {
        document.getElementById('users').classList.add('active');
        if (typeof loadUsersTable === 'function') {
            loadUsersTable();
        }
    } else if (hash === '#/buscar') {
        document.getElementById('buscar').classList.add('active');
        if (typeof loadCars === 'function') {
            loadCars();
        }
    } else if (hash === '#/reservas') {
        document.getElementById('reservas').classList.add('active');
        if (typeof loadMyReservations === 'function') {
            loadMyReservations();
        }
    }
    
    console.log('Hash actual:', hash);
}

// Inicializar router cuando carga la página
window.addEventListener('load', Router);

// Escuchar cambios en el hash
window.addEventListener('hashchange', Router);