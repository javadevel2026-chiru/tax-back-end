import { jest } from '@jest/globals';
import taxService from '../services/taxService.js';
import Tax from '../models/taxModel.js';

describe('taxService', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('computeTax', () => {
    test('returns 0 for income <= 250000', () => {
      expect(taxService.computeTax(0)).toBe(0);
      expect(taxService.computeTax(250000)).toBe(0);
    });

    test('returns 5% for income between 250001 and 500000', () => {
      expect(taxService.computeTax(300000)).toBe(300000 * 0.05);
      expect(taxService.computeTax(500000)).toBe(500000 * 0.05);
    });

    test('returns 20% for income between 500001 and 1000000', () => {
      expect(taxService.computeTax(600000)).toBe(600000 * 0.2);
      expect(taxService.computeTax(1000000)).toBe(1000000 * 0.2);
    });

    test('returns 30% for income above 1000000', () => {
      expect(taxService.computeTax(1500000)).toBe(1500000 * 0.3);
    });
  });

  test('getAllTaxes calls Tax.find', async () => {
    const fake = [{ id: 't1' }];
    jest.spyOn(Tax, 'find').mockResolvedValue(fake);
    const res = await taxService.getAllTaxes();
    expect(Tax.find).toHaveBeenCalled();
    expect(res).toBe(fake);
  });

  test('getTaxById calls findById', async () => {
    const fake = { _id: 't2' };
    jest.spyOn(Tax, 'findById').mockResolvedValue(fake);
    const res = await taxService.getTaxById('t2');
    expect(Tax.findById).toHaveBeenCalledWith('t2');
    expect(res).toBe(fake);
  });

  test('createTax calls Tax.create', async () => {
    const input = { name: 'A', annualIncome: 100 };
    jest.spyOn(Tax, 'create').mockResolvedValue({ _id: 'c1', ...input });
    const res = await taxService.createTax(input);
    expect(Tax.create).toHaveBeenCalledWith(input);
    expect(res._id).toBe('c1');
  });

  test('updateTax calls findByIdAndUpdate', async () => {
    const updated = { _id: 'u1', name: 'U' };
    jest.spyOn(Tax, 'findByIdAndUpdate').mockResolvedValue(updated);
    const res = await taxService.updateTax('u1', { name: 'U' });
    expect(Tax.findByIdAndUpdate).toHaveBeenCalledWith('u1', { name: 'U' }, { new: true });
    expect(res).toBe(updated);
  });

  test('deleteTax calls findByIdAndDelete', async () => {
    jest.spyOn(Tax, 'findByIdAndDelete').mockResolvedValue({});
    await taxService.deleteTax('d1');
    expect(Tax.findByIdAndDelete).toHaveBeenCalledWith('d1');
  });
});
 