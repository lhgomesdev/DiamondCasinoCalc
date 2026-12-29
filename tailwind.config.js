// Depois de mudar classes, gere o CSS de novo, de dentro desta pasta:
// npx tailwindcss@3.4.17 -o css/tailwind.css --minify
module.exports = {
    content: ["index.html", "js/*.js"],
    theme: {
        extend: {
            fontFamily: {
                oswald: ['Oswald', 'sans-serif'],
                roboto: ['Roboto Condensed', 'sans-serif'],
            },
            colors: {
                'gta-gold': '#F0C850',
                'gta-green': '#4DFF4D',
                'gta-red': '#FF4D4D',
                'gta-bg': 'rgba(10, 10, 10, 0.85)',
            }
        }
    }
};
