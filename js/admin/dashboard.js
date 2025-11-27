let rentalsChart = null;

protectPage('admin');

const currentUser = getCurrentUser();
document.getElementById('userName').textContent = `Hola, ${currentUser.nombre}`;

//Dashboard
const loadDashboard = async () => {
    try {
        const [cars, rentals, users] = await Promise.all([
            getCars(),
            getRentals(),
            getUsers()
        ]);
        
        //Actualizar estadísticas
        document.getElementById('totalCars').textContent = cars.length;
        document.getElementById('availableCars').textContent = cars.filter(c => c.disponible === true || c.disponible === 'true').length;
        document.getElementById('totalRentals').textContent = rentals.length;
        document.getElementById('totalUsers').textContent = users.length;
        
        //Actualizar gráfico
        updateRentalsChart(rentals);
    } catch (error) {
        console.error('Error al cargar dashboard:', error);
    }
};

//Actualizar gráfico de alquileres
const updateRentalsChart = (rentals) => {
    const estados = ['pendiente', 'activo', 'completado', 'cancelado'];
    const counts = estados.map(estado => 
        rentals.filter(r => r.estado === estado).length
    );
    
    const ctx = document.getElementById('rentalsChart').getContext('2d');
    
    //Destruir gráfico anterior si existe
    if (rentalsChart) {
        rentalsChart.destroy();
    }
    
    rentalsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Pendiente', 'Activo', 'Completado', 'Cancelado'],
            datasets: [{
                label: 'Cantidad de Alquileres',
                data: counts,
                backgroundColor: [
                    '#ffc107',
                    '#17a2b8',
                    '#28a745',
                    '#dc3545'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
};
window.loadDashboard = loadDashboard;
loadDashboard();