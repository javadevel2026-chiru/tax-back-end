import { jest } from '@jest/globals';
import * as taxController from '../controllers/taxController.js';
import TaxService from '../services/taxService.js';

function mockRes() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

describe('taxController', () => {
  afterEach(() => jest.restoreAllMocks());

  test('getAllTaxRecord sends records', async () => {
    const req = {};
    const res = mockRes();
    TaxService.getAllTaxRecord = jest.fn().mockResolvedValue([{ id: 't1' }]);

    await taxController.getAllTaxRecord(req, res);

    expect(TaxService.getAllTaxRecord).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith([{ id: 't1' }]);
  });

  test('getTaxRecordById sends record', async () => {
    const req = { params: { id: 't2' } };
    const res = mockRes();
    TaxService.getTaxRecordById = jest.fn().mockResolvedValue({ _id: 't2' });

    await taxController.getTaxRecordById(req, res);

    expect(TaxService.getTaxRecordById).toHaveBeenCalledWith('t2');
    expect(res.json).toHaveBeenCalledWith({ _id: 't2' });
  });

  test('createTaxRecordCTRL creates and returns 201', async () => {
    const req = { body: { name: 'A' } };
    const res = mockRes();
    TaxService.createTaxRecord = jest.fn().mockResolvedValue({ _id: 'c1', name: 'A' });

    await taxController.createTaxRecordCTRL(req, res);

    expect(TaxService.createTaxRecord).toHaveBeenCalledWith({ name: 'A' });
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ _id: 'c1', name: 'A' });
  });

  test('createTaxRecordCTRL handles service error', async () => {
    const req = { body: { name: 'X' } };
    const res = mockRes();
    TaxService.createTaxRecord = jest.fn().mockRejectedValue(new Error('fail'));

    await taxController.createTaxRecordCTRL(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ msg: 'fail' });
  });
});
 