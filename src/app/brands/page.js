import React from 'react';
import { getBrandsServer } from '@/lib/serverApi';
import BrandsClient from '@/components/brands/BrandsClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Brands',
  description: 'Explore all official brands on FreshCart.',
};

export default async function BrandsPage() {
  const brands = await getBrandsServer();
  return <BrandsClient initialBrands={brands} />;
}
