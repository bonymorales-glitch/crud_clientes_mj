import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || 'HTTP://localhost:5173/';

export const http = axios.create({
    baseURL: BASE_URL,
    headers: {'Content-type': 'application/json'},
    withCredentials: false,
})

http.interceptors.response.use(
    (res)=> res,
    (err)=>{
        console.error('[HTTP ERROR]', err?.response?.data ?? err.message);
        return Promise.reject(err);
    }
);