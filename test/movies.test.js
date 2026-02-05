import request from 'supertest';
import app from '../app.js';

describe('Movies API', () => {

  let movieId;

  test('POST create movie', async () => {
    const res = await request(app)
      .post('/api/movies')
      .send({ title: 'Test Movie', year: 2024 });

    expect(res.statusCode).toBe(201);
    movieId = res.body.id;
  });

  test('GET all movies', async () => {
    const res = await request(app).get('/api/movies');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('PATCH update movie', async () => {
    const res = await request(app)
      .patch(`/api/movies/${movieId}`)
      .send({ year: 2030 });

    expect(res.body.year).toBe(2030);
  });

  test('DELETE movie', async () => {
    const res = await request(app)
      .delete(`/api/movies/${movieId}`);

    expect(res.statusCode).toBe(204);
  });

});
