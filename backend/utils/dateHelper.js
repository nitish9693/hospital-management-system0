const moment = require('moment');

function formatDate(date, format = 'YYYY-MM-DD') {
  return moment(date).format(format);
}

function calculateAge(dob) {
  return moment().diff(moment(dob), 'years');
}

function isAppointmentConflict(existingStart, existingEnd, newStart, newEnd) {
  return moment(newStart).isBefore(existingEnd) && moment(existingStart).isBefore(newEnd);
}

function getCurrentTimestamp() {
  return moment().format('YYYY-MM-DD HH:mm:ss');
}

module.exports = {
  formatDate,
  calculateAge,
  isAppointmentConflict,
  getCurrentTimestamp
};
