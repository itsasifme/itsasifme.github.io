/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./src/**/*.{astro,md,json,ts}'],
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: { sans: ['Inter', 'sans-serif'] },
            colors: {
                primary: '#2563eb', // Blue-600
                secondary: '#1e293b', // Slate-800
                dark: '#0f172a',
            },
            boxShadow: {
                soft: '0 10px 40px -10px rgba(0,0,0,0.08)',
                badge: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            },
        },
    },
};
