/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0f172a', // Slate 900
                surface: '#1e293b', // Slate 800
                primary: '#3b82f6', // Blue 500
                secondary: '#8b5cf6', // Violet 500
                accent: '#06b6d4', // Cyan 500
                glass: 'rgba(255, 255, 255, 0.1)',
                'glass-hover': 'rgba(255, 255, 255, 0.15)',
                'glass-border': 'rgba(255, 255, 255, 0.1)',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },
    plugins: [],
}
