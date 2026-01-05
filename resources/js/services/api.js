import axios from 'axios';

// Determine API base URL. Prefer Vite environment `VITE_API_URL`.
// Fall back to legacy `REACT_APP_API_URL` when present, otherwise use relative `/api`.
const API_BASE_URL = import.meta.env.VITE_API_URL || import.meta.env.REACT_APP_API_URL || '/api';

export const apiService = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    // Allow sending/receiving cookies for session-based auth (same-origin or proxied)
    withCredentials: true,
});

// Add token to requests if available
apiService.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Handle response errors
apiService.interceptors.response.use(
    (response) => response,
    (error) => {
        // Detect whether this error originated from the login endpoint
        const isLoginEndpoint = error.config?.url?.includes('/login');

        if (error.response?.status === 401 && !isLoginEndpoint) {
            localStorage.removeItem('auth_token');
            window.location.href = '/login';
        } else if (error.response?.status === 403) {
            // If this is a login request, let the page handle the 403 so it can
            // show an inline/toast error instead of sending the user to /forbidden.
            if (!isLoginEndpoint) {
                window.location.href = '/forbidden';
            }
        }
        return Promise.reject(error);
    }
);

export default apiService;
