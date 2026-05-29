import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';

import { cartService } from '../services/productService';
import { useProducts } from './ProductContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { products } = useProducts();

  const [items, setItems] = useState(() => cartService.get());

  const [isOpen, setIsOpen] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  // ─────────────────────────────────────────────
  // Persistencia localStorage
  // ─────────────────────────────────────────────

  useEffect(() => {
    cartService.save(items);
  }, [items]);

  // ─────────────────────────────────────────────
  // Sincronización automática con Firestore
  // ─────────────────────────────────────────────

  useEffect(() => {
    setItems((prev) => {
      return prev
        .map((item) => {
          const liveProduct = products.find((p) => p.id === item.id);

          // Producto eliminado
          if (!liveProduct) return null;

          // Ajustar stock
          const safeQuantity = Math.min(
            item.quantity,
            liveProduct.stock || 0
          );

          return {
            ...item,
            ...liveProduct,
            quantity: safeQuantity,
          };
        })
        .filter(Boolean)
        .filter((item) => item.quantity > 0);
    });
  }, [products]);

  // ─────────────────────────────────────────────
  // Snackbar
  // ─────────────────────────────────────────────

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

  const closeSnack = () => {
    setSnackbar((s) => ({
      ...s,
      open: false,
    }));
  };

  // ─────────────────────────────────────────────
  // Agregar al carrito
  // ─────────────────────────────────────────────

  const addToCart = useCallback((product) => {
    if (!product.stock || product.stock <= 0) {
      showSnack(
        'Producto sin stock',
        'error'
      );
      return;
    }

    setItems((prev) => {
      const existing = prev.find(
        (i) => i.id === product.id
      );

      // Ya existe
      if (existing) {
        // Validar límite
        if (existing.quantity >= product.stock) {
          showSnack(
            'No hay más stock disponible',
            'warning'
          );

          return prev;
        }

        showSnack(
          `+1 "${product.name}" agregado`
        );

        return prev.map((i) =>
          i.id === product.id
            ? {
                ...i,
                quantity: i.quantity + 1,
              }
            : i
        );
      }

      // Nuevo producto
      showSnack(
        `"${product.name}" agregado`
      );

      return [
        ...prev,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  }, []);

  // ─────────────────────────────────────────────
  // Remover
  // ─────────────────────────────────────────────

  const removeFromCart = (id) => {
    setItems((prev) =>
      prev.filter((i) => i.id !== id)
    );
  };

  // ─────────────────────────────────────────────
  // Actualizar cantidad
  // ─────────────────────────────────────────────

  const updateQuantity = (id, quantity) => {
    const product = products.find(
      (p) => p.id === id
    );

    if (!product) return;

    // Eliminar
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }

    // Limitar stock
    if (quantity > product.stock) {
      showSnack(
        'Stock máximo alcanzado',
        'warning'
      );

      quantity = product.stock;
    }

    setItems((prev) =>
      prev.map((i) =>
        i.id === id
          ? {
              ...i,
              quantity,
            }
          : i
      )
    );
  };

  // ─────────────────────────────────────────────
  // Vaciar
  // ─────────────────────────────────────────────

  const clearCart = () => {
    setItems([]);

    cartService.clear();

    showSnack(
      'Carrito vaciado',
      'info'
    );
  };

  // ─────────────────────────────────────────────
  // Totales
  // ─────────────────────────────────────────────

  const totalItems = items.reduce(
    (s, i) => s + i.quantity,
    0
  );

  const totalPrice = items.reduce(
    (s, i) => s + i.price * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        setIsOpen,

        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,

        totalItems,
        totalPrice,

        snackbar,
        closeSnack,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);

  if (!ctx) {
    throw new Error(
      'useCart debe usarse dentro de CartProvider'
    );
  }

  return ctx;
}