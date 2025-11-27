protectPage();

const currentUser = getCurrentUser();
document.getElementById('userName').textContent = `Hola, ${currentUser.nombre}`;

let allCars = [];

//Cargar autos
const loadCars = async () => {
    try {
        allCars = await getCars();
        displayCars(allCars);
    } catch (error) {
        console.error('Error al cargar autos:', error);
    }
};

//Mostrar autos
const displayCars = (cars) => {
    const grid = document.getElementById('carsGrid');
    
    if (cars.length === 0) {
        grid.innerHTML = `
            <div class="empty-message" style="grid-column: 1/-1;">
                <h3>No se encontraron autos</h3>
                <p>Intenta con otra búsqueda</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = '';
    
    cars.forEach(car => {
        const isAvailable = car.disponible === true || car.disponible === 'true';
        
        const card = document.createElement('div');
        card.className = 'car-card';
        
        //Imagen del auto
        const imageUrl = car.imagen || `https://via.placeholder.com/300x200/667eea/ffffff?text=${car.marca}+${car.modelo}`;
        
        let statusHtml = '';
        let buttonsHtml = '';
        
        if (isAvailable) {
            statusHtml = '<div class="car-status status-disponible">✓ Disponible</div>';
            buttonsHtml = `
                <button onclick="openDetalleModal(${car.id})" class="btn-ver-mas">Ver más información</button>
                <button onclick="openReservarModal(${car.id})" class="btn-reservar">Alquilar Ahora</button>
            `;
        } else if (car.disponible === 'alquilado') {
            statusHtml = '<div class="car-status status-no-disponible">✗ Alquilado</div>';
            buttonsHtml = `
                <button onclick="openDetalleModal(${car.id})" class="btn-ver-mas">Ver más información</button>
                <button class="btn-reservar" disabled>No Disponible</button>
            `;
        } else if (car.disponible === 'reparacion') {
            statusHtml = '<div class="car-status status-no-disponible">⚠ En Reparación</div>';
            buttonsHtml = `
                <button onclick="openDetalleModal(${car.id})" class="btn-ver-mas">Ver más información</button>
                <button class="btn-reservar" disabled>En Reparación</button>
            `;
        } else {
            statusHtml = '<div class="car-status status-no-disponible">✗ No Disponible</div>';
            buttonsHtml = `
                <button onclick="openDetalleModal(${car.id})" class="btn-ver-mas">Ver más información</button>
                <button class="btn-reservar" disabled>No Disponible</button>
            `;
        }
        
        card.innerHTML = `
            <img src="${imageUrl}" alt="${car.marca} ${car.modelo}" class="car-image">
            <div class="car-card-body">
                <h3 class="car-name">${car.marca} ${car.modelo}</h3>
                <div class="car-price">$${car.precioDia}/día</div>
                ${statusHtml}
                ${buttonsHtml}
            </div>
        `;
        
        grid.appendChild(card);
    });
};

//Abrir detalles
window.openDetalleModal = async (carId) => {
    try {
        const car = await getCarById(carId);
        const isAvailable = car.disponible === true || car.disponible === 'true';
        
        const imageUrl = car.imagen || `https://via.placeholder.com/400x300/667eea/ffffff?text=${car.marca}+${car.modelo}`;
        
        let statusBadge = '';
        let actionButton = '';
        
        if (isAvailable) {
            statusBadge = '<span class="badge badge-disponible" style="font-size: 1rem; padding: 8px 16px;">✓ Disponible</span>';
            actionButton = `<button onclick="closeDetalleModal(); openReservarModal(${car.id})" class="btn-reservar" style="margin-top: 20px;">Alquilar Este Auto</button>`;
        } else if (car.disponible === 'alquilado') {
            statusBadge = '<span class="badge badge-alquilado" style="font-size: 1rem; padding: 8px 16px;">✗ Alquilado</span>';
        } else if (car.disponible === 'reparacion') {
            statusBadge = '<span class="badge badge-reparacion" style="font-size: 1rem; padding: 8px 16px;">⚠ En Reparación</span>';
        } else {
            statusBadge = '<span class="badge badge-no-disponible" style="font-size: 1rem; padding: 8px 16px;">✗ No Disponible</span>';
        }
        
        document.getElementById('detalleContent').innerHTML = `
            <div>
                <img src="${imageUrl}" alt="${car.marca} ${car.modelo}" class="detalle-image">
            </div>
            <div class="detalle-info">
                <h2>${car.marca} ${car.modelo}</h2>
                ${statusBadge}
                <div class="detalle-price">$${car.precioDia} <span style="font-size: 1.2rem; color: #7f8c8d;">por día</span></div>
                
                <p class="detalle-description">
                    ${car.descripcion || 'Vehículo en excelente estado, ideal para viajes y traslados. Amplio espacio interior y gran comodidad para todos los pasajeros.'}
                </p>
                
                <div class="detalle-specs">
                    <h3>Especificaciones</h3>
                    <div class="spec-item">
                        <span class="spec-label">Marca</span>
                        <span class="spec-value">${car.marca}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">Modelo</span>
                        <span class="spec-value">${car.modelo}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">Precio por día</span>
                        <span class="spec-value">${car.precioDia}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">Año</span>
                        <span class="spec-value">${car.anio || '2023'}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">Transmisión</span>
                        <span class="spec-value">${car.transmision || 'Automática'}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">Combustible</span>
                        <span class="spec-value">${car.combustible || 'Nafta'}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">Pasajeros</span>
                        <span class="spec-value">${car.pasajeros || '5'}</span>
                    </div>
                </div>
                
                ${actionButton}
            </div>
        `;
        
        document.getElementById('detalleModal').classList.add('show');
    } catch (error) {
        console.error('Error al cargar detalles:', error);
        alert('Error al cargar los detalles del auto');
    }
};

// Cerrar detalles
window.closeDetalleModal = () => {
    document.getElementById('detalleModal').classList.remove('show');
};

//Buscar autos
window.searchCars = () => {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (!searchTerm) {
        displayCars(allCars);
        return;
    }
    
    const filteredCars = allCars.filter(car => 
        car.marca.toLowerCase().includes(searchTerm) ||
        car.modelo.toLowerCase().includes(searchTerm)
    );
    
    displayCars(filteredCars);
};

//Limpiar búsqueda
window.clearSearch = () => {
    document.getElementById('searchInput').value = '';
    displayCars(allCars);
};

document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchCars();
    }
});

window.loadCars = loadCars;

loadCars();