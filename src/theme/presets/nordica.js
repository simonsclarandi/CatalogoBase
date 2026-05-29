const nordica = {
  palette: {
    mode: 'light',

    primary: {
      main: '#D8C3A5',
      light: '#F7F5F0',
      dark: '#B89F7A',
      contrastText: '#2E2E2E',
    },

    secondary: {
      main: '#8E7C68',
      light: '#B7A38F',
      dark: '#6D5C4A',
      contrastText: '#FFFFFF',
    },

    background: {
      default: '#F7F5F0',
      paper: '#FFFFFF',
    },

    text: {
      primary: '#1A1A2E',
      secondary: '#6B6B80',
    },

    divider: '#ECE7DF',

    success: {
      main: '#25D366',
    },

    error: {
      main: '#D84C4C',
    },
  },

  typography: {
    fontFamily: '"Poppins", sans-serif',

    h1: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 800,
    },

    h2: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 700,
    },

    h3: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 700,
    },

    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 16,
  },

  custom: {
    navbar: {
      background: 'rgba(247,245,240,0.82)',

      blur: 'blur(14px)',

      border: '1px solid rgba(0,0,0,0.06)',
    },

    hero: {
      overlay:
        'linear-gradient(90deg, rgba(24,20,16,0.78) 0%, rgba(24,20,16,0.38) 45%, rgba(24,20,16,0.15) 100%)',

      blur: 'rgba(255,255,255,0.08)',

      buttonGradient:
        'linear-gradient(135deg, #D8C3A5 0%, #CBB397 100%)',
    },

    cards: {
      hover:
        '0 20px 50px rgba(0,0,0,0.12)',

      default:
        '0 6px 20px rgba(0,0,0,0.05)',

      border: '#ECE7DF',

      softBackground: '#FAF7F2',
    },

    footer: {
      background: '#FFFFFF',
    },

    chips: {
      activeBg: '#D8C3A5',

      activeColor: '#2E2E2E',

      defaultBg: '#FFFFFF',

      defaultColor: '#6B6B6B',

      hoverBg: '#F5F1EB',
    },

    grid: {
      spacing: 4,
    },
  },
};

export default nordica;