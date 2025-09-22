import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class AuthService {
    constructor() {
        this.api = axios.create({
            baseURL: `${API_URL}/auth`,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        // Add request interceptor for token
        this.api.interceptors.request.use(
            (config) => {
                const token = this.getToken();
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => Promise.reject(error)
        );
    }

    // Login user
    async login(email, password) {
        try {
            const response = await this.api.post('/login', { email, password });
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
            }
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Register new user
    async register(userData) {
        try {
            const response = await this.api.post('/register', userData);
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
            }
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Logout user
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }

    // Get current user
    getCurrentUser() {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    }

    // Get token
    getToken() {
        return localStorage.getItem('token');
    }

    // Check if user is authenticated
    isAuthenticated() {
        const token = this.getToken();
        return !!token;
    }

    // Refresh token
    async refreshToken() {
        try {
            const response = await this.api.post('/refresh-token');
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
            }
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Update user profile
    async updateProfile(userData) {
        try {
            const response = await this.api.put('/profile', userData);
            localStorage.setItem('user', JSON.stringify(response.data));
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Change password
    async changePassword(currentPassword, newPassword) {
        try {
            const response = await this.api.put('/change-password', {
                currentPassword,
                newPassword
            });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Reset password request
    async requestPasswordReset(email) {
        try {
            const response = await this.api.post('/forgot-password', { email });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Reset password with token
    async resetPassword(token, newPassword) {
        try {
            const response = await this.api.post('/reset-password', {
                token,
                newPassword
            });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Verify email
    async verifyEmail(token) {
        try {
            const response = await this.api.post('/verify-email', { token });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Handle API errors
    handleError(error) {
        const message = error.response?.data?.message || 'An error occurred';
        return {
            error: true,
            message,
            status: error.response?.status
        };
    }
}

export const authService = new AuthService();