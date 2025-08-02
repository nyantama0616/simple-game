//  @ts-check

import { tanstackConfig } from '@tanstack/eslint-config';

export default [
  ...tanstackConfig,
  {
    ignores: ['vite.config.ts'],
  },
  {
    files: ['**/*.ts'],
    rules: {
      semi: ['error', 'always'],
    },
  },
];
