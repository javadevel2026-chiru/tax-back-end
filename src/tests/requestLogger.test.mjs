import { jest } from '@jest/globals';
import fs from 'fs';
import requestLogger from '../middleware/requestLogger.js';
 
describe('requestLogger middleware', () => {
  let next;
  beforeEach(() => {
    jest.restoreAllMocks();
    next = jest.fn();
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });
 
  test('creates log directory and appends file when directory does not exist', () => {
    jest.spyOn(fs, 'existsSync').mockReturnValue(false);
    const mkdirSpy = jest.spyOn(fs, 'mkdirSync').mockImplementation(() => {});
    const appendSpy = jest.spyOn(fs, 'appendFile').mockImplementation((path, data, cb) => cb && cb(null));
 
    const req = { host: 'localhost', url: '/test', method: 'GET' };
    requestLogger(req, {}, next);
 
    expect(fs.existsSync).toHaveBeenCalled();
    expect(mkdirSpy).toHaveBeenCalled();
    expect(appendSpy).toHaveBeenCalled();
    const appendedData = appendSpy.mock.calls[0][1];
    expect(appendedData).toEqual(expect.stringContaining('Req Method'));
    expect(next).toHaveBeenCalled();
  });
 
  test('does not create directory when it exists', () => {
    jest.spyOn(fs, 'existsSync').mockReturnValue(true);
    const mkdirSpy = jest.spyOn(fs, 'mkdirSync').mockImplementation(() => {});
    const appendSpy = jest.spyOn(fs, 'appendFile').mockImplementation((path, data, cb) => cb && cb(null));
 
    const req = { host: 'localhost', url: '/ok', method: 'POST' };
    requestLogger(req, {}, next);
 
    expect(fs.existsSync).toHaveBeenCalled();
    expect(mkdirSpy).not.toHaveBeenCalled();
    expect(appendSpy).toHaveBeenCalled();
    expect(next).toHaveBeenCalled();
  });
});
 
 