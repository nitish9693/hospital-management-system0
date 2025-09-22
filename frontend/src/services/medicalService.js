import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class MedicalService {
    constructor() {
        this.api = axios.create({
            baseURL: `${API_URL}/medical`,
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

    async updateStock(id, quantity) {
        try {
            const response = await this.api.put(`/medicines/${id}/stock`, { quantity });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Prescription Management
    async createPrescription(prescriptionData) {
        try {
            const response = await this.api.post('/prescriptions', prescriptionData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async getPrescriptionsByPatient(patientId) {
        try {
            const response = await this.api.get(`/prescriptions/patient/${patientId}`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async updatePrescription(id, prescriptionData) {
        try {
            const response = await this.api.put(`/prescriptions/${id}`, prescriptionData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Medicine Dispensing
    async dispenseMedicine(prescriptionId, dispensingData) {
        try {
            const response = await this.api.post(`/dispense/${prescriptionId}`, dispensingData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Stock Alerts
    async getLowStockAlerts() {
        try {
            const response = await this.api.get('/stock/alerts');
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Reports Generation
    async generateStockReport(dateRange = {}) {
        try {
            const response = await this.api.get('/reports/stock', { 
                params: dateRange,
                responseType: 'blob' 
            });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    async generateDispenseReport(dateRange = {}) {
        try {
            const response = await this.api.get('/reports/dispense', { 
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

export const medicalService = new MedicalService();