export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
        surface: '#F8FAFC',
        surfaceDark: '#0F172A'
      },
      boxShadow: {
        card: '0 28px 70px rgba(15, 23, 42, 0.08)',
        glow: '0 0 0 1px rgba(37, 99, 235, 0.08), 0 18px 64px rgba(15, 23, 42, 0.12)'
      },
      backgroundImage: {
        'soft-radial': 'radial-gradient(circle at top left, rgba(37, 99, 235, 0.16), transparent 34%)'
      }
    }
  },
  plugins: []
}
