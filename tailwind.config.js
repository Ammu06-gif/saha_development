/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Primary Color Palette
                'safety-orange': '#FF6B00',
                'navy-blue': '#0B3D91',
                'charcoal': '#2D2D2D',
                'charcoal-light': '#3D3D3D',
                // Supporting Colors
                'white-smoke': '#F5F5F5',
                'light-gray': '#E5E5E5',
            },
            fontFamily: {
                'sans': ['Inter', 'Montserrat', 'system-ui', 'sans-serif'],
            },
            fontSize: {
                'display': ['4rem', { lineHeight: '1.1', fontWeight: '800' }],      // 64px
                'heading-xl': ['3rem', { lineHeight: '1.2', fontWeight: '700' }],    // 48px
                'heading-lg': ['2.25rem', { lineHeight: '1.3', fontWeight: '700' }], // 36px
                'heading-md': ['1.875rem', { lineHeight: '1.3', fontWeight: '600' }], // 30px
                'heading-sm': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],  // 24px
                'body-lg': ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }],   // 18px
                'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],          // 16px
                'body-sm': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],   // 14px
            },
            backgroundImage: {
                "gradient-conic": "conic-gradient(var(--conic-position), var(--tw-gradient-stops))",
            },
            borderRadius: {
                'sm': '0.25rem', // 4px - minimal rounding
            },
        },
    },
    plugins: [],
}
