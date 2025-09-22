import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class PharmacyService {
    constructor() {
        this.api = axios.create({
            baseURL: `${API_URL}/pharmacy`,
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

    // Inventory Management
    async getAllMedicines(filters = {}) {
        try {
            const response = await this.api.get('/medicines', { params: filters });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async getMedicineById(id) {
        try {
            const response = await this.api.get(`/medicines/${id}`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async addMedicine(medicineData) {
        try {
            const response = await this.api.post('/medicines', medicineData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async updateMedicine(id, medicineData) {
        try {
            const response = await this.api.put(`/medicines/${id}`, medicineData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async deleteMedicine(id) {
        try {
            const response = await this.api.delete(`/medicines/${id}`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Stock Management
    async updateStock(id, quantity) {
        try {
            const response = await this.api.put(`/medicines/${id}/stock`, { quantity });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async getLowStockAlerts() {
        try {
            const response = await this.api.get('/alerts/low-stock');
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Sales and Billing
    async createSale(saleData) {
        try {
            const response = await this.api.post('/sales', saleData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async getSaleHistory(filters = {}) {
        try {
            const response = await this.api.get('/sales', { params: filters });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Reports
    async generateInventoryReport(dateRange = {}) {
        try {
            const response = await this.api.get('/reports/inventory', { 
                params: dateRange,
                responseType: 'blob' 
            });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async generateSalesReport(dateRange = {}) {
        try {
            const response = await this.api.get('/reports/sales', { 
                params: dateRange,
                responseType: 'blob' 
            });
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

export const pharmacyService = new PharmacyService();