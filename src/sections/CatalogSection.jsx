import {
  Container,
  Grid,
  Typography,
  Box,
  Fade,
} from '@mui/material';

import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import CategoryFilter from '../components/CategoryFilter';

import { STORE_CONFIG } from '../config/store';

const { catalog } = STORE_CONFIG;
import { useTheme } from '@mui/material/styles';

export default function CatalogSection({
  catalogRef,
  categories,
  category,
  setCategory,
  filtered,
  loading,
}) {
    const theme = useTheme();
  return (
    <Container
      ref={catalogRef}
      maxWidth="lg"
      sx={{
        pb: 12,
      }}
    >
      {/* HEADER */}
      <Box
        sx={{
          mb: 5,

          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',

          flexWrap: 'wrap',

          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="h3"
            sx={{
              fontSize: {
                xs: '2rem',
                md: '3rem',
              },

              lineHeight: 1,

              mb: 1,
            }}
          >
            {catalog.title}
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
          >
            {catalog.subtitle}
          </Typography>
        </Box>

        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
          }}
        >
          {filtered.length} productos
        </Typography>
      </Box>

      {/* CATEGORÍAS */}
      <Box sx={{ mb: 5 }}>
        <CategoryFilter
          categories={categories}
          selected={category}
          onChange={setCategory}
        />
      </Box>

      {/* LOADING */}
      {loading ? (
        <Grid container spacing={theme.custom.grid.spacing}>
          {[...Array(8)].map((_, i) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              lg={3}
              key={i}
            >
              <ProductCardSkeleton />
            </Grid>
          ))}
        </Grid>
      ) : filtered.length === 0 ? (
        <Box
          sx={{
            textAlign: 'center',

            py: 12,

            color: 'text.secondary',
          }}
        >
          <Typography
            variant="h5"
            sx={{
              mb: 1,

              fontWeight: 600,
            }}
          >
            No encontramos productos
          </Typography>

          <Typography variant="body1">
            Probá otra búsqueda o categoría.
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={theme.custom.grid.spacing}>
          {filtered.map((product, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              lg={3}
              key={product.id}
            >
              <Fade
                in
                timeout={300 + index * 80}
              >
                <div>
                  <ProductCard product={product} />
                </div>
              </Fade>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}