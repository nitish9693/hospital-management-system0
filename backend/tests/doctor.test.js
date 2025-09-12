const request = require('supertest');
const app = require('../app');

describe('Doctor Tests', () => {
  let doctorId;

  it('should create a new doctor', async () => {
    const res = await request(app)
      .post('/api/doctors')
      .send({
        name: 'Dr. Alice Stone',
        specialization: 'Cardiology',
        email: 'alice@example.com',
        phone: '9876543210'
      });

    expect(res.statusCode).toBe(201);
    doctorId = res.body.id;
  });

  it('should get doctor by ID', async () => {
    const res = await request(app)
      .get(`/api/doctors/${doctorId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe('Dr. Alice Stone');
  });

  it('should update doctor details', async () => {
    const res = await request(app)
      .put(`/api/doctors/${doctorId}`)
      .send({ phone: '1234567890' });

    expect(res.statusCode).toBe(200);
    expect(res.body.phone).toBe('1234567890');
  });

  it('should delete the doctor', async () => {
    const res = await request(app)
      .delete(`/api/doctors/${doctorId}`);

    expect(res.statusCode).toBe(204);
  });
});
