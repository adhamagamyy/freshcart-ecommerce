'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Sparkles, ArrowRight } from 'lucide-react';
import ProductCard from '@/components/common/ProductCard';
import MainSlider from './MainSlider';
import CategorySlider from './CategorySlider';
import FeaturesBanner from './FeaturesBanner';

export default function HomeClient({ initialProducts = [], categories = [] }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = initialProducts.filter(
    (p) =>
      p.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {/* Welcome & Quick Search Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-100 shadow-xs mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
            Welcome to <span className="text-[#0aad0a]">FreshCart</span> Store
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Powered by Next.js App Router — fast, SEO-friendly & delivered with care.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Quick search products..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#0aad0a] focus:ring-2 focus:ring-emerald-100 transition-all bg-gray-50/50"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
        </div>
      </div>

      {/* Hero Sliders */}
      <MainSlider />

      {/* Category Slider */}
      <CategorySlider categories={categories} />

      {/* Featured Promo Strip */}
      <FeaturesBanner />

      {/* Popular Products Section */}
      <section className="my-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0aad0a] uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              Customer Favorites
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
              Popular Products
            </h2>
          </div>

          <Link
            href="/products"
            className="text-xs sm:text-sm font-semibold text-[#0aad0a] hover:text-[#088a08] flex items-center gap-1 group self-start sm:self-auto"
          >
            Explore All Products <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
            <p className="text-gray-500">
              {searchTerm
                ? `No products matched "${searchTerm}".`
                : 'No products available right now.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filteredProducts.slice(0, 18).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
