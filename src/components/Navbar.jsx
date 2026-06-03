import { useEffect, useState } from 'react';

import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Box,
  Button,
  Container,
  Avatar,
} from '@mui/material';

import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

import StorefrontIcon from '@mui/icons-material/Storefront';

import { useCart } from '../context/CartContext';

import { useAuth } from '../auth/useAuth';

import { useTheme } from '@mui/material/styles';

import {
  useNavigate,
  useLocation,
} from 'react-router-dom';

import { STORE_CONFIG } from '../config/store';

export default function Navbar() {

  const theme = useTheme();
  const { totalItems, setIsOpen } = useCart();

  const { user } = useAuth();

  const navigate = useNavigate();

  const location = useLocation();

  const isAdmin =
    location.pathname === '/admin';

  const [scrolled, setScrolled] =
    useState(false);

  const { business, navbar } = STORE_CONFIG;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener(
      'scroll',
      handleScroll
    );

    return () =>
      window.removeEventListener(
        'scroll',
        handleScroll
      );
  }, []);

  const isHome =
    location.pathname === '/';

  const isTransparent =
    isHome &&
    navbar.transparentOnTop &&
    !scrolled;

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: isTransparent
          ? 'transparent'
          : theme.custom.navbar.background,

        backdropFilter:
          navbar.blur && !isTransparent
            ? theme.custom.navbar.blur
            : 'none',

        borderBottom: isTransparent
          ? '1px solid transparent'
          : theme.custom.navbar.border,

        transition: 'all .3s ease',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{
            gap: 1,

            minHeight: {
              xs: 74,
              md: 88,
            },
          }}
        >
          {/* LOGO */}
          {navbar.showLogo && (
            <Avatar
              src={business.logo}
              alt={business.name}
              onClick={() => navigate('/')}
              sx={{
                mr: 1.5,

                width: 42,
                height: 42,

                cursor: 'pointer',

                border: isTransparent
                  ? '2px solid rgba(255,255,255,.8)'
                  : '2px solid #8E7C68',

                transition: 'all .3s ease',

                '&:hover': {
                  transform: 'scale(1.05)',
                },
              }}
            />
          )}

          {/* BRAND */}
          <Typography
            variant="h5"
            onClick={() => navigate('/')}
            sx={{
              flexGrow: 1,

              cursor: 'pointer',

              fontFamily:
                '"Playfair Display", serif',

              fontWeight: 700,

              letterSpacing: '-0.02em',

              color: isTransparent
                ? 'white'
                : 'text.primary',

              transition: 'all .3s ease',
            }}
          >
            {business.name}
          </Typography>

          {/* ADMIN */}
            <Box
              sx={{
                display: {
                  xs: 'block',
                  sm: 'block',
                },
              }}
            >
              {isAdmin ? (
                <Button
                  startIcon={<StorefrontIcon />}
                  onClick={() => navigate('/')}
                  sx={{
                    color: isTransparent
                      ? 'rgba(255,255,255,.85)'
                      : 'text.secondary',
                  }}
                >
                  Ver catálogo
                </Button>
              ) : (
                <Button
                  startIcon={
                    <AdminPanelSettingsIcon />
                  }
                  onClick={() =>
                    navigate('/admin')
                  }
                  sx={{
                    color: isTransparent
                      ? 'rgba(255,255,255,.85)'
                      : 'text.secondary',
                  }}
                >
                  Admin
                </Button>
              )}
            </Box>
          

          {/* CART */}
          {!isAdmin && (
            <IconButton
              onClick={() => setIsOpen(true)}
              sx={{
                color: isTransparent
                  ? 'white'
                  : 'text.primary',

                ml: 1,

                bgcolor: isTransparent
                  ? 'rgba(255,255,255,.12)'
                  : '#F1ECE5',

                backdropFilter: 'blur(8px)',

                border: '1px solid',

                borderColor: isTransparent
                  ? 'rgba(255,255,255,.18)'
                  : 'rgba(0,0,0,.05)',

                transition: 'all .25s ease',

                '&:hover': {
                  bgcolor: isTransparent
                    ? 'rgba(255,255,255,.2)'
                    : '#E5D7C5',
                },
              }}
            >
              <Badge
                badgeContent={totalItems}
                color="secondary"
              >
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}