import React from 'react';
import { notFound } from 'next/navigation';
import {
  getCategoryByIdServer,
  getSubCategoriesOfCategoryServer,
  getProductsServer,
} from '@/lib/serverApi';
import CategoryDetailsClient from '@/components/categories/CategoryDetailsClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const category = await getCategoryByIdServer(id);
  if (!category) return { title: 'Category Not Found' };
  return {
    title: category.name,
    description: `Browse ${category.name} products and subcategories on FreshCart.`,
  };
}

export default async function CategoryDetailsPage({ params }) {
  const { id } = await params;
  const [category, subcategories, productsRes] = await Promise.all([
    getCategoryByIdServer(id),
    getSubCategoriesOfCategoryServer(id),
    getProductsServer(`category=${id}&limit=40`),
  ]);

  if (!category) {
    notFound();
  }

  return (
    <CategoryDetailsClient
      category={category}
      subcategories={subcategories}
      products={productsRes?.data || []}
    />
  );
}
