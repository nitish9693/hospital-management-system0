import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class DoctorService {
    constructor() {
        this.api = axios.create({
            baseURL: `${API_URL}/doctors`,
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

    // Get all doctors with optional filters
    async getAllDoctors(filters = {}) {
        try {
            const response = await this.api.get('/', { params: filters });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get doctor by ID
    async getDoctorById(id) {
        try {
            const response = await this.api.get(`/${id}`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Create new doctor
    async createDoctor(doctorData) {
        try {
            const response = await this.api.post('/', doctorData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Update doctor profile
    async updateDoctor(id, doctorData) {
        try {
            const response = await this.api.put(`/${id}`, doctorData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Delete doctor
    async deleteDoctor(id) {
        try {
            const response = await this.api.delete(`/${id}`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get doctor's schedule
    async getDoctorSchedule(id, dateRange = {}) {
        try {
            const response = await this.api.get(`/${id}/schedule`, { params: dateRange });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Update doctor's schedule
    async updateDoctorSchedule(id, scheduleData) {
        try {
            const response = await this.api.put(`/${id}/schedule`, scheduleData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get doctor's patients
    async getDoctorPatients(id) {
        try {
            const response = await this.api.get(`/${id}/patients`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get doctor's appointments
    async getDoctorAppointments(id, filters = {}) {
        try {
            const response = await this.api.get(`/${id}/appointments`, { params: filters });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get doctor's statistics
    async getDoctorStats(id) {
        try {
            const response = await this.api.get(`/${id}/stats`);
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

export const doctorService = new DoctorService();