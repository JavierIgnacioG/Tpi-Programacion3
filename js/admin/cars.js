//Autos
const loadCarsTable = async () => {
    try {
        const cars = await getCars();
        const tbody = document.getElementById('carsTableBody');
        tbody.innerHTML = '';
        
        cars.forEach(car => {
            const tr = document.createElement('tr');
            
            let estadoBadge = '';
            if (car.disponible === true || car.disponible === 'true') {
                estadoBadge = '<span class="badge badge-disponible">Disponible</span>';
            } else if (car.disponible === 'reparacion') {
                estadoBadge = '<span class="badge badge-reparacion">En Reparación</span>';
            } else if (car.disponible === 'alquilado') {
                estadoBadge = '<span class="badge badge-alquilado">Alquilado</span>';
            } else {
                estadoBadge = '<span class="badge badge-no-disponible">No Disponible</span>';
            }
            
            tr.innerHTML = `
                <td>${car.id}</td>
                <td>${car.marca}</td>
                <td>${car.modelo}</td>
                <td>$${car.precioDia}</td>
                <td>${estadoBadge}</td>
                <td>
                    <button onclick="editCar(${car.id})" class="btn-edit">Editar</button>
                    <button onclick="deleteCar(${car.id})" class="btn-delete">Eliminar</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error('Error al cargar autos:', error);
    }
};

//Mostrar para agregar auto
const showAddCarModal = () => {
    document.getElementById('carModalTitle').textContent = 'Agregar Auto';
    document.getElementById('carForm').reset();
    document.getElementById('carId').value = '';
    document.getElementById('carModal').classList.add('show');
};

const closeCarModal = () => {
    document.getElementById('carModal').classList.remove('show');
};

//Editar auto
window.editCar = async (id) => {
    try {
        const car = await getCarById(id);
        document.getElementById('carModalTitle').textContent = 'Editar Auto';
        document.getElementById('carId').value = car.id;
        document.getElementById('marca').value = car.marca;
        document.getElementById('modelo').value = car.modelo;
        document.getElementById('precioDia').value = car.precioDia;
        document.getElementById('imagen').value = car.imagen || '';
        document.getElementById('disponible').value = car.disponible;
        document.getElementById('carModal').classList.add('show');
    } catch (error) {
        console.error('Error al cargar auto:', error);
        alert('Error al cargar el auto');
    }
};

//Eliminar auto
window.deleteCar = async (id) => {
    if (confirm('¿Estás seguro de eliminar este auto?')) {
        try {
            await deleteCarApi(id);
            alert('Auto eliminado exitosamente');
            loadCarsTable();
            loadDashboard();
        } catch (error) {
            console.error('Error al eliminar auto:', error);
            alert('Error al eliminar el auto');
        }
    }
};

//Manejar formulario de auto
document.getElementById('carForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const id = document.getElementById('carId').value;
    const carData = {
        marca: document.getElementById('marca').value,
        modelo: document.getElementById('modelo').value,
        precioDia: parseFloat(document.getElementById('precioDia').value),
        imagen: document.getElementById('imagen').value || null,
        disponible: document.getElementById('disponible').value
    };
    
    try {
        if (id) {
            await updateCar(id, carData);
            alert('Auto actualizado exitosamente');
        } else {
            await createCar(carData);
            alert('Auto creado exitosamente');
        }
        closeCarModal();
        loadCarsTable();
        loadDashboard();
    } catch (error) {
        console.error('Error al guardar auto:', error);
        alert('Error al guardar el auto');
    }
});

window.loadCarsTable = loadCarsTable;
window.showAddCarModal = showAddCarModal;
window.closeCarModal = closeCarModal;