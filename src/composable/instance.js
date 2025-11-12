import axios from "axios";
import { ref } from "vue";
const token = ref("");
const instance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "multipart/form-data",
        "Accept": "application/json",
        "Authorization": `Bearer ${token}`
    }
});

// Interceptor untuk menyisipkan token di setiap request
instance.interceptors.request.use((config) => {
    token.value = sessionStorage.getItem("token");
    if (token.value) {
        config.headers.Authorization = `Bearer ${token.value}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});


export default instance;