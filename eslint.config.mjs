import js from '@eslint/js';
export default [
  { ignores: ['node_modules/'] },
  js.configs.recommended,
  { rules: { 'no-console': 'off', 'no-unused-vars': 'error' } },
];
