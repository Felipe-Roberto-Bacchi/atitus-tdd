const request = require('supertest');
const app = require('../src/index');

describe('API Endpoints', () => {
  describe('GET /', () => {
    test('should return welcome message with endpoints info', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);

      expect(response.body).toEqual({
        message: 'API is running successfully'
      });
    });
  });

  describe('GET /produtos', () => {
    test('should return all produtos', async () => {
      const response = await request(app)
        .get('/produtos')
        .expect(200);

      expect(response.body).toEqual({
        produtos: [
          { id: 1, price: 10.99, title: 'Produto 1' },
          { id: 2, price: 20.99, title: 'Produto 2' },
          { id: 3, price: 30.99, title: 'Produto 3' },
          { id: 4, price: 40.99, title: 'Produto 4' },
          { id: 5, price: 50.99, title: 'Produto 5' }
        ]
      });
    });
  });
});