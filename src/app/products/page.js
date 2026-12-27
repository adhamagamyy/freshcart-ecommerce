import React, { Suspense } from 'react';
import {
  getProductsServer,
  getCategoriesServer,
  getBrandsServer,
  getSubCategoriesServer,
} from '@/lib/serverApi';
import ProductsClient from '@/components/products/ProductsClient';
import LoadingSpinner from '@/components/common/LoadingSpinner';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Products',
  description: 'Browse all products on FreshCart with filtering, sorting, and search.',
};

export default async function ProductsPage() {
  const [productsRes, categories, brands, subcategories] = await Promise.all([
    getProductsServer('page=1&limit=18&sort=-ratingsAverage'),
    getCategoriesServer(),
    getBrandsServer(),
    getSubCategoriesServer(),
  ]);

  return (
    <Suspense fallback={<LoadingSpinner fullPage message="Loading products..." />}>
      <ProductsClient
        initialProducts={productsRes?.data || []}
        initialTotalPages={productsRes?.metadata?.numberOfPages || 1}
        categories={categories}
        brands={brands}
        subcategories={subcategories}
      />
    </Suspense>
  );
}
