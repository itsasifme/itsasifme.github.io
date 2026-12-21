// Lint rules: the recommended sets for JavaScript, TypeScript and Astro,
// plus accessibility checks (jsx-a11y) on the Astro markup.
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';
import globals from 'globals';

export default [
    { ignores: ['dist/', '.astro/', 'node_modules/', 'test-results/', 'playwright-report/'] },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    ...astro.configs.recommended,
    ...astro.configs['jsx-a11y-recommended'],
    {
        languageOptions: {
            globals: { ...globals.browser, ...globals.node },
        },
    },
];
