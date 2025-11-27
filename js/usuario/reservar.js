window.openReservarModal = async (carId) => {
    try {
        const car = await getCarById(carId);
        
        //Llenar detalles del auto
        document.getElementById('carDetails').innerHTML = `
            <h3>${car.marca} ${car.modelo}</h3>
            <p><strong>Precio por día:</strong> $${car.precioDia}</p>
        `;
        
        //Guardar ID y precio del auto
        document.getElementById('selectedCarId').value = car.id;
        document.getElementById('selectedCarPrice').value = car.precioDia;
        
        //Resetear formulario
        document.getElementById('reservarForm').reset();
        document.getElementById('selectedCarId').value = car.id;
        document.getElementById('selectedCarPrice').value = car.precioDia;
        document.getElementById('totalAmount').textContent = '0';
        document.getElementById('daysCount').textContent = '';
        
        //Fecha mínima
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('fechaInicio').min = today;
        document.getElementById('fechaFin').min = today;
        
        //Mostrar
        document.getElementById('reservarModal').classList.add('show');
    } catch (error) {
        console.error('Error al abrir modal:', error);
        alert('Error al cargar información del auto');
    }
};

//Cerrar
window.closeReservarModal = () => {
    document.getElementById('reservarModal').classList.remove('show');
};

//Calcular total
const calculateTotal = () => {
    const fechaInicio = document.getElementById('fechaInicio').value;
    const fechaFin = document.getElementById('fechaFin').value;
    const precioDia = parseFloat(document.getElementById('selectedCarPrice').value);
    
    if (fechaInicio && fechaFin) {
        const inicio = new Date(fechaInicio);
        const fin = new Date(fechaFin);
        
        //Validar la fecha
        if (fin <= inicio) {
            document.getElementById('totalAmount').textContent = '0';
            document.getElementById('daysCount').textContent = 'La fecha de fin debe ser posterior a la de inicio';
            return;
        }
        
        //Calcular días
        const diffTime = Math.abs(fin - inicio);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        //Calcular total
        const total = diffDays * precioDia;
        
        document.getElementById('totalAmount').textContent = total.toFixed(2);
        document.getElementById('daysCount').textContent = `${diffDays} día${diffDays > 1 ? 's' : ''}`;
    }
};

//Cambios en la fecha
document.getElementById('fechaInicio').addEventListener('change', calculateTotal);
document.getElementById('fechaFin').addEventListener('change', calculateTotal);


document.getElementById('fechaInicio').addEventListener('change', (e) => {
    const fechaInicio = e.target.value;
    if (fechaInicio) {
        const minFechaFin = new Date(fechaInicio);
        minFechaFin.setDate(minFechaFin.getDate() + 1);
        document.getElementById('fechaFin').min = minFechaFin.toISOString().split('T')[0];
    }
});

//Manejo de Formulario de reserva
document.getElementById('reservarForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const carId = document.getElementById('selectedCarId').value;
    const fechaInicio = document.getElementById('fechaInicio').value;
    const fechaFin = document.getElementById('fechaFin').value;
    const total = parseFloat(document.getElementById('totalAmount').textContent);
    const submitBtn = e.target.querySelector('button[type="submit"]');
    
    if (total <= 0) {
        alert('Por favor selecciona fechas válidas');
        return;
    }
    
    //Deshabilitar botón
    submitBtn.disabled = true;
    submitBtn.textContent = 'Procesando...';
    
    try {
        console.log('Iniciando reserva para auto ID:', carId);
        
        //Verificar si el auto esta disponible
        const car = await getCarById(carId);
        console.log('Auto obtenido:', car);
        
        if (car.disponible !== true && car.disponible !== 'true') {
            alert('Este auto ya no está disponible');
            closeReservarModal();
            loadCars();
            return;
        }
        
        //Crear reserva
        const rentalData = {
            userId: currentUser.id,
            carId: carId,
            fechaInicio: fechaInicio,
            fechaFin: fechaFin,
            total: total,
            estado: 'pendiente'
        };
        
        console.log('Creando reserva con datos:', rentalData);
        const newRental = await createRental(rentalData);
        console.log('Reserva creada:', newRental);
        
        //Actualizar autos disponibles
        console.log('Actualizando disponibilidad del auto...');
        await updateCar(carId, { ...car, disponible: 'alquilado' });
        console.log('Auto actualizado a alquilado');
        
        alert('¡Reserva realizada exitosamente!');
        closeReservarModal();
        
        //Recargar lista de autos
        console.log('Recargando la lista de autos...');
        await loadCars();
        console.log('Lista de autos actualizada');
    } catch (error) {
        console.error('Error al crear una reserva:', error);
        alert('Error al cargar la reserva: ' + error.message);
    } finally {
        // Reactivar botón siempre
        submitBtn.disabled = false;
        submitBtn.textContent = 'Confirmar Reserva';
        console.log('Proceso completado');
    }
});

