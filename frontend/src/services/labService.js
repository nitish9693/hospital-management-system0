import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class LabService {
    constructor() {
        this.api = axios.create({
            baseURL: `${API_URL}/lab`,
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

    // Get all lab tests
    async getAllTests(filters = {}) {
        try {
            const response = await this.api.get('/tests', { params: filters });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get test by ID
    async getTestById(id) {
        try {
            const response = await this.api.get(`/tests/${id}`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Create new lab test
    async createTest(testData) {
        try {
            const response = await this.api.post('/tests', testData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Update lab test
    async updateTest(id, testData) {
        try {
            const response = await this.api.put(`/tests/${id}`, testData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Delete lab test
    async deleteTest(id) {
        try {
            const response = await this.api.delete(`/tests/${id}`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Add test results
    async addTestResults(id, resultsData) {
        try {
            const response = await this.api.post(`/tests/${id}/results`, resultsData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get test results
    async getTestResults(id) {
        try {
            const response = await this.api.get(`/tests/${id}/results`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Generate test report
    async generateTestReport(id) {
        try {
            const response = await this.api.get(`/tests/${id}/report`, {
                responseType: 'blob'
            });
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    // Get lab statistics
    async getLabStats(dateRange = {}) {
        try {
            const response = await this.api.get('/stats', { params: dateRange });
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

export const labService = new LabService();