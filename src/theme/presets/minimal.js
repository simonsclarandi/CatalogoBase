const minimal = {
  palette: {
    mode: 'light',

    primary: {
      main: '#111111',
      contrastText: '#FFFFFF',
    },

    secondary: {
      main: '#666666',
    },

    background: {
      default: '#FFFFFF',
      paper: '#FAFAFA',
    },

    text: {
      primary: '#111111',
      secondary: '#666666',
    },

    divider: '#EEEEEE',
  },

  typography: {
    fontFamily: '"Inter", sans-serif',

    h1: {
      fontWeight: 800,
    },

    h2: {
      fontWeight: 700,
    },

    h3: {
      fontWeight: 700,
    },

    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 10,
  },

  custom: {
    navbar: {
      background: 'rgba(255,255,255,0.82)',

      blur: 'blur(10px)',

      border: '1px solid rgba(0,0,0,0.04)',
    },

    hero: {
      overlay:
        'linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.25) 100%)',

      blur: 'rgba(255,255,255,0.05)',

      buttonGradient:
        'linear-gradient(135deg, #111111 0%, #2B2B2B 100%)',
    },

    cards: {
      hover:
        '0 14px 40px rgba(0,0,0,0.08)',

      border: '#EEEEEE',

      softBackground: '#F7F7F7',
    },

    footer: {
      background: '#FFFFFF',
    },

    chips: {
      activeBg: '#111111',

      activeColor: '#FFFFFF',

      defaultBg: '#FFFFFF',

      defaultColor: '#666666',

      hoverBg: '#F3F3F3',
    },

    grid: {
      spacing: 3,
    },
  },
};

export default minimal;