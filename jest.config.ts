//jest.config.ts (outside of src folder) (Exist under project root folder)
export default {
  testEnvironment: 'node',
  // Run a lightweight global setup before tests to mock fs, then per-suite setup
  setupFiles: ['<rootDir>/src/tests/globalMockFs.mjs'],
  setupFilesAfterEnv: ['<rootDir>/src/tests/setup.mjs'],

  // Only run .mjs tests in the tests folder
  testMatch: ['**/src/tests/**/*.test.mjs'],

  // Disable transforms; pure Node ESM
  transform: {},

  // Ignore node_modules (default)
  transformIgnorePatterns: ['/node_modules/']
};
 