/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                terminal: {
                    black: '#0c0c0c',
                    green: '#00ff00',
                    dim: '#00cc00',
                    gray: '#333333',
                }
            },
            fontFamily: {
                mono: ['"Fira Code"', '"Courier New"', 'Courier', 'monospace'],
            },
            animation: {
                cursor: 'cursor .75s step-end infinite',
            },
            keyframes: {
                cursor: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0' },
                }
            }
        },
    },
    plugins: [],
}
