//Reservas
const loadRentalsTable = async () => {
    try {
        const [rentals, users, cars] = await Promise.all([
            getRentals(),
            getUsers(),
            getCars()
        ]);
        
        const tbody = document.getElementById('rentalsTableBody');
        tbody.innerHTML = '';
        
        rentals.forEach(rental => {
            const user = users.find(u => u.id == rental.userId) || { nombre: 'Usuario desconocido' };
            const car = cars.find(c => c.id == rental.carId) || { marca: 'Auto', modelo: 'desconocido' };
            
            const tr = document.createElement('tr');
            
            let estadoBadge = '';
            switch(rental.estado) {
                case 'pendiente':
                    estadoBadge = '<span class="badge badge-pendiente">Pendiente</span>';
                    break;
                case 'activo':
                    estadoBadge = '<span class="badge badge-activo">Activo</span>';
                    break;
                case 'completado':
                    estadoBadge = '<span class="badge badge-completado">Completado</span>';
                    break;
                case 'cancelado':
                    estadoBadge = '<span class="badge badge-cancelado">Cancelado</span>';
                    break;
                default:
                    estadoBadge = '<span class="badge badge-pendiente">Pendiente</span>';
            }
            
            tr.innerHTML = `
                <td>${rental.id}</td>
                <td>${user.nombre}</td>
                <td>${car.marca} ${car.modelo}</td>
                <td>${formatDate(rental.fechaInicio)}</td>
                <td>${formatDate(rental.fechaFin)}</td>
                <td>$${rental.total}</td>
                <td>${estadoBadge}</td>
                <td>
                    <select onchange="changeRentalStatus(${rental.id}, this.value)" class="status-select">
                        <option value="">Cambiar estado...</option>
                        <option value="pendiente" ${rental.estado === 'pendiente' ? 'selected' : ''}>Pendiente</option>
                        <option value="activo" ${rental.estado === 'activo' ? 'selected' : ''}>Activo</option>
                        <option value="completado" ${rental.estado === 'completado' ? 'selected' : ''}>Completado</option>
                        <option value="cancelado" ${rental.estado === 'cancelado' ? 'selected' : ''}>Cancelado</option>
                    </select>
                    <button onclick="deleteRental(${rental.id})" class="btn-delete">Eliminar</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error('Error al cargar reservas:', error);
    }
};

//Cambiar estado de reserva
window.changeRentalStatus = async (rentalId, newStatus) => {
    if (!newStatus) return;
    
    try {
        const rental = await getRentalById(rentalId);
        await updateRental(rentalId, { ...rental, estado: newStatus });
        
        if (newStatus === 'completado' || newStatus === 'cancelado') {
            const car = await getCarById(rental.carId);
            await updateCar(rental.carId, { ...car, disponible: true });
        } else if (newStatus === 'activo') {
            const car = await getCarById(rental.carId);
            await updateCar(rental.carId, { ...car, disponible: 'alquilado' });
        }
        
        alert('Estado actualizado exitosamente');
        loadRentalsTable();
        loadDashboard();
        loadCarsTable();
    } catch (error) {
        console.error('Error al cambiar estado:', error);
        alert('Error al cambiar el estado');
    }
};

//Eliminar reserva
window.deleteRental = async (id) => {
    if (confirm('¿Estás seguro de eliminar esta reserva?')) {
        try {
            const rental = await getRentalById(id);
        
            if (rental.estado === 'activo') {
                const car = await getCarById(rental.carId);
                await updateCar(rental.carId, { ...car, disponible: true });
            }
            
            await deleteRentalApi(id);
            alert('Reserva eliminada exitosamente');
            loadRentalsTable();
            loadDashboard();
        } catch (error) {
            console.error('Error al eliminar reserva:', error);
            alert('Error al eliminar la reserva');
        }
    }
};

//Reiniciar fecha
const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-AR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
};

window.loadRentalsTable = loadRentalsTable;