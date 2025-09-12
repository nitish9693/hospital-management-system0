const Appointment = require('../models/Appointment');
// const Payment = require('../models/Payment');

async function getMonthlyRevenue(year) {
  const result = await Payment.aggregate([
    {
      $match: {
        status: 'paid',
        createdAt: { $gte: new Date(`${year}-01-01`), $lt: new Date(`${year + 1}-01-01`) }
      }
    },
    {
      $group: {
        _id: { $month: '$createdAt' },
        total: { $sum: '$amount' }
      }
    }
  ]);
  return result;
}

async function getDoctorWorkload(doctorId, from, to) {
  return await Appointment.find({
    doctorId,
    appointment_date: { $gte: new Date(from), $lte: new Date(to) }
  }).countDocuments();
}

module.exports = {
  getMonthlyRevenue,
  getDoctorWorkload
};
