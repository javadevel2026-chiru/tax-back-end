import { jest } from '@jest/globals';
import * as authController from '../controllers/authController.js';
import authService from '../services/authService.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

function mockRes() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.cookie = jest.fn().mockReturnValue(res);
  res.clearCookie = jest.fn().mockReturnValue(res);
  return res;
}

describe('authController', () => {
  afterEach(() => jest.restoreAllMocks());

  test('login returns 400 on invalid password', async () => {
    const req = { body: { email: 'a@b.com', password: 'p' }, session: {} };
    const res = mockRes();
    jest.spyOn(authService, 'getUserByEmail').mockResolvedValue({ _id: 'u1', password: 'hash', role: 'user', email: 'a@b.com' });
    jest.spyOn(bcrypt, 'compare').mockResolvedValue(false);

    await authController.login(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'Invalid password' });
  });

  test('login success sets session, cookie and returns token', async () => {
    const req = { body: { email: 'a@b.com', password: 'p' }, session: {} };
    const res = mockRes();
    jest.spyOn(authService, 'getUserByEmail').mockResolvedValue({ _id: 'u1', password: 'hash', role: 'admin', email: 'a@b.com' });
    jest.spyOn(bcrypt, 'compare').mockResolvedValue(true);
    jest.spyOn(jwt, 'sign').mockReturnValue('tok');

    await authController.login(req, res);

    expect(req.session.username).toBe('a');
    expect(res.cookie).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ success: 'Login successful', token: 'tok', role: 'admin', email: 'a@b.com' }));
  });

  test('logout destroys session and clears cookie', async () => {
    const destroyed = jest.fn((cb) => cb());
    const req = { session: { destroy: destroyed } };
    const res = mockRes();

    await authController.logout(req, res);

    expect(destroyed).toHaveBeenCalled();
    expect(res.clearCookie).toHaveBeenCalledWith('cookie-username');
    expect(res.json).toHaveBeenCalledWith({ message: 'Logged out successfully' });
  });
});
 