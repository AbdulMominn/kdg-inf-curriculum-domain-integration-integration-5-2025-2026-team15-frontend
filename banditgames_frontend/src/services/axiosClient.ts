import axios from "axios";
import {keycloak} from "../context/SecurityContextProvider";

const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
});


axiosClient.interceptors.request.use((config) => {
    if (keycloak?.token) {
        config.headers.Authorization = `Bearer ${keycloak.token}`;
    }
    return config;
});

export default axiosClient;

// now here every request gets a token automatically