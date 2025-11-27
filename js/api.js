//Hacer peticiones
const fetchAPI = async (url, options = {}) => {
    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error en fetchAPI:', error);
        throw error;
    }
};

//USERS
const getUsers = async () => {
    const url = getApiUrl(API_CONFIG.ENDPOINTS.USERS);
    return await fetchAPI(url);
};

const getUserById = async (id) => {
    const url = getApiUrl(API_CONFIG.ENDPOINTS.USERS) + `/${id}`;
    return await fetchAPI(url);
};

const createUser = async (userData) => {
    const url = getApiUrl(API_CONFIG.ENDPOINTS.USERS);
    return await fetchAPI(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    });
};

const updateUser = async (id, userData) => {
    const url = getApiUrl(API_CONFIG.ENDPOINTS.USERS) + `/${id}`;
    return await fetchAPI(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    });
};

const deleteUser = async (id) => {
    const url = getApiUrl(API_CONFIG.ENDPOINTS.USERS) + `/${id}`;
    return await fetchAPI(url, { method: 'DELETE' });
};

//CARS
const getCars = async () => {
    const url = getApiUrl(API_CONFIG.ENDPOINTS.CARS);
    return await fetchAPI(url);
};

const getCarById = async (id) => {
    const url = getApiUrl(API_CONFIG.ENDPOINTS.CARS) + `/${id}`;
    return await fetchAPI(url);
};

const createCar = async (carData) => {
    const url = getApiUrl(API_CONFIG.ENDPOINTS.CARS);
    return await fetchAPI(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(carData)
    });
};

const updateCar = async (id, carData) => {
    const url = getApiUrl(API_CONFIG.ENDPOINTS.CARS) + `/${id}`;
    return await fetchAPI(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(carData)
    });
};

const deleteCarApi = async (id) => {
    const url = getApiUrl(API_CONFIG.ENDPOINTS.CARS) + `/${id}`;
    return await fetchAPI(url, { method: 'DELETE' });
};

//RENTALS 
const getRentals = async () => {
    const url = getApiUrl(API_CONFIG.ENDPOINTS.RENTALS);
    return await fetchAPI(url);
};

const getRentalById = async (id) => {
    const url = getApiUrl(API_CONFIG.ENDPOINTS.RENTALS) + `/${id}`;
    return await fetchAPI(url);
};

const createRental = async (rentalData) => {
    const url = getApiUrl(API_CONFIG.ENDPOINTS.RENTALS);
    return await fetchAPI(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rentalData)
    });
};

const updateRental = async (id, rentalData) => {
    const url = getApiUrl(API_CONFIG.ENDPOINTS.RENTALS) + `/${id}`;
    return await fetchAPI(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rentalData)
    });
};

const deleteRentalApi = async (id) => {
    const url = getApiUrl(API_CONFIG.ENDPOINTS.RENTALS) + `/${id}`;
    return await fetchAPI(url, { method: 'DELETE' });
};