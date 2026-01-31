import { jest } from '@jest/globals';
import router from '../routes/taxRoute.js';

function routeInfo(r) {
  return r.stack
    .filter((l) => l.route)
    .map((l) => ({ path: l.route.path, methods: l.route.methods }));
}

describe('taxRoute', () => {
  test('defines GET /, GET /:id and POST /', () => {
    const routes = routeInfo(router);
    expect(routes).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ path: '/', methods: expect.objectContaining({ get: true }) }),
        expect.objectContaining({ path: '/:id', methods: expect.objectContaining({ get: true }) }),
        expect.objectContaining({ path: '/', methods: expect.objectContaining({ post: true }) })
      ])
    );
  });
});
 