/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./popup.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                reddit: {
                    orange: '#FF4500',
                    dark: '#1A1A1B',
                    light: '#FFFFFF',
                },
                sentiment: {
                    positive: '#10B981',
                    negative: '#EF4444',
                    neutral: '#6B7280',
                }
            },
            animation: {
                'fade-in': 'fadeIn 0.3s ease-out',
                'slide-up': 'slideUp 0.3s ease-out',
                'shake': 'shake 0.4s ease-in-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(10px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                shake: {
                    '0%, 100%': { transform: 'translateX(0)' },
                    '25%': { transform: 'translateX(-5px)' },
                    '75%': { transform: 'translateX(5px)' },
                }
            }
        },
    },
    plugins: [],
    darkMode: 'class',
}
