//  @ts-check

import { tanstackConfig } from '@tanstack/eslint-config';
import react from 'eslint-plugin-react';

export default [
  ...tanstackConfig,
  {
    ignores: ['vite.config.ts'],
  },
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      react,
    },
    rules: {
      semi: ['error', 'always'],
      'react/function-component-definition': [
        'error',
        {
          namedComponents: 'arrow-function',
          unnamedComponents: 'arrow-function',
        },
      ],
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
];
