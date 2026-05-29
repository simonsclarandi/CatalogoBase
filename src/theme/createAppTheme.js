import { createTheme } from '@mui/material/styles';

import nordica from './presets/nordica';
import minimal from './presets/minimal';

const presets = {
  nordica,
  minimal,
};

export default function createAppTheme(preset = 'nordica') {
  const selectedPreset =
    presets[preset] || presets.nordica;

  return createTheme({
    ...selectedPreset,

    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            scrollbarWidth: 'thin',
          },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            overflow: 'hidden',

            transition:
              'transform .3s ease, box-shadow .3s ease',
          },
        },
      },

      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius:
              selectedPreset.shape.borderRadius,

            padding: '12px 24px',

            boxShadow: 'none',
          },
        },
      },
    },
  });
}