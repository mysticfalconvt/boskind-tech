import { defineConfig, globalIgnores } from 'eslint/config';
import next from 'eslint-config-next';
import nextTypescript from 'eslint-config-next/typescript';
import jest from 'eslint-plugin-jest';
import unusedImports from 'eslint-plugin-unused-imports';
import prettier from 'eslint-config-prettier';

export default defineConfig([
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'lib/db/migrations/**']),
  ...next,
  ...nextTypescript,
  {
    files: ['**/__tests__/**', '**/*.test.*'],
    ...jest.configs['flat/recommended'],
  },
  {
    plugins: { 'unused-imports': unusedImports },
    rules: {
      'no-unused-vars': 'off',
      'unused-imports/no-unused-imports': 'error',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'import/order': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      'react/no-unescaped-entities': 'off',
      // Only affects React DevTools labels for memo/forwardRef components.
      'react/display-name': 'off',
      // React Compiler rules from eslint-plugin-react-hooks 7: advisory here.
      'react-hooks/static-components': 'warn',
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/purity': 'warn',
      'react-hooks/immutability': 'warn',
      'react-hooks/preserve-manual-memoization': 'warn',
      'react-hooks/refs': 'warn',
    },
  },
  {
    // Demo pages export lowercase-named components (e.g. `fizzBuzz`), which
    // the hooks rule doesn't recognise as components.
    files: ['pages/demos/**'],
    rules: { 'react-hooks/rules-of-hooks': 'off' },
  },
  // Formatting is Prettier's job; switch off ESLint rules that conflict.
  prettier,
]);
