import { jest } from '@jest/globals';
import authService from '../services/authService.js';
import User from '../models/userModel.js';

describe('authService', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('getUserByName calls findOne with projection', async () => {
    const fake = { email: 'a@b.com' };
    jest.spyOn(User, 'findOne').mockResolvedValue(fake);
    const res = await authService.getUserByName('a@b.com');
    expect(User.findOne).toHaveBeenCalledWith({ email: 'a@b.com' }, {});
    expect(res).toBe(fake);
  });

  test('getAllUsers calls User.find', async () => {
    const fake = [{ name: 'A' }];
    jest.spyOn(User, 'find').mockResolvedValue(fake);
    const res = await authService.getAllUsers();
    expect(User.find).toHaveBeenCalled();
    expect(res).toBe(fake);
  });

  test('getUserById calls findById', async () => {
    const fake = { _id: '1' };
    jest.spyOn(User, 'findById').mockResolvedValue(fake);
    const res = await authService.getUserById('1');
    expect(User.findById).toHaveBeenCalledWith('1');
    expect(res).toBe(fake);
  });

  test('getUserByEmail calls findOne', async () => {
    const fake = { email: 'z@z.com' };
    jest.spyOn(User, 'findOne').mockResolvedValue(fake);
    const res = await authService.getUserByEmail('z@z.com');
    expect(User.findOne).toHaveBeenCalledWith({ email: 'z@z.com' });
    expect(res).toBe(fake);
  });

  test('createUser calls User.create', async () => {
    const input = { name: 'New' };
    jest.spyOn(User, 'create').mockResolvedValue({ _id: 'n1', ...input });
    const res = await authService.createUser(input);
    expect(User.create).toHaveBeenCalledWith(input);
    expect(res._id).toBe('n1');
  });
});
 