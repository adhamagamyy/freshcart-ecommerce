import React from 'react';
import Link from 'next/link';
import {
  getProductsServer,
  getCategoriesServer,
  getRecentReviewsServer,
} from '@/lib/serverApi';
import HomeClient from '@/components/home/HomeClient';
import {
  ShieldCheck,
  Truck,
  Headphones,
  BadgePercent,
  Star,
  MessageSquareQuote,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [productsRes, categories, recentReviews] = await Promise.all([
    getProductsServer('limit=24&sort=-ratingsAverage'),
    getCategoriesServer(),
    getRecentReviewsServer(6),
  ]);

  const products = productsRes?.data || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <HomeClient initialProducts={products} categories={categories} />

      {/* Recent Customer Reviews (from GET /api/v1/reviews) */}
      {recentReviews.length > 0 && (
        <section className="my-12">
          <div className="mb-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0aad0a] uppercase tracking-wider mb-1">
              <MessageSquareQuote className="w-4 h-4" />
              Verified Feedback
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
              Latest Customer Reviews
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentReviews.slice(0, 6).map((rev) => (
              <Link
                key={rev._id}
                href={rev.product ? `/products/${typeof rev.product === 'string' ? rev.product : rev.product._id}` : '/products'}
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs hover:shadow-md hover:border-emerald-200 transition-all flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-0.5 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < (rev.rating || 5)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-700 line-clamp-2">&ldquo;{rev.review}&rdquo;</p>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-50">
                  <span className="font-semibold text-gray-800">
                    {rev.user?.name || 'Customer'}
                  </span>
                  <span>
                    {rev.createdAt
                      ? new Date(rev.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })
                      : ''}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Value Proposition Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-12 pt-6 border-t border-gray-200">
        <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-gray-100">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0aad0a] flex items-center justify-center shrink-0">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-sm">Super Fast Delivery</h4>
            <p className="text-xs text-gray-500 mt-0.5">Direct to your doorstep in hours</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-gray-100">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <BadgePercent className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-sm">Best Prices & Offers</h4>
            <p className="text-xs text-gray-500 mt-0.5">Cheaper prices than local markets</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-gray-100">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-sm">100% Genuine Products</h4>
            <p className="text-xs text-gray-500 mt-0.5">Quality checked and guaranteed</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-gray-100">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <Headphones className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-sm">Dedicated Support</h4>
            <p className="text-xs text-gray-500 mt-0.5">24/7 dedicated customer care</p>
          </div>
        </div>
      </section>
    </div>
  );
}
