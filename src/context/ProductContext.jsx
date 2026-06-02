import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { productService } from '../services/productService';

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    // Se suscribe a Firestore — actualiza en tiempo real
    const unsubscribe = productService.subscribe((data) => {
      setProducts(data);
      setLoading(false);
    });
    return unsubscribe; // limpia el listener al desmontar
  }, []);

  const addProduct = (data) => productService.add(data);

  const updateProduct = (id, oldProduct, data) => productService.update(id, oldProduct, data);

  const deleteProduct = (id, product) => productService.delete(id, product);

  const getCategories = () => {
    const cats = products.map((p) => p.category).filter(Boolean);
    return ['Todos', ...new Set(cats)];
  };

  return (
    <ProductContext.Provider
      value={useMemo(() => ({ products, loading, addProduct, updateProduct, deleteProduct, getCategories }), [
        products,
        loading,
        addProduct,
        updateProduct,
        deleteProduct,
        getCategories,
      ])}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProducts debe usarse dentro de ProductProvider');
  return ctx;
}