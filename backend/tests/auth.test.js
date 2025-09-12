const request = require('supertest');
const app = require('../app'); // your Express app

describe('Authentication Tests', () => {
  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Dr. Smith',
        email: 'smith@example.com',
        password: 'securepass',
        role: 'doctor'
      });

    expect(res.statusCode).toEqual(201);
    expect(res.body.user.email).toBe('smith@example.com');
  });

  it('should login an existing user and return token', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'smith@example.com',
        password: 'securepass'
      });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
  });

  it('should fail login with invalid credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'wrong@example.com',
        password: 'wrongpass'
      });

    expect(res.statusCode).toBe(401);
  });
});
