export default {
    env: {
        node: true,
    },
    extends: ['next/core-web-vitals', 'plugin:prettier/recommended'],
    rules: {
        'prettier/prettier': ['warn'],
    },
    overrides: [
        {
            files: ['*.spec.tsx'],
        },
    ],
}
