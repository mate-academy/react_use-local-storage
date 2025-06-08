module.exports = {
  testEnvironment: 'jsdom',      // give tests a browser-like env
  transform: {                   // use Babel for .js/.jsx
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  moduleFileExtensions: ['js', 'jsx', 'json'],
};
