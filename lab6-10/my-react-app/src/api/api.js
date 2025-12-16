import axios from 'axios';

// Mock data to simulate backend response
const MOCK_GEMS = [
    {
        id: 1,
        name: 'Смарагд',
        description: 'Різновид мінералу берилу, пофарбований оксидом хрому або оксидом ванадію в густий трав\'янисто-зелений колір.',
        carats: 2.5,
        price: 3500,
        cut: 'Octagon',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Emerald-209156.jpg/1200px-Emerald-209156.jpg'
    },
    {
        id: 2,
        name: 'Рубін',
        description: 'Червоний корунд, один з найдорожчих ювелірних каменів. За твердістю поступається лише алмазу.',
        carats: 1.8,
        price: 5200,
        cut: 'Oval',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Rubin_as_a_crystal_and_a_gemstone.jpg/1920px-Rubin_as_a_crystal_and_a_gemstone.jpg'
    },
    {
        id: 3,
        name: 'Сапфір',
        description: 'Коштовний камінь синього кольору, один з різновидів мінералу корунду. Часто використовується в ювелірних виробах.',
        carats: 3.1,
        price: 4100,
        cut: 'Round',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Sapphire-171887.jpg/1200px-Sapphire-171887.jpg'
    },
    {
        id: 4,
        name: 'Алмаз',
        description: 'Найтвердіший за шкалою Мооса мінерал класу самородних неметалів. Безбарвний або жовтуватий.',
        carats: 1.0,
        price: 15000,
        cut: 'Brilliant',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Rough_diamond.jpg/1200px-Rough_diamond.jpg'
    },
    {
        id: 5,
        name: 'Аметист',
        description: 'Синій, синювато-рожевий або червонувато-фіолетовий різновид кварцу.',
        carats: 1.5,
        price: 1200,
        cut: 'Cushion',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Amethyst.jpg/1200px-Amethyst.jpg'
    },
    {
        id: 6,
        name: 'Топаз',
        description: 'Напівдорогоцінний камінь, мінерал з групи острівних силікатів алюмінію.',
        carats: 2.2,
        price: 2500,
        cut: 'Pear',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Topaz_in_Matrix.jpg/1200px-Topaz_in_Matrix.jpg'
    }
];

const API_URL = 'http://localhost:5000/api';

export const fetchGems = async (filters = {}) => {
    try {
        const params = {};
        if (filters.search) params.search = filters.search;
        if (filters.type) params.type = filters.type;
        if (filters.sortBy) params.sortBy = filters.sortBy;

        const response = await axios.get(`${API_URL}/gems`, { params });
        return response.data;
    } catch (error) {
        console.error("Error fetching gems:", error);
        throw error;
    }
};

export const fetchGemById = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/gems/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching gem by id:", error);
        throw error;
    }
};

export const deleteGem = async (id) => {
    try {
        await axios.delete(`${API_URL}/gems/${id}`);
    } catch (error) {
        console.error("Error deleting gem:", error);
        throw error;
    }
};

export const createGem = async (formData) => {
    try {
        const response = await axios.post(`${API_URL}/gems`, formData);
        return response.data;
    } catch (error) {
        console.error("Error creating gem:", error);
        throw error;
    }
};

export const updateGem = async (id, formData) => {
    try {
        const response = await axios.put(`${API_URL}/gems/${id}`, formData);
        return response.data;
    } catch (error) {
        console.error("Error updating gem:", error);
        throw error;
    }
};

export const fetchCart = async () => {
    try {
        const response = await axios.get(`${API_URL}/cart`);
        return response.data;
    } catch (error) {
        console.error("Error fetching cart:", error);
        throw error;
    }
};

export const addToCartApi = async (item) => {
    try {
        const response = await axios.post(`${API_URL}/cart`, item);
        return response.data;
    } catch (error) {
        console.error("Error adding to cart:", error);
        throw error;
    }
};

export const removeFromCartApi = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}/cart/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error removing from cart:", error);
        throw error;
    }
};

export const clearCartApi = async () => {
    try {
        const response = await axios.delete(`${API_URL}/cart`);
        return response.data;
    } catch (error) {
        console.error("Error clearing cart:", error);
        throw error;
    }
};
