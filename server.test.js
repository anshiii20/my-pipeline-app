// This is our simple unit test
const request = require('supertest');
const app = require('./server'); // Import our app

describe('GET /', () => {
  it('should return Hello, CI/CD Pipeline!', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.text).toBe('Hello, CI/CD Pipeline!');
  });
});
