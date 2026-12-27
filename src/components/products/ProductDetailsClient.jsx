'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import ProductCard from '@/components/common/ProductCard';
import ProductReviews from './ProductReviews';
import {
  Star,
  Heart,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RefreshCw,
  Check,
  ChevronRight,
  Share2,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductDetailsClient({
  product,
  relatedProducts = [],
  initialReviews = [],
}) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const router = useRouter();

  const allImages = [product.imageCover, ...(product.images || [])].filter(
    (v, i, a) => v && a.indexOf(v) === i
  );
  const [selectedImage, setSelectedImage] = useState(allImages[0] || product.imageCover);
  const [addingToCart, setAddingToCart] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);

  const isFavorited = isInWishlist(product._id);

  const handleAddToCart = async () => {
    setAddingToCart(true);
    const res = await addToCart(product._id);
    setAddingToCart(false);
    if (res?.requireAuth) {
      router.push('/login');
      return;
    }
    if (res?.success) {
      setAddedSuccess(true);
      setTimeout(() => setAddedSuccess(false), 2000);
    }
  };

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator.share({ title: product.title, url: window.location.href }).catch(() => {});
    } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Product link copied to clipboard!');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6 flex-wrap">
        <Link href="/" className="hover:text-[#0aad0a]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/products" className="hover:text-[#0aad0a]">
          Products
        </Link>
        {product.category && (
          <>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href={`/categories/${product.category._id}`} className="hover:text-[#0aad0a]">
              {product.category.name}
            </Link>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-gray-800 font-medium truncate max-w-xs">{product.title}</span>
      </nav>

      {/* Main Details Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xs">
        {/* Image Gallery */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square rounded-2xl bg-gray-50 overflow-hidden border border-gray-100">
            <Image
              src={selectedImage}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-6"
            />
            {product.priceAfterDiscount > 0 && product.priceAfterDiscount < product.price && (
              <span className="absolute top-4 left-4 z-10 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-xs">
                SALE
              </span>
            )}
          </div>

          {allImages.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`relative w-20 h-20 rounded-xl border-2 overflow-hidden shrink-0 bg-gray-50 transition-all cursor-pointer ${
                    selectedImage === img
                      ? 'border-[#0aad0a] shadow-xs scale-95'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Image src={img} alt="" fill sizes="80px" className="object-contain p-1" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              {product.category && (
                <Link
                  href={`/categories/${product.category._id}`}
                  className="text-xs font-bold text-[#0aad0a] bg-emerald-50 px-2.5 py-1 rounded-md uppercase tracking-wider"
                >
                  {product.category.name}
                </Link>
              )}
              {product.brand && (
                <Link
                  href={`/brands/${product.brand._id}`}
                  className="text-xs font-medium text-gray-500 hover:text-gray-800"
                >
                  Brand: <span className="font-semibold text-gray-700">{product.brand.name}</span>
                </Link>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-snug mb-3">
              {product.title}
            </h1>

            <div className="flex items-center gap-4 text-sm mb-5 pb-5 border-b border-gray-100 flex-wrap">
              <div className="flex items-center gap-1.5 bg-amber-50 px-2.5 py-1 rounded-lg text-amber-700 font-bold">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{product.ratingsAverage || 4.5}</span>
                <span className="text-xs font-normal text-gray-500">
                  ({product.ratingsQuantity || 0} ratings)
                </span>
              </div>
              <span className="text-gray-300">|</span>
              <span className="text-xs text-gray-500 font-medium">
                {product.sold ? `${product.sold} sold` : 'Popular item'}
              </span>
              <span className="text-gray-300">|</span>
              <span className="inline-flex items-center gap-1 text-xs text-emerald-600 font-semibold">
                <Check className="w-3.5 h-3.5" /> In Stock ({product.quantity || 'Available'})
              </span>
            </div>

            <div className="mb-6">
              {product.priceAfterDiscount > 0 && product.priceAfterDiscount < product.price ? (
                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                    {product.priceAfterDiscount} <span className="text-sm font-semibold">EGP</span>
                  </span>
                  <span className="text-lg text-gray-400 line-through">{product.price} EGP</span>
                  <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded">
                    Save{' '}
                    {Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)}
                    %
                  </span>
                </div>
              ) : (
                <div className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                  {product.price} <span className="text-sm font-semibold">EGP</span>
                </div>
              )}
            </div>

            <div className="mb-6">
              <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Overview
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <button
                onClick={handleAddToCart}
                disabled={addingToCart}
                className={`flex-1 py-4 px-6 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-3 transition-all duration-200 cursor-pointer shadow-md ${
                  addedSuccess
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[#0aad0a] hover:bg-[#088a08] text-white active:scale-[0.98]'
                }`}
              >
                {addedSuccess ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Added to Cart!</span>
                  </>
                ) : addingToCart ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Adding to Cart...</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>

              <button
                onClick={() => toggleWishlist(product._id)}
                aria-label="Wishlist"
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  isFavorited
                    ? 'border-red-200 bg-red-50 text-red-500 shadow-xs'
                    : 'border-gray-200 hover:border-red-300 text-gray-500 hover:text-red-500'
                }`}
              >
                <Heart className={`w-6 h-6 ${isFavorited ? 'fill-red-500' : ''}`} />
              </button>

              <button
                onClick={handleShare}
                aria-label="Share"
                className="p-4 rounded-2xl border border-gray-200 hover:border-gray-300 text-gray-500 hover:text-gray-800 transition-all cursor-pointer"
              >
                <Share2 className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 text-center">
              <div className="p-3 bg-gray-50 rounded-xl">
                <Truck className="w-5 h-5 text-[#0aad0a] mx-auto mb-1" />
                <p className="text-[11px] font-semibold text-gray-700">Fast Delivery</p>
                <p className="text-[10px] text-gray-400">Within 24-48 hrs</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl">
                <ShieldCheck className="w-5 h-5 text-[#0aad0a] mx-auto mb-1" />
                <p className="text-[11px] font-semibold text-gray-700">100% Genuine</p>
                <p className="text-[10px] text-gray-400">Certified seller</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl">
                <RefreshCw className="w-5 h-5 text-[#0aad0a] mx-auto mb-1" />
                <p className="text-[11px] font-semibold text-gray-700">14-Day Return</p>
                <p className="text-[10px] text-gray-400">Free return policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Reviews Section (Full CRUD) */}
      <ProductReviews productId={product._id} initialReviews={initialReviews} />

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                Related Products
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                More top items in {product.category?.name || 'this category'}
              </p>
            </div>
            {product.category && (
              <Link
                href={`/categories/${product.category._id}`}
                className="text-xs sm:text-sm font-semibold text-[#0aad0a] hover:text-[#088a08]"
              >
                See all in category →
              </Link>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel._id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
