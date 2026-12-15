import api from "../config/axiosConfig.js";

export const createShortLink = async (data) => {
    const response = await api.post(
        "/api/dashboard/shorten",
        data
    );

    return response.data;
};

export const updateShortLink = async (shortUrl, originalUrl) => {
    const response = await api.patch(
        `/api/dashboard/${encodeURIComponent(shortUrl)}`,
        { originalUrl }
    );

    return response.data;
};

export const deleteShortLink = async (shortUrl) => {
    await api.delete(
        `/api/dashboard/${encodeURIComponent(shortUrl)}`
    );
};