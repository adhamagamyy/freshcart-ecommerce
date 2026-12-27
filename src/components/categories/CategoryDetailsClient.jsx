'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/common/ProductCard';
import { ChevronRight, Layers, ArrowLeft, Tag } from 'lucide-react';

export default function CategoryDetailsClient({
  category,
  subcategories = [],
  products = [],
}) {
  const [activeSubId, setActiveSubId] = useState('');

  const visibleProducts = activeSubId
    ? products.filter((p) =>
        p.subcategory?.some((s) => (typeof s === 'string' ? s === activeSubId : s._id === activeSubId))
      )
    : products;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6">
        <Link href="/" className="hover:text-[#0aad0a]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/categories" className="hover:text-[#0aad0a]">
          Categories
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-gray-800 font-semibold">{category.name}</span>
      </nav>

      {/* Category Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xs mb-8 flex flex-col sm:flex-row items-center gap-6">
        <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-gray-50 border border-gray-100 overflow-hidden shrink-0">
          <Image src={category.image} alt={category.name} fill sizes="128px" className="object-cover" />
        </div>

        <div className="text-center sm:text-left flex-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0aad0a] uppercase tracking-wider mb-1">
            <Layers className="w-4 h-4" /> Department
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">{category.name}</h1>
          <p className="text-sm text-gray-500 mt-1">
            Showing {visibleProducts.length} product(s) in {category.name}.
          </p>

          {subcategories.length > 0 && (
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-4">
              <button
                onClick={() => setActiveSubId('')}
                className={`text-xs font-semibold px-3 py-1 rounded-full border transition-colors cursor-pointer ${
                  activeSubId === ''
                    ? 'bg-[#0aad0a] text-white border-[#0aad0a]'
                    : 'bg-emerald-50 text-[#0aad0a] border-emerald-100 hover:border-[#0aad0a]'
                }`}
              >
                All
              </button>
              {subcategories.map((sub) => (
                <button
                  key={sub._id}
                  onClick={() => setActiveSubId(sub._id)}
                  className={`text-xs font-semibold px-3 py-1 rounded-full border transition-colors cursor-pointer ${
                    activeSubId === sub._id
                      ? 'bg-[#0aad0a] text-white border-[#0aad0a]'
                      : 'bg-emerald-50 text-[#0aad0a] border-emerald-100 hover:border-[#0aad0a]'
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <Link
          href="/categories"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-[#0aad0a] px-4 py-2 border border-gray-200 rounded-xl"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> All Categories
        </Link>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 p-8">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#0aad0a] flex items-center justify-center mx-auto mb-4">
            <Tag className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-gray-800">No products found</h3>
          <p className="text-gray-500 mt-1 text-sm">
            No products matched this selection right now.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-block px-5 py-2.5 bg-[#0aad0a] text-white rounded-xl text-sm font-semibold hover:bg-[#088a08]"
          >
            Explore Other Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
