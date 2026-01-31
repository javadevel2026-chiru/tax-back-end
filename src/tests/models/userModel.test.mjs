import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import User from '../../models/userModel.js';

let mongod;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

afterEach(async () => {
  // clear collections
  const collections = Object.keys(mongoose.connection.collections);
  for (const name of collections) {
    await mongoose.connection.collections[name].deleteMany({});
  }
});

describe('User model', () => {
  test('creates and retrieves a user', async () => {
    const u = await User.create({ name: 'Alice', email: 'alice@example.com', password: 'secret1' });
    expect(u._id).toBeDefined();
    const found = await User.findOne({ email: 'alice@example.com' });
    expect(found.name).toBe('Alice');
  });

  test('enforces required fields and validation', async () => {
    await expect(User.create({ email: 'bad@example.com', password: 'secret1' })).rejects.toThrow();
    await expect(User.create({ name: 'A', email: 'x', password: '123' })).rejects.toThrow();
  });

  test('enforces unique email', async () => {
    await User.create({ name: 'Bob', email: 'bob@example.com', password: 'secret1' });
    await expect(User.create({ name: 'Bobby', email: 'bob@example.com', password: 'secret2' })).rejects.toThrow();
  });
});
 