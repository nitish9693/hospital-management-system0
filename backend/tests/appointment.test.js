const request = require('supertest');
const app = require('../app');

describe('Appointment Tests', () => {
  let patientId = 1;
  let doctorId = 2;

  it('should create a new appointment', async () => {
    const res = await request(app)
      .post('/api/appointments')
      .send({
        patient_id: patientId,
        doctor_id: doctorId,
        appointment_date: '2025-09-10T10:00:00',
        reason: 'Routine checkup'
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
  });

  it('should prevent overlapping appointment', async () => {
    const res = await request(app)
      .post('/api/appointments')
      .send({
        patient_id: patientId,
        doctor_id: doctorId,
        appointment_date: '2025-09-10T10:00:00', // same time as before
        reason: 'Second checkup'
      });

    expect(res.statusCode).toBe(409); // Conflict
    expect(res.body.error).toBe('Doctor is already booked at this time');
  });

  it('should fetch appointments', async () => {
    const res = await request(app)
      .get('/api/appointments');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
