const API_URL = 'http://localhost:3000/api';

const api = {
    async request(endpoint, options = {}) {
        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Ошибка запроса');
        }

        return data;
    },

    getBoats() {
        return this.request('/boats');
    },

    register(user) {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(user)
        });
    },

    login(user) {
        return this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify(user)
        });
    },

    createOrder(order, token) {
        return this.request('/orders', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(order)
        });
    }
};
