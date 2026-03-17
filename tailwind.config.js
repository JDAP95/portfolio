import typography from '@tailwindcss/typography';

export default {
    content: [
        "./src/**/*.{astro,js,ts,jsx,tsx,vue,svelte}",
    ],
    theme: {
        extend: {},
    },
    plugins: [typography],
};