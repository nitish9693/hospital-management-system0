import axios from 'axios';
import { handleApiError } from './api';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class AppointmentService {
    constructor() {
        this.api = axios.create({
            baseURL: `${API_URL}/appointments`,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        // Add request interceptor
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

    // Get all appointments with optional filters
    async getAllAppointments(filters = {}) {
        try {
            const response = await this.api.get('/', { params: filters });
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    }

    // Get appointment by ID
    async getAppointmentById(id) {
        try {
            const response = await this.api.get(`/${id}`);
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    }

    // Create new appointment
    async createAppointment(appointmentData) {
        try {
            const response = await this.api.post('/', appointmentData);
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    }

    // Update existing appointment
    async updateAppointment(id, appointmentData) {
        try {
            const response = await this.api.put(`/${id}`, appointmentData);
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    }

    // Delete appointment
    async deleteAppointment(id) {
        try {
            const response = await this.api.delete(`/${id}`);
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    }

    // Get doctor's appointments
    async getDoctorAppointments(doctorId, filters = {}) {
        try {
            const response = await this.api.get(`/doctor/${doctorId}`, { params: filters });
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    }

    // Get patient's appointments
    async getPatientAppointments(patientId, filters = {}) {
        try {
            const response = await this.api.get(`/patient/${patientId}`, { params: filters });
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    }

    // Check doctor's availability
    async checkDoctorAvailability(doctorId, date) {
        try {
            const response = await this.api.get(`/doctor/${doctorId}/availability`, {
                params: { date }
            });
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    }

    // Reschedule appointment
    async rescheduleAppointment(id, newDateTime) {
        try {
            const response = await this.api.put(`/${id}/reschedule`, { dateTime: newDateTime });
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    }

    // Cancel appointment
    async cancelAppointment(id, reason) {
        try {
            const response = await this.api.put(`/${id}/cancel`, { reason });
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    }

    // Get available time slots for a doctor on a specific date
    async getAvailableTimeSlots(doctorId, date) {
        try {
            const response = await this.api.get(`/doctor/${doctorId}/time-slots`, {
                params: { date }
            });
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    }

    // Confirm appointment
    async confirmAppointment(id) {
        try {
            const response = await this.api.put(`/${id}/confirm`);
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    }
}

export const appointmentService = new AppointmentService();