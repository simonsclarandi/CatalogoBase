import { useParams, useNavigate } from 'react-router-dom';

import {
  Container,
  Grid,
  Typography,
  Button,
  Box,
  Chip,
  Divider,
  Alert,
  Stack,
} from '@mui/material';

import ProductInfoSection from '../sections/ProductInfoSection';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';

import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';

import { formatCurrency } from '../utils/whatsapp';

import { STORE_CONFIG } from '../config/store';

const FALLBACK_IMG =
  'https://via.placeholder.com/800x1000?text=Sin+imagen';

const { productPage } = STORE_CONFIG;

export default function ProductDetail() {
  const { id } = useParams();

  const navigate = useNavigate();

  const { products } = useProducts();

  const { addToCart } = useCart();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <Container
        sx={{
          py: 10,
          textAlign: 'center',
        }}
      >
        <Alert severity="warning">
          Producto no encontrado.
        </Alert>

        <Button
          variant="contained"
          sx={{ mt: 3 }}
          onClick={() => navigate('/')}
        >
          Volver al catálogo
        </Button>
      </Container>
    );
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',

        py: {
          xs: 4,
          md: 8,
        },
      }}
    >
      <Container maxWidth="xl">
        {/* VOLVER */}
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
          sx={{
            mb: 4,

            color: 'text.secondary',

            '&:hover': {
              backgroundColor: 'transparent',
              color: 'text.primary',
            },
          }}
        >
          Volver
        </Button>

        <Grid
          container
          spacing={{
            xs: 5,
            md: 8,
          }}
        >
          {/* IMAGEN */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                position: {
                  md: 'sticky',
                },

                top: 110,
              }}
            >
              <Box
                component="img"
                src={product.image || FALLBACK_IMG}
                alt={product.name}
                onError={(e) => {
                  e.target.src = FALLBACK_IMG;
                }}
                sx={{
                  width: '100%',

                  height: {
                    xs: 420,
                    md: 720,
                  },

                  objectFit: 'cover',

                  borderRadius: 6,

                  backgroundColor: theme.palette.background.paper,

                  boxShadow:
                    '0 18px 50px rgba(0,0,0,0.10)',

                  transition: 'transform .35s ease',

                  '&:hover': {
                    transform: 'scale(1.01)',
                  },
                }}
              />
            </Box>
          </Grid>

          {/* INFO */}
          <Grid item xs={12} md={6}>
            <ProductInfoSection
              product={product}
              addToCart={addToCart}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}