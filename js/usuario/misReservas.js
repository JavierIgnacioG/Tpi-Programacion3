const loadMyReservations = async () => {
    try {
        const [rentals, cars] = await Promise.all([
            getRentals(),
            getCars()
        ]);
        
        //Reservas del usuario
        const myRentals = rentals.filter(r => r.userId == currentUser.id);
        
        const container = document.getElementById('reservasList');
        
        if (myRentals.length === 0) {
            container.innerHTML = `
                <div class="empty-message">
                    <h3>No tienes reservas</h3>
                    <p>¡Empieza a explorar nuestros autos disponibles!</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = '';
        
        //Ordenar por fecha de creación
        myRentals.sort((a, b) => b.id - a.id);
        
        myRentals.forEach(rental => {
            const car = cars.find(c => c.id == rental.carId) || { marca: 'Auto', modelo: 'desconocido' };
            
            const card = document.createElement('div');
            card.className = 'reserva-card';
            
            let estadoBadge = '';
            let actionButtons = '';
            
            switch(rental.estado) {
                case 'pendiente':
                    estadoBadge = '<span class="badge badge-pendiente">Pendiente</span>';
                    actionButtons = `<button onclick="cancelReservation(${rental.id})" class="btn-cancel-reservation">Cancelar</button>`;
                    break;
                case 'activo':
                    estadoBadge = '<span class="badge badge-activo">Activo</span>';
                    actionButtons = '<button class="btn-cancel-reservation" disabled>En curso</button>';
                    break;
                case 'completado':
                    estadoBadge = '<span class="badge badge-completado">Completado</span>';
                    actionButtons = '';
                    break;
                case 'cancelado':
                    estadoBadge = '<span class="badge badge-cancelado">Cancelado</span>';
                    actionButtons = '';
                    break;
                default:
                    estadoBadge = '<span class="badge badge-pendiente">Pendiente</span>';
                    actionButtons = `<button onclick="cancelReservation(${rental.id})" class="btn-cancel-reservation">Cancelar</button>`;
            }
            
            card.innerHTML = `
                <div class="reserva-info">
                    <h3>${car.marca} ${car.modelo}</h3>
                    <p>Reserva #${rental.id}</p>
                    ${estadoBadge}
                </div>
                <div class="reserva-dates">
                    <h4>Fechas</h4>
                    <p><strong>Inicio:</strong> ${formatDate(rental.fechaInicio)}</p>
                    <p><strong>Fin:</strong> ${formatDate(rental.fechaFin)}</p>
                </div>
                <div class="reserva-total">
                    <h4>Total Pagado</h4>
                    <p style="font-size: 1.5rem; color: #27ae60;">$${rental.total}</p>
                </div>
                <div class="reserva-actions">
                    ${actionButtons}
                </div>
            `;
            
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Error al cargar reservas:', error);
        document.getElementById('reservasList').innerHTML = `
            <div class="empty-message">
                <h3>Error al cargar reservas</h3>
                <p>Por favor intenta nuevamente</p>
            </div>
        `;
    }
};

//Cancelar reserva
window.cancelReservation = async (rentalId) => {
    if (!confirm('¿Estás seguro de cancelar esta reserva?')) {
        return;
    }
    
    try {
        const rental = await getRentalById(rentalId);
        
        await updateRental(rentalId, { ...rental, estado: 'cancelado' });
        
        //Liberar el auto
        const car = await getCarById(rental.carId);
        await updateCar(rental.carId, { ...car, disponible: true });
        
        alert('Reserva cancelada exitosamente');
        loadMyReservations();
        loadCars();
    } catch (error) {
        console.error('Error al cancelar reserva:', error);
        alert('Error al cancelar la reserva');
    }
};

//reiniciar fecha
const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-AR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

window.loadMyReservations = loadMyReservations;