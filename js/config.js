//MockAPI
const API_CONFIG = {
    BASE_URL_1: 'https://6923d9d83ad095fb8471bfb2.mockapi.io',
    BASE_URL_2: 'https://6923e35a3ad095fb8471e7ab.mockapi.io',
    ENDPOINTS: {
        USERS: '/users',
        CARS: '/cars',
        RENTALS: '/rentals'
    }
};

//Función para obtener la URL completa
const getApiUrl = (endpoint) => {
    if (endpoint === API_CONFIG.ENDPOINTS.RENTALS) {
        return API_CONFIG.BASE_URL_2 + endpoint;
    }
    return API_CONFIG.BASE_URL_1 + endpoint;
};

window.API_CONFIG = API_CONFIG;
window.getApiUrl = getApiUrl;