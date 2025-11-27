//Guardar usuario en sessionStorage
const saveUserSession = (user) => {
    sessionStorage.setItem('currentUser', JSON.stringify(user));
};

//Obtener usuario actual
const getCurrentUser = () => {
    const user = sessionStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
};

//Cerrar sesión
const logout = () => {
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
};

//Verificar si está logueado
const isLoggedIn = () => {
    return getCurrentUser() !== null;
};

//Verificar si es admin
const isAdmin = () => {
    const user = getCurrentUser();
    return user && user.role === 'admin';
};

//Proteger página
const protectPage = (requiredRole = null) => {
    const user = getCurrentUser();
    
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    
    if (requiredRole && user.role !== requiredRole) {
        alert('No tienes permisos para acceder a esta página');
        window.location.href = user.role === 'admin' ? 'admin.html' : 'usuario.html';
        return false;
    }
    
    return true;
};

//Login
const login = async (email, password) => {
    try {
        const users = await getUsers();
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            saveUserSession(user);
            //Redirigir según el rol
            if (user.role === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'usuario.html';
            }
            return { success: true, user };
        } else {
            return { success: false, message: 'Email o contraseña incorrectos' };
        }
    } catch (error) {
        console.error('Error en login:', error);
        return { success: false, message: 'Error al iniciar sesión' };
    }
};

// Registro
const register = async (nombre, email, password) => {
    try {
        //Verificar si el email ya existe
        const users = await getUsers();
        const existingUser = users.find(u => u.email === email);
        
        if (existingUser) {
            return { success: false, message: 'El email ya está registrado' };
        }
        
        //Crear nuevo usuario con rol 'usuario'
        const newUser = await createUser({
            nombre,
            email,
            password,
            role: 'usuario'
        });
        
        return { success: true, user: newUser };
    } catch (error) {
        console.error('Error en registro:', error);
        return { success: false, message: 'Error al registrar usuario' };
    }
};