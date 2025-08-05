/** @type {import("prettier").Config} */

const config = {
  plugins: ["prettier-plugin-tailwindcss"],
  printWidth: 80,
  trailingComma: 'all',
  endOfLine: 'auto',
  singleQuote: true,
  tabWidth: 2,
};

module.exports = config;
