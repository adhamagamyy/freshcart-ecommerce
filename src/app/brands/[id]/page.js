import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getBrandByIdServer, getProductsServer } from '@/lib/serverApi';
import ProductCard from '@/components/common/ProductCard';
import { ChevronRight, Store, ArrowLeft } from 'lucide-react';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const brand = await getBrandByIdServer(id);
  if (!brand) return { title: 'Brand Not Found' };
  return {
    title: `${brand.name} Products`,
    description: `Browse verified products from ${brand.name} on FreshCart.`,
  };
}

export default async function BrandDetailsPage({ params }) {
  const { id } = await params;
  const [brand, productsRes] = await Promise.all([
    getBrandByIdServer(id),
    getProductsServer(`brand=${id}&limit=40`),
  ]);

  if (!brand) {
    notFound();
  }

  const products = productsRes?.data || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6">
        <Link href="/" className="hover:text-[#0aad0a]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/brands" className="hover:text-[#0aad0a]">
          Brands
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-gray-800 font-semibold">{brand.name}</span>
      </nav>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xs mb-8 flex flex-col sm:flex-row items-center gap-6">
        <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-gray-50 border border-gray-100 overflow-hidden shrink-0">
          <Image src={brand.image} alt={brand.name} fill sizes="128px" className="object-contain p-3" />
        </div>
        <div className="text-center sm:text-left flex-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0aad0a] uppercase tracking-wider mb-1">
            <Store className="w-4 h-4" /> Official Brand
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            {brand.name} Products
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Showing all verified items from {brand.name}. {products.length} product(s) available.
          </p>
        </div>
        <Link
          href="/brands"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-[#0aad0a] px-4 py-2 border border-gray-200 rounded-xl"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> All Brands
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 p-8">
          <p className="text-gray-500">No products currently available for {brand.name}.</p>
          <Link
            href="/products"
            className="mt-4 inline-block px-5 py-2.5 bg-[#0aad0a] text-white rounded-xl text-sm font-semibold hover:bg-[#088a08]"
          >
            Explore Other Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
