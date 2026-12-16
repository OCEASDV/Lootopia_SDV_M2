import js from '@eslint/js';
import ts from 'typescript-eslint';

export default [
  { ignores: ['**/dist/**', '**/.expo/**', '**/coverage/**', 'frontend/android/**', 'frontend/ios/**'] },
  js.configs.recommended,
  ...ts.configs.recommended,
];
