// User roles in the hospital system
export const USER_ROLES = {
  ADMIN: 'admin',
  DOCTOR: 'doctor',
  NURSE: 'nurse',
  RECEPTIONIST: 'receptionist',
  PATIENT: 'patient',
};

// Gender options
export const GENDER_OPTIONS = ['Male', 'Female', 'Other'];

// Department list (for selection in forms)
export const DEPARTMENTS = [
  'Cardiology',
  'Dermatology',
  'Emergency',
  'Gynecology',
  'Neurology',
  'Oncology',
  'Orthopedics',
  'Pediatrics',
  'Psychiatry',
  'Radiology',
  'Urology',
];

// Appointment status options
export const APPOINTMENT_STATUS = {
  SCHEDULED: 'Scheduled',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
  NO_SHOW: 'No-show',
};

// Date and time formats (for consistency across app)
export const DATE_FORMAT = 'YYYY-MM-DD';
export const TIME_FORMAT = 'HH:mm';

// API endpoints (can be adjusted per environment)
export const API_ENDPOINTS = {
  LOGIN: '/api/auth/login',
  LOGOUT: '/api/auth/logout',
  REGISTER: '/api/auth/register',
  CURRENT_USER: '/api/auth/me',
  PATIENTS: '/api/patients',
  DOCTORS: '/api/doctors',
  APPOINTMENTS: '/api/appointments',
  DEPARTMENTS: '/api/departments',
};
