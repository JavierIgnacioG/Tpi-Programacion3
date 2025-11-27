const loadUsersTable = async () => {
    try {
        const users = await getUsers();
        const tbody = document.getElementById('usersTableBody');
        tbody.innerHTML = '';
        
        users.forEach(user => {
            const tr = document.createElement('tr');
            
            const roleBadge = user.role === 'admin' 
                ? '<span class="badge badge-alquilado">Admin</span>'
                : '<span class="badge badge-disponible">Usuario</span>';
            
            tr.innerHTML = `
                <td>${user.id}</td>
                <td>${user.nombre}</td>
                <td>${user.email}</td>
                <td>${roleBadge}</td>
                <td>
                    <button onclick="editUser(${user.id})" class="btn-edit">Editar</button>
                    <button onclick="deleteUserAdmin(${user.id})" class="btn-delete">Eliminar</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error('Error al cargar usuarios:', error);
    }
};

//Mostrar para agregar usuario
const showAddUserModal = () => {
    document.getElementById('userModalTitle').textContent = 'Agregar Usuario';
    document.getElementById('userForm').reset();
    document.getElementById('userId').value = '';
    document.getElementById('userModal').classList.add('show');
};

const closeUserModal = () => {
    document.getElementById('userModal').classList.remove('show');
};

//Editar usuario
window.editUser = async (id) => {
    try {
        const user = await getUserById(id);
        document.getElementById('userModalTitle').textContent = 'Editar Usuario';
        document.getElementById('userId').value = user.id;
        document.getElementById('userNombre').value = user.nombre;
        document.getElementById('userEmail').value = user.email;
        document.getElementById('userPassword').value = user.password;
        document.getElementById('userRole').value = user.role;
        document.getElementById('userModal').classList.add('show');
    } catch (error) {
        console.error('Error al cargar usuario:', error);
        alert('Error al cargar el usuario');
    }
};

//Eliminar usuario
window.deleteUserAdmin = async (id) => {
    const currentUser = getCurrentUser();
    if (currentUser.id == id) {
        alert('No puedes eliminar tu propia cuenta');
        return;
    }
    
    if (confirm('¿Estás seguro de eliminar este usuario?')) {
        try {
            await deleteUser(id);
            alert('Usuario eliminado exitosamente');
            loadUsersTable();
            loadDashboard();
        } catch (error) {
            console.error('Error al eliminar usuario:', error);
            alert('Error al eliminar el usuario');
        }
    }
};

//Manejar formulario de usuario
document.getElementById('userForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const id = document.getElementById('userId').value;
    const userData = {
        nombre: document.getElementById('userNombre').value,
        email: document.getElementById('userEmail').value,
        password: document.getElementById('userPassword').value,
        role: document.getElementById('userRole').value
    };
    
    try {
        const users = await getUsers();
        const existingUser = users.find(u => u.email === userData.email && u.id != id);
        
        if (existingUser) {
            alert('El email ya está registrado');
            return;
        }
        
        if (id) {
            await updateUser(id, userData);
            alert('Usuario actualizado exitosamente');
        } else {
            await createUser(userData);
            alert('Usuario creado exitosamente');
        }
        closeUserModal();
        loadUsersTable();
        loadDashboard();
    } catch (error) {
        console.error('Error al guardar usuario:', error);
        alert('Error al guardar el usuario');
    }
});

window.loadUsersTable = loadUsersTable;
window.showAddUserModal = showAddUserModal;
window.closeUserModal = closeUserModal;