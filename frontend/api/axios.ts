import axios from 'axios';
import { error } from 'console';
import { refresh } from '@/lib/auth';

let apiUrl;

if (typeof window === 'undefined') {
    apiUrl = process.env.API_INTERNAL_URL || process.env.NEXT_PUBLIC_API_URL;
} else {
    apiUrl = process.env.NEXT_PUBLIC_API_URL;
}

let token: string | null = null;
export const setAccessToken = (t: string | null) => {
    token = t;
};
let onToken: ((t: string | null) => void) | null = null;
export const setTokenToUI = (fn: (t: string | null) => void) => {
    onToken = fn;
};

export const instance = axios.create({
    baseURL: apiUrl,
    withCredentials: true,
});
export const public_api = axios.create({
    baseURL: apiUrl,
});

instance.interceptors.request.use((config) => {
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

instance.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const original = error.config as any;

        if (error.response?.status !== 401 || original._retry) {
            return Promise.reject(error);
        }
        original._retry = true;

        try {
            const newToken = await refresh();
            setAccessToken(newToken);
            onToken?.(newToken);
            return instance(original);
        } catch (e) {
            setAccessToken(null);
            onToken?.(null);
            return Promise.reject(e);
        }
    }
);
