import { jest } from '@jest/globals';
import request from 'supertest';
import app from '../app.js';

describe('app routes', () => {
  test('GET / returns JSON with msg and data', async () => {
    const res = await request(app).get('/');
    // console.log("RES111:", res);
    expect(res.status).toBe(200);
    expect(res.body).toEqual(expect.objectContaining({ msg: expect.any(String), data: expect.any(Array) }));
  });

  test('GET /second returns status 203 and text', async () => {
    const res = await request(app).get('/second');

    expect(res.status).toBe(203);
    expect(res.text).toEqual('Second get request');
    // expect(true).toBe(false);
  });

  test('GET /:id returns Third Method', async () => {
    const res = await request(app).get('/some-id');
    expect(res.status).toBe(200);
    expect(res.text).toBe('Third Method');
  });

  test('GET /custom/error/occur results in server error (4xx/5xx)', async () => {
    const res = await request(app).get('/custom/error/occur');
    expect(res.status).toBeGreaterThanOrEqual(400);
  });
});
 