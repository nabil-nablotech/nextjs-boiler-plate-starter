import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import { env } from "next-runtime-env";


interface ApiConfig {
    baseURL: string;
    timeout: number;
}

interface ErrorResponse {
    status?: number;
    message?: string;
    data?: unknown;
}

const apiUrl = env("NEXT_PUBLIC_API_URL");

const apiConfig: ApiConfig = {
    baseURL: apiUrl || "",
    timeout: 10000,
};

export const axiosClient: AxiosInstance = axios.create(apiConfig);

// Request interceptor (attach JWT)
axiosClient.interceptors.request.use(
    (config) => {
        const accessToken = sessionStorage.getItem("accessToken");
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Error handling interceptor
axiosClient.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error: AxiosError) => {
        const errorResponse: ErrorResponse = {};

        if (error.response) {
            // The request was made and the server responded with a status code
            errorResponse.status = error.response.status;
            errorResponse.message = 'Response Error';
            errorResponse.data = error.response.data;
        } else if (error.request) {
            // The request was made but no response was received
            errorResponse.message = 'Request Error';
        } else {
            // Something happened in setting up the request
            errorResponse.message = 'General Error';
            errorResponse.data = error.message;
        }

        console.error(errorResponse);
        return Promise.reject(errorResponse);
    }
);
