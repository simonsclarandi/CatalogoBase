import { useMemo, useRef, useState } from 'react';

import { Box, Fade, Grid } from '@mui/material';

import HeroSection from './HeroSection';
import CatalogSection from './CatalogSection';

import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';

import CategoryFilter from '../components/CategoryFilter';

import { useProducts } from '../context/ProductContext';

import { STORE_CONFIG } from '../config/store';

export default function DynamicSections() {
  const { products, getCategories, loading } =
    useProducts();

  const [search, setSearch] = useState('');

  const [category, setCategory] =
    useState('Todos');

  const catalogRef = useRef(null);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  const categories = getCategories();

  const filtered = useMemo(() => {
    const searchLower = search.toLowerCase();

    return products.filter((p) => {
      const matchCategory =
        category === 'Todos' ||
        p.category === category;

      const matchSearch =
        !search ||
        p.name
          ?.toLowerCase()
          .includes(searchLower) ||
        p.description
          ?.toLowerCase()
          .includes(searchLower) ||
        p.category
          ?.toLowerCase()
          .includes(searchLower);

      return matchCategory && matchSearch;
    });
  }, [products, category, search]);

  const sectionsMap = {
    hero: (
      <HeroSection
        productsCount={products.length}
        search={search}
        setSearch={setSearch}
        scrollToCatalog={scrollToCatalog}
      />
    ),

    catalog: (
      <CatalogSection
        catalogRef={catalogRef}
        categories={categories}
        category={category}
        setCategory={setCategory}
        filtered={filtered}
        loading={loading}
      />
    ),
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
      }}
    >
      {STORE_CONFIG.sections.map((section) => (
        <Box key={section}>
          {sectionsMap[section]}
        </Box>
      ))}
    </Box>
  );
}