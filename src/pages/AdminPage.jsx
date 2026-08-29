import { useState, useMemo } from 'react';

import { useNavigate } from 'react-router-dom';

import {
  Container,
  Typography,
  Box,
  Button,
  TextField,
  Grid,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  Chip,
  InputAdornment,
  Tooltip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  Avatar,
  FormControlLabel,
  Checkbox,
  MenuItem,
  Select,
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';
import InventoryIcon from '@mui/icons-material/Inventory';
import LogoutIcon from '@mui/icons-material/Logout';
import SearchIcon from '@mui/icons-material/Search';
import StorefrontIcon from '@mui/icons-material/Storefront';

import { useProducts } from '../context/ProductContext';
import { useAuth } from '../auth/useAuth';
import { formatCurrency } from '../utils/whatsapp';

import { storageService }
from '../services/storageService';

const ROWS_PER_PAGE_OPTIONS = [10, 25, 50];

const EMPTY_FORM = {
  name: '',
  description: '',
  price: '',
  comparePrice: '',

  category: '',
  image: '',
  stock: '',

  gallery: '',

  featured: false,

  installmentText: '',

  material: '',
  dimensions: '',

  promotion: '',

  promotions: '',

  imagePath: '',

  galleryPaths: [],
};

export default function AdminPage() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    getCategories,
  } = useProducts();

  const {
    user,
    logout,
  } = useAuth();

  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM);

  const [editingId, setEditingId] = useState(null);

  const [dialogOpen, setDialogOpen] = useState(false);

  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  const [tableSearch, setTableSearch] = useState('');

  const [page, setPage] = useState(0);

  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [imageError, setImageError] = useState('');

  const [uploadingImage, setUploadingImage] =
  useState(false);

  const [uploadingGallery, setUploadingGallery] =
  useState(false);

  const showSnack = (
    message,
    severity = 'success'
  ) => {
    setSnackbar({
      open: true,
      message,
      severity,
    });
  };

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setImageError('');
    setDialogOpen(true);
  };

  const openEdit = (product) => {
    setForm({
      ...product,

      price: String(product.price),

      comparePrice: String(
        product.comparePrice || ''
      ),

      stock: String(product.stock ?? ''),

      gallery: Array.isArray(product.gallery)
        ? product.gallery.join(',')
        : '',

      promotions: Array.isArray(product.promotions)
        ? product.promotions.join(',')
        : product.promotions || '',
    });

    setEditingId(product.id);

    setImageError('');

    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setForm(EMPTY_FORM);
    setEditingId(null);
    setImageError('');
  };

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    if (e.target.name === 'image') {
      setImageError('');
    }
  };

  const validateImage = () =>
    new Promise((resolve) => {
      if (!form.image) {
        resolve(true);
        return;
      }

      const img = new Image();

      img.onload = () => resolve(true);

      img.onerror = () => resolve(false);

      img.src = form.image;
    });

  const handleSave = async () => {
    if (!form.name.trim()) {
      showSnack(
        'El nombre es obligatorio',
        'error'
      );
      return;
    }

    if (
      !form.price ||
      isNaN(Number(form.price))
    ) {
      showSnack(
        'Ingresá un precio válido',
        'error'
      );
      return;
    }

    if (form.image) {
      const valid = await validateImage();

      if (!valid) {
        setImageError(
          'La URL no carga ninguna imagen. Verificá el enlace.'
        );
        return;
      }
    }

    const payload = {
      ...form,
      price: Number(form.price),
      comparePrice:
        form.comparePrice
          ? Number(form.comparePrice)
          : null,
      stock: Number(form.stock || 0),
      gallery: Array.isArray(form.gallery)
        ? form.gallery
        : form.gallery
            ?.split(',')
            .map((img) => img.trim())
            .filter(Boolean) || [],
      promotions: Array.isArray(form.promotions)
        ? form.promotions
        : form.promotions
            ?.split(',')
            .map((promo) => promo.trim())
            .filter(Boolean) || [],
      imagePath: form.imagePath || '',
      galleryPaths:
        form.galleryPaths || [],
    };

    if (editingId) {
      const oldProduct =
        products.find(
          p => p.id === editingId
        );

      updateProduct(
        editingId,
        oldProduct,
        payload
      );

      showSnack(
        'Producto actualizado correctamente'
      );
    } else {
      addProduct(payload);

      showSnack(
        'Producto agregado al catálogo'
      );
    }

    closeDialog();
  };

  const handleDelete = (product) => {
    deleteProduct(product.id, product);

    setDeleteConfirm(null);

    showSnack(
      'Producto eliminado',
      'info'
    );
  };

  const handleImageUpload =
    async (e) => {

      const file =
        e.target.files?.[0];

      if (!file) return;

      try {

        setUploadingImage(true);

        const result =
          await storageService.uploadImage(
            file
          );

        setForm(prev => ({
          ...prev,
          image: result.url,
          imagePath: result.path,
        }));

        showSnack(
          'Imagen subida correctamente'
        );

      } catch {

        showSnack(
          'Error al subir imagen',
          'error'
        );

      } finally {

        setUploadingImage(false);

      }
  };

  const handleGalleryUpload =
    async (e) => {

      const files =
        Array.from(
          e.target.files || []
        );

      if (!files.length) return;

      try {

        setUploadingGallery(true);

        const uploadedFiles =
          await Promise.all(
            files.map(file =>
              storageService.uploadImage(
                file
              )
            )
          );

        setForm(prev => {

          const currentGallery =
            Array.isArray(prev.gallery)
              ? prev.gallery
              : prev.gallery
                  ?.split(',')
                  .filter(Boolean) || [];

          return {
            ...prev,
            gallery: [
              ...currentGallery,
              ...urls,
            ].join(','),

            galleryPaths: [
              ...(prev.galleryPaths || []),
              ...paths,
            ],
          };
        });

        const urls =
          uploadedFiles.map(
            item => item.url
          );

        const paths =
          uploadedFiles.map(
            item => item.path
          );

        showSnack(
          `${uploadedFiles.length} imágenes cargadas`
        );

      } catch {

        showSnack(
          'Error al subir galería',
          'error'
        );

      } finally {

        setUploadingGallery(false);

      }
  };

  const filteredProducts = useMemo(() => {
    if (!tableSearch) return products;

    const q = tableSearch.toLowerCase();

    return products.filter(
      (p) =>
        p.name
          .toLowerCase()
          .includes(q) ||
        p.category
          ?.toLowerCase()
          .includes(q)
    );
  }, [products, tableSearch]);

  const paginatedProducts =
    filteredProducts.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage
    );

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        pb: 6,
      }}
    >
      {/* HEADER */}
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 20,

          background:
            'linear-gradient(135deg, #D8C3A5 0%, #CBB394 100%)',

          color: '#2E2E2E',

          py: 3,

          borderBottom:
            '1px solid #E8DED1',

          mb: 4,
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent:
                'space-between',

              flexWrap: 'wrap',

              gap: 2,
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
              }}
            >
              <InventoryIcon
                sx={{
                  fontSize: 32,
                }}
              />

              <Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    color: '#2E2E2E',
                  }}
                >
                  Panel de administración
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    opacity: 0.75,
                    color: '#2E2E2E',
                  }}
                >
                  {
                    products.length
                  }{' '}
                  productos en el catálogo
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                flexWrap: 'wrap',
              }}
            >
              {/* USER */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,

                  bgcolor:
                    'rgba(255,255,255,0.35)',

                  px: 2,
                  py: 0.75,

                  borderRadius: 10,
                }}
              >
                <Avatar
                  src={user?.photoURL}
                  sx={{
                    width: 30,
                    height: 30,
                  }}
                />

                <Typography
                  variant="body2"
                >
                  {user?.email}
                </Typography>
              </Box>

              {/* LOGOUT */}
              <Button
                variant="outlined"
                startIcon={<LogoutIcon />}
                onClick={logout}
                sx={{
                  color: '#2E2E2E',

                  borderColor:
                    'rgba(46,46,46,0.2)',

                  '&:hover': {
                    borderColor:
                      '#2E2E2E',
                    backgroundColor:
                      'rgba(255,255,255,0.35)',
                  },
                }}
              >
                Salir
              </Button>

            {/* HOME */}  
              <Button
                variant="outlined"
                startIcon={<StorefrontIcon />}
                onClick={() => navigate('/')}
                sx={{
                  color: '#2E2E2E',
                  borderColor: 'rgba(46,46,46,0.2)',

                  '&:hover': {
                    borderColor: '#2E2E2E',
                    backgroundColor: 'rgba(255,255,255,0.35)',
                  },
                }}
              >
                Pagina Principal
              </Button>

              {/* CREATE */}
              <Button
                variant="contained"
                color="secondary"
                startIcon={<AddIcon />}
                onClick={openCreate}
                sx={{
                  px: 3,
                  fontWeight: 700,
                }}
              >
                Nuevo producto
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg">

        <Grid
          container
          spacing={2}
          sx={{ mb: 4 }}
        >
          <Grid item xs={6} md={3}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h4">
                {products.length}
              </Typography>
              <Typography>
                Productos
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={6} md={3}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h4">
                {
                  products.filter(
                    p => p.featured
                  ).length
                }
              </Typography>
              <Typography>
                Destacados
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={6} md={3}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h4">
                {
                  products.filter(
                    p => p.stock === 0
                  ).length
                }
              </Typography>
              <Typography>
                Sin stock
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={6} md={3}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h4">
                {getCategories().length - 1}
              </Typography>
              <Typography>
                Categorías
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* SEARCH */}
        <Box sx={{ mb: 2 }}>
          <TextField
            placeholder="Buscar en el catálogo..."
            value={tableSearch}
            onChange={(e) => {
              setTableSearch(
                e.target.value
              );

              setPage(0);
            }}
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
            sx={{
              maxWidth: 340,
              bgcolor:
                'background.paper',
            }}
          />
        </Box>

        {/* EMPTY */}
        {products.length === 0 ? (
          <Box
            sx={{
              textAlign: 'center',
              py: 10,
            }}
          >
            <Typography
              variant="h6"
              color="text.secondary"
              mb={2}
            >
              No hay productos todavía.
            </Typography>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={openCreate}
            >
              Agregar el primero
            </Button>
          </Box>
        ) : (
          <Paper
            sx={{
              overflow: 'hidden',

              boxShadow:
                '0 6px 24px rgba(0,0,0,0.06)',
            }}
          >
            <TableContainer
              sx={{
                overflowX: 'auto',
              }}
            >
              <Table>
                <TableHead>
                  <TableRow
                    sx={{
                      bgcolor:
                        'primary.main',
                    }}
                  >
                    {[
                      'Imagen',
                      'Producto',
                      'Categoría',
                      'Precio',
                      'Stock',
                      'Acciones',
                    ].map((h) => (
                      <TableCell
                        key={h}
                        sx={{
                          color:
                            '#2E2E2E',

                          fontWeight: 700,

                          fontSize:
                            '0.85rem',

                          py: 1.8,
                        }}
                      >
                        {h}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>

                <TableBody>
                  {paginatedProducts.map(
                    (product) => (
                      <TableRow
                        key={product.id}
                        hover
                      >
                        <TableCell>
                          <Avatar
                            src={
                              product.image
                            }
                            variant="rounded"
                            sx={{
                              width: 56,
                              height: 56,
                            }}
                          />
                        </TableCell>

                        <TableCell>
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 700,
                            }}
                          >
                            {
                              product.name
                            }
                          </Typography>

                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                              display:
                                '-webkit-box',

                              WebkitLineClamp: 1,

                              WebkitBoxOrient:
                                'vertical',

                              overflow:
                                'hidden',

                              maxWidth: 240,
                            }}
                          >
                            {
                              product.description
                            }
                          </Typography>
                        </TableCell>

                        <TableCell>
                          {product.category && (
                            <Chip
                              label={
                                product.category
                              }
                              size="small"
                            />
                          )}
                        </TableCell>

                        <TableCell>
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 800,
                              color:
                                'secondary.main',
                            }}
                          >
                            $
                            {formatCurrency(
                              product.price
                            )}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Chip
                            label={
                              product.stock >
                              0
                                ? product.stock
                                : 'Sin stock'
                            }
                            size="small"
                            color={
                              product.stock >
                              0
                                ? 'success'
                                : 'error'
                            }
                            variant="outlined"
                          />
                        </TableCell>

                        <TableCell>
                          <Box
                            sx={{
                              display:
                                'flex',
                              gap: 0.5,
                            }}
                          >
                            <Tooltip title="Editar">
                              <IconButton
                                size="small"
                                onClick={() =>
                                  openEdit(
                                    product
                                  )
                                }
                              >
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>

                            <Tooltip title="Eliminar">
                              <IconButton
                                size="small"
                                color="error"
                                onClick={() =>
                                  setDeleteConfirm(
                                    product
                                  )
                                }
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    )
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            <TablePagination
              component="div"
              count={
                filteredProducts.length
              }
              page={page}
              onPageChange={(
                _,
                newPage
              ) =>
                setPage(newPage)
              }
              rowsPerPage={
                rowsPerPage
              }
              onRowsPerPageChange={(
                e
              ) => {
                setRowsPerPage(
                  parseInt(
                    e.target.value,
                    10
                  )
                );

                setPage(0);
              }}
              rowsPerPageOptions={
                ROWS_PER_PAGE_OPTIONS
              }
              labelRowsPerPage="Filas:"
              labelDisplayedRows={({
                from,
                to,
                count,
              }) =>
                `${from}-${to} de ${count}`
              }
            />
          </Paper>
        )}
      </Container>

      {/* DIALOG */}
      <Dialog
        open={dialogOpen}
        onClose={closeDialog}
        maxWidth="md"
        fullWidth
        scroll="paper"
        PaperProps={{
          sx: {
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 700,

            background:
              'linear-gradient(135deg, #D8C3A5 0%, #CBB394 100%)',

            color: '#2E2E2E',

            display: 'flex',

            justifyContent:
              'space-between',

            alignItems: 'center',
          }}
        >
          {editingId
            ? 'Editar producto'
            : 'Nuevo producto'}

          <IconButton
            onClick={closeDialog}
            sx={{
              color:
                'rgba(46,46,46,0.7)',
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent
          dividers
          sx={{
            pt: 3,
            pb: 2,
          }}
        >
          <Grid
            container
            spacing={2.5}
          >
            <Grid item xs={12}>
              <TextField
                label="Nombre del producto *"
                name="name"
                value={form.name}
                onChange={
                  handleChange
                }
                fullWidth
                autoFocus
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Descripción"
                name="description"
                value={
                  form.description
                }
                onChange={
                  handleChange
                }
                fullWidth
                multiline
                rows={4}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Precio *"
                name="price"
                value={form.price}
                onChange={
                  handleChange
                }
                fullWidth
                type="number"
                InputProps={{
                  startAdornment:
                    (
                      <InputAdornment position="start">
                        $
                      </InputAdornment>
                    ),
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Precio anterior"

                name="comparePrice"

                value={form.comparePrice}

                onChange={handleChange}

                fullWidth

                type="number"

                helperText="Opcional. Para mostrar descuentos."

                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      $
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Stock"
                name="stock"
                value={form.stock}
                onChange={
                  handleChange
                }
                fullWidth
                type="number"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                select
                label="Categoría"
                name="category"
                value={form.category}
                onChange={handleChange}
                fullWidth
              >
                {[
                  'Velas',
                  'Difusores',
                  'Decoración',
                  'Textiles',
                  'Organización',
                  'Cocina',
                  'Living',
                  'Dormitorio',
                  'Accesorios de baño',
                  'Vasos',
                  'Botellas'
                ].map((cat) => (
                  <MenuItem
                    key={cat}
                    value={cat}
                  >
                    {cat}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="URL de la imagen"
                name="image"
                value={form.image}
                onChange={
                  handleChange
                }
                fullWidth
                error={
                  !!imageError
                }
                helperText={
                  imageError ||
                  'Ingresá la URL de una imagen accesible públicamente'
                }
              />
            </Grid>

            <Grid item xs={12}>
              <Button
                component="label"
                variant="outlined"
                disabled={uploadingImage}
              >
                {uploadingImage
                  ? 'Subiendo...'
                  : 'Subir imagen desde PC'}

                <input
                  hidden
                  type="file"
                  accept="image/*"
                  onChange={
                    handleImageUpload
                  }
                />
              </Button>
            </Grid>

            <Grid item xs={12}>

              <Typography
                variant="subtitle2"
                sx={{ mb: 1 }}
              >
                Galería de imágenes
              </Typography>

              <Button
                component="label"
                variant="outlined"
                disabled={uploadingGallery}
              >
                {uploadingGallery
                  ? 'Subiendo...'
                  : 'Agregar imágenes'}
                
                <input
                  hidden
                  multiple
                  type="file"
                  accept="image/*"
                  onChange={
                    handleGalleryUpload
                  }
                />
              </Button>

            </Grid>

            {form.gallery && (

              <Grid item xs={12}>

                <Box
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 1,
                  }}
                >

                  {form.gallery
                    .split(',')
                    .filter(Boolean)
                    .map((img, index) => (

                      <Box
                        key={index}
                        component="img"
                        src={img}
                        sx={{
                          width: 80,
                          height: 80,
                          objectFit: 'cover',
                          borderRadius: 2,
                          border:
                            '1px solid #ddd',
                        }}
                      />

                  ))}

                </Box>

              </Grid>

            )}

            <Grid item xs={12} md={6}>
              <TextField
                label="Material"
                name="material"
                value={
                  form.material
                }
                onChange={
                  handleChange
                }
                fullWidth
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Dimensiones"
                name="dimensions"
                value={
                  form.dimensions
                }
                onChange={
                  handleChange
                }
                fullWidth
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Texto de cuotas"
                name="installmentText"
                value={
                  form.installmentText
                }
                onChange={
                  handleChange
                }
                fullWidth
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Promociones"
                name="promotions"
                value={form.promotions}
                onChange={handleChange}
                fullWidth
                helperText="Ej: Envío gratis, 3 cuotas sin interés, Más vendido"
              />
            </Grid>

            <FormControlLabel
              control={
                <Checkbox
                  checked={form.featured}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      featured: e.target.checked,
                    }))
                  }
                />
              }
              label="Producto destacado"
            />

            {form.image &&
              !imageError && (
                <Grid item xs={12}>
                  <Box
                    component="img"
                    src={form.image}
                    alt="preview"
                    onError={() =>
                      setImageError(
                        'La URL no carga ninguna imagen.'
                      )
                    }
                    sx={{
                      width: '100%',

                      maxHeight: 260,

                      objectFit:
                        'cover',

                      backgroundColor:
                        '#F5F5F5',

                      borderRadius: 3,

                      border:
                        '1px solid',

                      borderColor:
                        'divider',
                    }}
                  />
                </Grid>
              )}
          </Grid>
        </DialogContent>

        <DialogActions
          sx={{
            p: 3,
            gap: 1,

            borderTop:
              '1px solid',

            borderColor:
              'divider',
          }}
        >
          <Button
            onClick={closeDialog}
            color="inherit"
          >
            Cancelar
          </Button>

          <Button
            variant="contained"
            startIcon={<SaveIcon />}
            onClick={handleSave}
          >
            {editingId
              ? 'Guardar cambios'
              : 'Crear producto'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* DELETE DIALOG */}
      <Dialog
        open={!!deleteConfirm}
        onClose={() =>
          setDeleteConfirm(null)
        }
      >
        <DialogTitle>
          Eliminar producto
        </DialogTitle>

        <DialogContent>
          <Typography>
            ¿Eliminar{' '}
            <strong>
              {
                deleteConfirm?.name
              }
            </strong>
            ?
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() =>
              setDeleteConfirm(null)
            }
          >
            Cancelar
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={() =>
              handleDelete(
                deleteConfirm
              )
            }
          >
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>

      {/* SNACKBAR */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() =>
          setSnackbar((s) => ({
            ...s,
            open: false,
          }))
        }
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center',
        }}
      >
        <Alert
          severity={
            snackbar.severity
          }
          variant="filled"
          sx={{
            borderRadius: 3,
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}