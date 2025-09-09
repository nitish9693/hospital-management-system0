function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^\d{10}$/.test(phone);
}

function isValidDate(date) {
  return !isNaN(Date.parse(date));
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isPositiveNumber(value) {
  return typeof value === 'number' && value > 0;
}

module.exports = {
  isValidEmail,
  isValidPhone,
  isValidDate,
  isNonEmptyString,
  isPositiveNumber
};
