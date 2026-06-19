export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        leaf: '#24a148',
        forest: '#0b3d2e',
        mint: '#dff8e8',
        soil: '#7a5c3e',
        sky: '#d8efff',
      },
      boxShadow: {
        soft: '0 18px 60px rgba(8, 61, 46, 0.12)',
      },
    },
  },
  plugins: [],
};
