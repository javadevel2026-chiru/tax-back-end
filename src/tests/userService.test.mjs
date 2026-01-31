import { jest } from '@jest/globals';
import userService from '../services/UserService.js';
import User from '../models/userModel.js';

describe('userService', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('getAllUsers calls User.find', async () => {
    const fake = [{ name: 'A' }];
    jest.spyOn(User, 'find').mockResolvedValue(fake);
    const res = await userService.getAllUsers();
    expect(User.find).toHaveBeenCalled();
    expect(res).toBe(fake);
  });

  test('getUserById calls findById', async () => {
    const fake = { _id: '1' };
    jest.spyOn(User, 'findById').mockResolvedValue(fake);
    const res = await userService.getUserById('1');
    expect(User.findById).toHaveBeenCalledWith('1');
    expect(res).toBe(fake);
  });

  test('getUserByEmail calls findOne', async () => {
    const fake = { email: 'a@b.com' };
    jest.spyOn(User, 'findOne').mockResolvedValue(fake);
    const res = await userService.getUserByEmail('a@b.com');
    expect(User.findOne).toHaveBeenCalledWith({ email: 'a@b.com' });
    expect(res).toBe(fake);
  });

  test('createUser calls create', async () => {
    const input = { name: 'New' };
    jest.spyOn(User, 'create').mockResolvedValue({ _id: 'n1', ...input });
    const res = await userService.createUser(input);
    expect(User.create).toHaveBeenCalledWith(input);
    expect(res._id).toBe('n1');
  });

  test('updateUser calls findByIdAndUpdate', async () => {
    const updated = { _id: 'u1', name: 'U' };
    jest.spyOn(User, 'findByIdAndUpdate').mockResolvedValue(updated);
    const res = await userService.updateUser('u1', { name: 'U' });
    expect(User.findByIdAndUpdate).toHaveBeenCalledWith('u1', { name: 'U' }, { new: true });
    expect(res).toBe(updated);
  });

  test('patchUser calls findByIdAndUpdate with $set', async () => {
    const patched = { _id: 'p1', role: 'admin' };
    jest.spyOn(User, 'findByIdAndUpdate').mockResolvedValue(patched);
    const res = await userService.patchUser('p1', { role: 'admin' });
    expect(User.findByIdAndUpdate).toHaveBeenCalledWith('p1', { $set: { role: 'admin' } }, { new: true });
    expect(res).toBe(patched);
  });

  test('deleteUser calls findByIdAndDelete', async () => {
    jest.spyOn(User, 'findByIdAndDelete').mockResolvedValue({});
    await userService.deleteUser('d1');
    expect(User.findByIdAndDelete).toHaveBeenCalledWith('d1');
  });

  test('countUser calls countDocuments', async () => {
    jest.spyOn(User, 'countDocuments').mockResolvedValue(42);
    const res = await userService.countUser();
    expect(User.countDocuments).toHaveBeenCalled();
    expect(res).toBe(42);
  });
});
 