import React from 'react';
import { getCategoriesServer } from '@/lib/serverApi';
import CategoriesClient from '@/components/categories/CategoriesClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Categories',
  description: 'Explore all shopping categories and subcategories on FreshCart.',
};

export default async function CategoriesPage() {
  const categories = await getCategoriesServer();
  return <CategoriesClient initialCategories={categories} />;
}
