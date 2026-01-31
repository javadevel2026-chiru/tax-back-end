import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import Tax from '../../models/taxModel.js';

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
  const collections = Object.keys(mongoose.connection.collections);
  for (const name of collections) {
    await mongoose.connection.collections[name].deleteMany({});
  }
});

describe('Tax model', () => {
  test('creates and retrieves a tax record', async () => {
    const t = await Tax.create({ id: 1, name: 'Alice', annualIncome: 100000, projectedTax: 5000 });
    expect(t._id).toBeDefined();
    const found = await Tax.findOne({ id: 1 });
    expect(found.name).toBe('Alice');
  });

  test('pre-save updates dateOfUpdation', async () => {
    const t = await Tax.create({ id: 2, name: 'Bob', annualIncome: 200000, projectedTax: 10000 });
    expect(t.dateOfUpdation).toBeInstanceOf(Date);
  });

  test('validates required fields and enum', async () => {
    await expect(Tax.create({ name: 'X', annualIncome: 1 })).rejects.toThrow();
    await expect(Tax.create({ id: 3, name: 'X', annualIncome: 1, projectedTax: 0, status: 5 })).rejects.toThrow();
  });
});
 