import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class PatientService {
    constructor() {
        this.api = axios.create({
            baseURL: `${API_URL}/patients`,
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

    // Get all patients with optional filters
    async getAllPatients(filters = {}) {
        try {
            const response = await this.api.get('/', { params: filters });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get patient by ID
    async getPatientById(id) {
        try {
            const response = await this.api.get(`/${id}`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Create new patient
    async createPatient(patientData) {
        try {
            const response = await this.api.post('/', patientData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Update patient information
    async updatePatient(id, patientData) {
        try {
            const response = await this.api.put(`/${id}`, patientData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Delete patient
    async deletePatient(id) {
        try {
            const response = await this.api.delete(`/${id}`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get patient medical history
    async getPatientHistory(id) {
        try {
            const response = await this.api.get(`/${id}/history`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get patient appointments
    async getPatientAppointments(id) {
        try {
            const response = await this.api.get(`/${id}/appointments`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get patient prescriptions
    async getPatientPrescriptions(id) {
        try {
            const response = await this.api.get(`/${id}/prescriptions`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get patient lab reports
    async getPatientLabReports(id) {
        try {
            const response = await this.api.get(`/${id}/lab-reports`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Update patient vitals
    async updatePatientVitals(id, vitalsData) {
        try {
            const response = await this.api.post(`/${id}/vitals`, vitalsData);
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

export const patientService = new PatientService();