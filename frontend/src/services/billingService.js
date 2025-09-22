import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class BillingService {
    constructor() {
        this.api = axios.create({
            baseURL: `${API_URL}/billing`,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        // Add request interceptor for token
        this.api.interceptors.request.use(
            (config) => {
                const token = localStorage.getItem('token');
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => Promise.reject(error)
        );
    }

    // Get all bills with optional filters
    async getAllBills(filters = {}) {
        try {
            const response = await this.api.get('/', { params: filters });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get bill by ID
    async getBillById(id) {
        try {
            const response = await this.api.get(`/${id}`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Create new bill
    async createBill(billData) {
        try {
            const response = await this.api.post('/', billData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Update existing bill
    async updateBill(id, billData) {
        try {
            const response = await this.api.put(`/${id}`, billData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get patient's billing history
    async getPatientBillingHistory(patientId) {
        try {
            const response = await this.api.get(`/patient/${patientId}/history`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Process payment
    async processPayment(billId, paymentData) {
        try {
            const response = await this.api.post(`/${billId}/payment`, paymentData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Generate invoice
    async generateInvoice(billId) {
        try {
            const response = await this.api.get(`/${billId}/invoice`, {
                responseType: 'blob'
            });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get billing statistics
    async getBillingStats(dateRange = {}) {
        try {
            const response = await this.api.get('/stats', { params: dateRange });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Add billing items to existing bill
    async addBillingItems(billId, items) {
        try {
            const response = await this.api.post(`/${billId}/items`, items);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Apply discount to bill
    async applyDiscount(billId, discountData) {
        try {
            const response = await this.api.post(`/${billId}/discount`, discountData);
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

export const billingService = new BillingService();