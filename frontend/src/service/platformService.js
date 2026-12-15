import axios from "axios";
import api from "../config/axiosConfig.js";

export const getPlatformStats = async (signal) => {

    const response = await axios.get(
        "/api/public/stats",
        {
            baseURL: api.defaults.baseURL,
            timeout: 10000,
            signal
        }
    );

    return response.data;
};