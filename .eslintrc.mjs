// eslint-disable-next-line

export default {
    env: {
        node: true,
    },
    extends: ['next/core-web-vitals', 'plugin:prettier/recommended'],
    rules: {
        'prettier/prettier': ['warn'],
        'no-console': 'off',
        'no-unused-vars': 'off',
        'react/prop-types': 'off',
    },
    overrides: [
        {
            files: ['*.spec.tsx'],
            rules: {
                'no-undef': 'off',
            },
        },
    ],
}
