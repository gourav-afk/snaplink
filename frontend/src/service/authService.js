import api from '../config/axiosConfig.js'

export const registerUser = async(data) => {
    const response = await api.post("/api/auth/register", data);
    return response.data;
}

export const loginUser = async (data) => {
    const response = await api.post("/api/auth/login", data);

    return response.data;
};



