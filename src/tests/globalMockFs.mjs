// Global mock to prevent fs writes during tests
import fs from 'fs';

const noop = () => {};

// Replace write operations with no-ops or safe callbacks
fs.appendFile = (...args) => {
  const cb = args[args.length - 1];
  if (typeof cb === 'function') cb(null);
};
fs.appendFileSync = noop;
fs.writeFile = (...args) => {
  const cb = args[args.length - 1];
  if (typeof cb === 'function') cb(null);
};
fs.writeFileSync = noop;
fs.mkdirSync = noop;

// Keep existsSync returning false by default (tests can spyOn/override as needed)
fs.existsSync = () => false;

export default fs;
 