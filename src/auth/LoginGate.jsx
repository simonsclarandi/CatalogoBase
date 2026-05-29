import {
  Box,
  Button,
  Typography,
  Alert,
  CircularProgress,
  Paper,
  Fade,
} from '@mui/material';

import GoogleIcon from '@mui/icons-material/Google';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

import { useAuth } from './useAuth';

import { STORE_CONFIG } from '../config/store';

export default function LoginGate({ children }) {
  const { user, loading, login, error } = useAuth();

  // ─────────────────────────────────────────────────────────
  // LOADING
  // ─────────────────────────────────────────────────────────
  if (loading) {
    return (
      <Box
        sx={{
          minHeight: '100vh',

          display: 'flex',

          alignItems: 'center',

          justifyContent: 'center',

          flexDirection: 'column',

          gap: 3,

          bgcolor: 'background.default',
        }}
      >
        <CircularProgress
          size={42}
          thickness={4}
        />

        <Typography
          variant="body2"
          color="text.secondary"
        >
          Verificando sesión...
        </Typography>
      </Box>
    );
  }

  // ─────────────────────────────────────────────────────────
  // USER AUTHORIZED
  // ─────────────────────────────────────────────────────────
  if (user) return children;

  // ─────────────────────────────────────────────────────────
  // LOGIN SCREEN
  // ─────────────────────────────────────────────────────────
  return (
    <Box
      sx={{
        minHeight: '100vh',

        display: 'flex',

        alignItems: 'center',

        justifyContent: 'center',

        px: 2,

        py: 4,

        background:
          'linear-gradient(135deg, #F7F5F0 0%, #EFE7DC 100%)',
      }}
    >
      <Fade in timeout={500}>
        <Paper
          elevation={0}
          sx={{
            width: '100%',

            maxWidth: 420,

            p: {
              xs: 4,
              sm: 5,
            },

            borderRadius: 5,

            textAlign: 'center',

            background: 'rgba(255,255,255,0.78)',

            backdropFilter: 'blur(18px)',

            border: '1px solid rgba(255,255,255,0.55)',

            boxShadow:
              '0 12px 40px rgba(0,0,0,0.08)',
          }}
        >
          {/* Icon */}
          <Box
            sx={{
              width: 74,

              height: 74,

              borderRadius: '50%',

              bgcolor: 'primary.main',

              display: 'flex',

              alignItems: 'center',

              justifyContent: 'center',

              mx: 'auto',

              mb: 3,

              boxShadow:
                '0 8px 24px rgba(216,195,165,0.45)',
            }}
          >
            <LockOutlinedIcon
              sx={{
                color: '#fff',
                fontSize: 34,
              }}
            />
          </Box>

          {/* Title */}
          <Typography
            variant="h4"
            sx={{
              mb: 1,
            }}
          >
            Panel de administración
          </Typography>

          {/* Subtitle */}
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 4,

              maxWidth: 280,

              mx: 'auto',

              lineHeight: 1.7,
            }}
          >
            Accedé al panel privado de{' '}
            <strong>{STORE_CONFIG.name}</strong>
          </Typography>

          {/* Error */}
          {error && (
            <Alert
              severity="error"
              sx={{
                mb: 3,

                textAlign: 'left',

                borderRadius: 3,
              }}
            >
              {error}
            </Alert>
          )}

          {/* Google button */}
          <Button
            variant="contained"
            fullWidth
            size="large"
            startIcon={<GoogleIcon />}
            onClick={login}
            sx={{
              bgcolor: '#4285F4',

              color: '#fff',

              py: 1.5,

              borderRadius: 3,

              fontSize: '0.98rem',

              transition: 'all 0.25s ease',

              boxShadow:
                '0 8px 24px rgba(66,133,244,0.28)',

              '&:hover': {
                bgcolor: '#3367D6',

                transform: 'translateY(-2px)',

                boxShadow:
                  '0 12px 30px rgba(66,133,244,0.38)',
              },
            }}
          >
            Continuar con Google
          </Button>

          {/* Footer */}
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              display: 'block',

              mt: 3,

              lineHeight: 1.7,
            }}
          >
            Solo usuarios autorizados pueden acceder al panel.
          </Typography>
        </Paper>
      </Fade>
    </Box>
  );
}