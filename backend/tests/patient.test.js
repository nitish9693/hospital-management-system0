const request = require('supertest');
const app = require('../app'); // Your Express app

describe('Patient API Tests', () => {
  let patientId;

  // Create a new patient
  it('should create a new patient', async () => {
    const res = await request(app)
      .post('/api/patients')
      .send({
        name: 'John Doe',
        dob: '1985-05-20',
        gender: 'male',
        address: '123 Street, NY',
        phone: '1234567890'
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe('John Doe');
    patientId = res.body.id;
  });

  // Validation: missing name
  it('should fail to create patient with missing name', async () => {
    const res = await request(app)
      .post('/api/patients')
      .send({
        dob: '1990-01-01',
        gender: 'female',
        phone: '1234567890'
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Name is required');
  });

  // Get patient by ID
  it('should fetch a patient by ID', async () => {
    const res = await request(app)
      .get(`/api/patients/${patientId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(patientId);
    expect(res.body.name).toBe('John Doe');
  });

  // Update patient info
  it('should update patient details', async () => {
    const res = await request(app)
      .put(`/api/patients/${patientId}`)
      .send({
        phone: '9999999999'
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.phone).toBe('9999999999');
  });

  // Get all patients
  it('should fetch all patients', async () => {
    const res = await request(app)
      .get('/api/patients');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // Delete patient
  it('should delete a patient', async () => {
    const res = await request(app)
      .delete(`/api/patients/${patientId}`);

    expect(res.statusCode).toBe(204);
  });

  // Get deleted patient
  it('should return 404 for deleted patient', async () => {
    const res = await request(app)
      .get(`/api/patients/${patientId}`);

    expect(res.statusCode).toBe(404);
  });
});
