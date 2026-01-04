import axios from "axios";

const chatbotAxiosClient = axios.create({
    baseURL: "http://localhost:8001", // chatbot backend
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: false, // VERY IMPORTANT
});

export default chatbotAxiosClient;
