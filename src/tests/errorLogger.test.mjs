import { jest } from '@jest/globals';
import fs from 'fs';
import errorLogger from '../middleware/errorLogger.js';

describe('errorLogger middleware', () => {
  let next;
  beforeEach(() => {
    jest.restoreAllMocks();
    next = jest.fn();
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  test('creates error log directory and appends error message', () => {
    jest.spyOn(fs, 'existsSync').mockReturnValue(false);
    const mkdirSpy = jest.spyOn(fs, 'mkdirSync').mockImplementation(() => {});
    const appendSpy = jest.spyOn(fs, 'appendFile').mockImplementation((path, data, cb) => cb && cb(null));

    const err = new Error('boom');
    errorLogger(err, {}, {}, next);

    expect(fs.existsSync).toHaveBeenCalled();
    expect(mkdirSpy).toHaveBeenCalled();
    expect(appendSpy).toHaveBeenCalled();
    const appendedData = appendSpy.mock.calls[0][1];
    expect(appendedData).toEqual(expect.stringContaining('Err Message'));
    expect(appendedData).toEqual(expect.stringContaining('boom'));
    expect(next).toHaveBeenCalled();
  });

  test('does not create directory when it exists', () => {
    jest.spyOn(fs, 'existsSync').mockReturnValue(true);
    const mkdirSpy = jest.spyOn(fs, 'mkdirSync').mockImplementation(() => {});
    const appendSpy = jest.spyOn(fs, 'appendFile').mockImplementation((path, data, cb) => cb && cb(null));

    const err = new Error('nope');
    errorLogger(err, {}, {}, next);

    expect(fs.existsSync).toHaveBeenCalled();
    expect(mkdirSpy).not.toHaveBeenCalled();
    expect(appendSpy).toHaveBeenCalled();
    expect(next).toHaveBeenCalled();
  });
});
 