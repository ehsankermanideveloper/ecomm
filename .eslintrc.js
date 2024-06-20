module.exports = {
  env: {
    node: true,
  },
  extends: [
    'molindo/typescript',
    'molindo/react',
    'molindo/tailwind',
    'plugin:@next/next/recommended',
  ],
  rules: {
    'prettier/prettier': ['off'],
  },
  overrides: [
    {
      files: ['*.spec.tsx'],
      rules: {
        'import/no-extraneous-dependencies': 'off',
        'no-restricted-imports': [
          'error',
          {
            name: 'next/link',
            message: 'Please import from `@/navigation` instead.'
          },
          {
            name: 'next/navigation',
            importNames: ['redirect', 'permanentRedirect', 'useRouter', 'usePathname'],
            message: 'Please import from `@/navigation` instead.'
          }
        ]
      },
    },
  ],
};
