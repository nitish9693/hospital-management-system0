import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request interceptor for adding auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for handling errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth Services
export const authService = {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (userData) => api.post('/auth/register', userData),
    logout: () => api.post('/auth/logout'),
    getCurrentUser: () => api.get('/auth/me')
};

// Patient Services
export const patientService = {
    getAllPatients: () => api.get('/patients'),
    getPatientById: (id) => api.get(`/patients/${id}`),
    createPatient: (data) => api.post('/patients', data),
    updatePatient: (id, data) => api.put(`/patients/${id}`, data),
    deletePatient: (id) => api.delete(`/patients/${id}`),
    getPatientHistory: (id) => api.get(`/patients/${id}/history`)
};

// Doctor Services
export const doctorService = {
    getAllDoctors: () => api.get('/doctors'),
    getDoctorById: (id) => api.get(`/doctors/${id}`),
    createDoctor: (data) => api.post('/doctors', data),
    updateDoctor: (id, data) => api.put(`/doctors/${id}`, data),
    deleteDoctor: (id) => api.delete(`/doctors/${id}`),
    getDoctorSchedule: (id) => api.get(`/doctors/${id}/schedule`)
};

// Appointment Services
export const appointmentService = {
    getAllAppointments: () => api.get('/appointments'),
    getAppointmentById: (id) => api.get(`/appointments/${id}`),
    createAppointment: (data) => api.post('/appointments', data),
    updateAppointment: (id, data) => api.put(`/appointments/${id}`, data),
    deleteAppointment: (id) => api.delete(`/appointments/${id}`),
    getDoctorAppointments: (doctorId) => api.get(`/appointments/doctor/${doctorId}`),
    getPatientAppointments: (patientId) => api.get(`/appointments/patient/${patientId}`)
};

// Laboratory Services
export const labService = {
    getAllTests: () => api.get('/lab/tests'),
    getTestById: (id) => api.get(`/lab/tests/${id}`),
    createTest: (data) => api.post('/lab/tests', data),
    updateTest: (id, data) => api.put(`/lab/tests/${id}`, data),
    deleteTest: (id) => api.delete(`/lab/tests/${id}`),
    getTestResults: (id) => api.get(`/lab/tests/${id}/results`)
};

// Pharmacy Services
export const pharmacyService = {
    getAllMedicines: () => api.get('/pharmacy/medicines'),
    getMedicineById: (id) => api.get(`/pharmacy/medicines/${id}`),
    createMedicine: (data) => api.post('/pharmacy/medicines', data),
    updateMedicine: (id, data) => api.put(`/pharmacy/medicines/${id}`, data),
    deleteMedicine: (id) => api.delete(`/pharmacy/medicines/${id}`),
    checkStock: (id) => api.get(`/pharmacy/medicines/${id}/stock`)
};

// Billing Services
export const billingService = {
    getAllBills: () => api.get('/billing'),
    getBillById: (id) => api.get(`/billing/${id}`),
    createBill: (data) => api.post('/billing', data),
    updateBill: (id, data) => api.put(`/billing/${id}`, data),
    deleteBill: (id) => api.delete(`/billing/${id}`),
    getPatientBills: (patientId) => api.get(`/billing/patient/${patientId}`),
    processPayment: (billId, paymentData) => api.post(`/billing/${billId}/payment`, paymentData)
};

// Report Services
export const reportService = {
    getAllReports: () => api.get('/reports'),
    getReportById: (id) => api.get(`/reports/${id}`),
    createReport: (data) => api.post('/reports', data),
    updateReport: (id, data) => api.put(`/reports/${id}`, data),
    deleteReport: (id) => api.delete(`/reports/${id}`),
    downloadReport: (id) => api.get(`/reports/${id}/download`, { responseType: 'blob' })
};

// Staff Services
export const staffService = {
    getAllStaff: () => api.get('/staff'),
    getStaffById: (id) => api.get(`/staff/${id}`),
    createStaff: (data) => api.post('/staff', data),
    updateStaff: (id, data) => api.put(`/staff/${id}`, data),
    deleteStaff: (id) => api.delete(`/staff/${id}`),
    getStaffSchedule: (id) => api.get(`/staff/${id}/schedule`)
};

// Dashboard Services
export const dashboardService = {
    getStats: () => api.get('/dashboard/stats'),
    getRecentActivities: () => api.get('/dashboard/activities'),
    getRevenueSummary: () => api.get('/dashboard/revenue'),
    getAppointmentStats: () => api.get('/dashboard/appointments')
};

// Error handling helper
export const handleApiError = (error) => {
    const message = error.response?.data?.message || 'Something went wrong';
    console.error('API Error:', error);
    return { error: true, message };
};

export default api;