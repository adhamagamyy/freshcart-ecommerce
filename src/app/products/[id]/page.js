import React from 'react';
import { notFound } from 'next/navigation';
import {
  getProductByIdServer,
  getProductsServer,
  getProductReviewsServer,
} from '@/lib/serverApi';
import ProductDetailsClient from '@/components/products/ProductDetailsClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProductByIdServer(id);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: product.title,
    description: product.description?.slice(0, 160),
  };
}

export default async function ProductDetailsPage({ params }) {
  const { id } = await params;
  const product = await getProductByIdServer(id);

  if (!product) {
    notFound();
  }

  const [relatedRes, reviews] = await Promise.all([
    product.category?._id
      ? getProductsServer(`category=${product.category._id}&limit=7`)
      : Promise.resolve({ data: [] }),
    getProductReviewsServer(id),
  ]);

  const relatedProducts = (relatedRes?.data || [])
    .filter((item) => item._id !== product._id)
    .slice(0, 6);

  return (
    <ProductDetailsClient
      product={product}
      relatedProducts={relatedProducts}
      initialReviews={reviews}
    />
  );
}
