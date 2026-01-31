import { jest } from '@jest/globals';
import * as userController from '../controllers/UserController.js';
import userService from '../services/UserService.js';
import bcrypt from 'bcrypt';

function mockRes() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res;
}

describe('userController', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('getAllUsers sends result', async () => {
    const req = {};
    const res = mockRes();
    userService.getAllUsers = jest.fn().mockResolvedValue([{ name: 'Alice' }]);

    await userController.getAllUsers(req, res);

    expect(userService.getAllUsers).toHaveBeenCalled();
    expect(res.send).toHaveBeenCalledWith([{ name: 'Alice' }]);
  });

  test('getUserById sends result', async () => {
    const req = { params: { id: '123' } };
    const res = mockRes();
    userService.getUserById = jest.fn().mockResolvedValue({ _id: '123', name: 'Bob' });

    await userController.getUserById(req, res);

    expect(userService.getUserById).toHaveBeenCalledWith('123');
    expect(res.send).toHaveBeenCalledWith({ _id: '123', name: 'Bob' });
  });

  test('getUserByEmail sends result', async () => {
    const req = { body: { email: 'a@b.com' } };
    const res = mockRes();
    userService.getUserByEmail = jest.fn().mockResolvedValue({ email: 'a@b.com' });

    await userController.getUserByEmail(req, res);

    expect(userService.getUserByEmail).toHaveBeenCalledWith('a@b.com');
    expect(res.send).toHaveBeenCalledWith({ email: 'a@b.com' });
  });

  test('createUser returns 404 when email already taken', async () => {
    const req = { body: { email: 'taken@x.com', password: 'pass' } };
    const res = mockRes();
    userService.getUserByEmail = jest.fn().mockResolvedValue({ email: 'taken@x.com' });

    await userController.createUser(req, res);

    expect(userService.getUserByEmail).toHaveBeenCalledWith('taken@x.com');
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'Email Id is already taken' });
  });

  test('createUser hashes password and creates user', async () => {
    const req = { body: { email: 'new@x.com', password: 'plain' } };
    const res = mockRes();
    userService.getUserByEmail = jest.fn().mockResolvedValue(null);
    jest.spyOn(bcrypt, 'genSalt').mockResolvedValue('salt');
    jest.spyOn(bcrypt, 'hash').mockResolvedValue('hashedpw');
    userService.createUser = jest.fn().mockResolvedValue({ _id: 'u1', email: 'new@x.com' });

    await userController.createUser(req, res);

    expect(userService.getUserByEmail).toHaveBeenCalledWith('new@x.com');
    expect(bcrypt.genSalt).toHaveBeenCalledWith(10);
    expect(bcrypt.hash).toHaveBeenCalledWith('plain', 'salt');
    expect(userService.createUser).toHaveBeenCalledWith(expect.objectContaining({ password: 'hashedpw' }));
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.send).toHaveBeenCalledWith({ _id: 'u1', email: 'new@x.com' });
  });

  test('updateUser returns 404 when not found', async () => {
    const req = { params: { id: 'u2' }, body: { name: 'X' } };
    const res = mockRes();
    userService.updateUser = jest.fn().mockResolvedValue(null);

    await userController.updateUser(req, res);

    expect(userService.updateUser).toHaveBeenCalledWith('u2', { name: 'X' });
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'User not found' });
  });

  test('updateUser returns updated user', async () => {
    const req = { params: { id: 'u3' }, body: { name: 'Y' } };
    const res = mockRes();
    userService.updateUser = jest.fn().mockResolvedValue({ _id: 'u3', name: 'Y' });

    await userController.updateUser(req, res);

    expect(res.json).toHaveBeenCalledWith({ _id: 'u3', name: 'Y' });
  });

  test('patchUser returns 404 when not found', async () => {
    const req = { params: { id: 'p1' }, body: { role: 'x' } };
    const res = mockRes();
    userService.patchUser = jest.fn().mockResolvedValue(null);

    await userController.patchUser(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'User not found' });
  });

  test('deleteUserWithoutAuth returns 404 when user not found', async () => {
    const req = { params: { id: 'd1' } };
    const res = mockRes();
    userService.getUserById = jest.fn().mockResolvedValue(null);

    await userController.deleteUserWithoutAuth(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'User not found' });
  });

  test('deleteUserWithoutAuth deletes user', async () => {
    const req = { params: { id: 'd2' } };
    const res = mockRes();
    userService.getUserById = jest.fn().mockResolvedValue({ _id: 'd2' });
    userService.deleteUser = jest.fn().mockResolvedValue();

    await userController.deleteUserWithoutAuth(req, res);

    expect(userService.deleteUser).toHaveBeenCalledWith('d2');
    expect(res.json).toHaveBeenCalledWith({ message: 'User deleted successfully', deletedId: 'd2' });
  });

  test('deleteUser allows admin to delete', async () => {
    const req = { params: { id: 'x1' }, body: { role: 'admin' } };
    const res = mockRes();
    userService.getUserById = jest.fn().mockResolvedValue({ _id: 'x1', role: 'user' });
    userService.deleteUser = jest.fn().mockResolvedValue();

    await userController.deleteUser(req, res);

    expect(userService.deleteUser).toHaveBeenCalledWith('x1');
    expect(res.json).toHaveBeenCalledWith({ message: 'User deleted successfully', deletedId: 'x1' });
  });

  test('deleteUser allows superuser to delete only user role', async () => {
    const req = { params: { id: 'x2' }, body: { role: 'superuser' } };
    const res = mockRes();
    userService.getUserById = jest.fn().mockResolvedValue({ _id: 'x2', role: 'user' });
    userService.deleteUser = jest.fn().mockResolvedValue();

    await userController.deleteUser(req, res);

    expect(userService.deleteUser).toHaveBeenCalledWith('x2');
    expect(res.json).toHaveBeenCalledWith({ message: 'User deleted successfully', deletedId: 'x2' });
  });

  test('deleteUser denies when permission insufficient', async () => {
    const req = { params: { id: 'x3' }, body: { role: 'user' } };
    const res = mockRes();
    userService.getUserById = jest.fn().mockResolvedValue({ _id: 'x3', role: 'user' });

    await userController.deleteUser(req, res);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({ message: 'Permission denied' });
  });

  test('countUser returns total users', async () => {
    const req = {};
    const res = mockRes();
    userService.countUser = jest.fn().mockResolvedValue(7);

    await userController.countUser(req, res);

    expect(userService.countUser).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith({ 'Total Users': 7 });
  });
});
 