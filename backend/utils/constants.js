// User roles in the system
const USER_ROLES = {
  ADMIN: 'admin',
  DOCTOR: 'doctor',
  NURSE: 'nurse',
  RECEPTIONIST: 'receptionist',
  PATIENT: 'patient',
};

// Appointment status
const APPOINTMENT_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

// Standardized messages
const MESSAGES = {
  UNAUTHORIZED: 'You are not authorized to access this resource.',
  NOT_FOUND: 'Resource not found.',
  INVALID_DATA: 'Invalid data provided.',
};

module.exports = {
  USER_ROLES,
  APPOINTMENT_STATUS,
  MESSAGES
};
