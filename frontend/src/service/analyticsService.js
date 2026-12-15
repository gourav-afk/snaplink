import api from "../config/axiosConfig.js";

export const getAllLinks = async () => {
    const response = await api.get("/api/dashboard/analytics/myurls");
    return response.data;
};

export const getTotalClicksAnalytics = async (
    startDate,
    endDate,
    signal
) => {

    const response = await api.get(
        "/api/dashboard/analytics/totalclicks",
        {
            params: { startDate, endDate },
            signal
        }
    );

    return response.data;
};

export const getLinkAnalytics = async (
    shortUrl,
    startDate,
    endDate
) => {

    const response = await api.get(
        `/api/dashboard/analytics/${encodeURIComponent(shortUrl)}`,
        {
            params: {
                startDate: startDate || undefined,
                endDate: endDate || undefined
            }
        }
    );

    return response.data;
};