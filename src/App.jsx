import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';

import {
  ThemeProvider,
  CssBaseline,
  Box,
} from '@mui/material';

import createAppTheme from './theme/createAppTheme';

import { STORE_CONFIG } from './config/store';

import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';

import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import WhatsappFloating from './components/WhatsappFloating';

import CatalogPage from './pages/CatalogPage';
import ProductDetail from './pages/ProductDetail';
import AdminPage from './pages/AdminPage';

import LoginGate from './auth/LoginGate';

const theme = createAppTheme(
  STORE_CONFIG.theme.preset
);

function Layout() {
  const location = useLocation();

  const isAdmin =
    location.pathname.startsWith('/admin');

  return (
    <Box
      sx={{
        minHeight: '100vh',

        display: 'flex',

        flexDirection: 'column',

        bgcolor: 'background.default',
      }}
    >
      {/* SOLO catálogo */}
      {!isAdmin && (
        <>
          <Navbar />
          <CartDrawer />
        </>
      )}

      {/* CONTENIDO */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
        }}
      >
        <Routes>
          <Route
            path="/"
            element={<CatalogPage />}
          />

          <Route
            path="/product/:id"
            element={<ProductDetail />}
          />

          <Route
            path="/admin"
            element={
              <LoginGate>
                <AdminPage />
              </LoginGate>
            }
          />
        </Routes>
      </Box>

      {/* SOLO catálogo */}
      {!isAdmin && (
        <>
          <Footer />
          <WhatsappFloating />
        </>
      )}
    </Box>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <ProductProvider>
        <CartProvider>
          <BrowserRouter>
            <Layout />
          </BrowserRouter>
        </CartProvider>
      </ProductProvider>
    </ThemeProvider>
  );
}