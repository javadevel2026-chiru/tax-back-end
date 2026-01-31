import { jest } from '@jest/globals';
import router from '../routes/UserRoute.js'; //ESM
// const router = require('../routes/userRoute.js');//CJS

function routeInfo(r) {
  return r.stack
    .filter((l) => l.route)
    .map((l) => ({ path: l.route.path, methods: l.route.methods }));
}

describe('userRoute', () => {
  it('defines expected user routes', () => {
    const routes = routeInfo(router);
    const expected = [
      { path: '/', methods: { get: true } },
      { path: '/secure-users', methods: { get: true } },
      { path: '/count-user-v1', methods: { get: true } },
      { path: '/count-user', methods: { get: true } },
      { path: '/email', methods: { get: true } },
      { path: '/:id', methods: { get: true } },
      { path: '/', methods: { post: true } },
      { path: '/admin', methods: { post: true } },
      { path: '/:id', methods: { put: true } },
      { path: '/:id', methods: { patch: true } },
      { path: '/:id', methods: { delete: true } },
      { path: '/delete/:id', methods: { delete: true } }
    ];

    expected.forEach((exp) => {
      expect(routes).toEqual(
        expect.arrayContaining([expect.objectContaining({ path: exp.path })])
      );
    });
  });
});
 