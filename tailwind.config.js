/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                agro: {
                    green: "#2D5A27",
                    forest: "#193B2C",
                    earth: "#4A3728",
                    grain: "#E6B325",
                    sand: "#E4E9E2",
                    cream: "#FEFCE8",
                }
            },
            fontFamily: {
                primary: ['ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
                display: ['ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
