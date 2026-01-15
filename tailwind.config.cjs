module.exports = {
  content: [
    './index.html',
    './index.tsx',
    './App.tsx',
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        ricoh: {
          red: '#CF142B',
          dark: '#333333',
          gray: '#F5F5F5',
          tagline: '#717171'
        }
      }
    }
  },
  plugins: []
};
