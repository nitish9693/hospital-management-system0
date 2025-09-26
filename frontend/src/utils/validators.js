import { USER_ROLES } from './constants';

// ✅ Email validation
export const isValidEmail = (email) => {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
};

// ✅ Phone number validation (10 digits)
export const isValidPhone = (phone) => {
  const pattern = /^\d{10}$/;
  return pattern.test(phone);
};

// ✅ Password strength (min 6 characters)
export const isValidPassword = (password) => {
  return typeof password === 'string' && password.length >= 8;
};

// ✅ Name validation (only letters and spaces, min 2 chars)
export const isValidName = (name) => {
  const pattern = /^[a-zA-Z\s]{2,}$/;
  return pattern.test(name);
};

// ✅ Age validation (0–120)
export const isValidAge = (age) => {
  const num = Number(age);
  return Number.isInteger(num) && num >= 0 && num <= 120;
};

// ✅ Date validation (using built-in Date object)
export const isValidDate = (date) => {
  const d = new Date(date);
  return !isNaN(d.getTime());
};

// ✅ Role validation
export const isValidUserRole = (role) => {
  return Object.values(USER_ROLES).includes(role);
};

// ✅ Required field check
export const isRequired = (value) => {
  return value !== undefined && value !== null && value.toString().trim() !== '';
};

// ✅ Generic form field error check
export const validateFormField = (field, value) => {
  switch (field) {
    case 'email':
      return isValidEmail(value) ? '' : 'Invalid email address';
    case 'phone':
      return isValidPhone(value) ? '' : 'Phone must be 10 digits';
    case 'password':
      return isValidPassword(value) ? '' : 'Password must be at least 6 characters';
    case 'name':
      return isValidName(value) ? '' : 'Name must contain only letters and spaces';
    case 'age':
      return isValidAge(value) ? '' : 'Age must be between 0 and 120';
    default:
      return isRequired(value) ? '' : 'This field is required';
  }
};
