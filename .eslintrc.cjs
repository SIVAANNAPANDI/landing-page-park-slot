module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    '@eslint/js/recommended',
    'plugin:react-hooks/recommended',
    'plugin:react-refresh/verify-hooks'
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  plugins: ['react-hooks', 'react-refresh'],
  settings: { react: { version: 'detect' } },
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: { jsx: true }
  },
  rules: {
    'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }]
  }
}

