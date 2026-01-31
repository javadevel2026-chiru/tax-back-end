import { jest } from '@jest/globals';
import router from '../routes/authRoute.js';

function routeInfo(r) {
  return r.stack
    .filter((l) => l.route)
    .map((l) => ({ path: l.route.path, methods: l.route.methods }));
}

describe('authRoute', () => {
  test('defines POST /login and POST /logout and GET /session-check', () => {
    const routes = routeInfo(router);
    expect(routes).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ path: '/login', methods: expect.objectContaining({ post: true }) }),
        expect.objectContaining({ path: '/logout', methods: expect.objectContaining({ post: true }) }),
        expect.objectContaining({ path: '/session-check', methods: expect.objectContaining({ get: true }) })
      ])
    );
  });
});
 