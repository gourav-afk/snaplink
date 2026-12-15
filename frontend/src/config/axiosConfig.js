import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 10000
});

// Request Interceptor
api.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Response Interceptor
api.interceptors.response.use(

    (response) => {
        return response;
    },

    (error) => {

        const status = error.response?.status;
        const url = error.config?.url;

        if (status === 401 &&
            url?.startsWith("/api/dashboard/")) {

            localStorage.removeItem("token");

            if (window.location.pathname !== "/login") {
                window.location.replace("/login");
            }
        }

        return Promise.reject(error);
    }
);

export default api;