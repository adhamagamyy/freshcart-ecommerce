'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { ChevronRight } from 'lucide-react';

import 'swiper/css';

export default function CategorySlider({ categories = [] }) {
  if (!categories.length) return null;

  return (
    <div className="my-10">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            Shop Popular Categories
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Browse through our top grocery & essentials departments
          </p>
        </div>
        <Link
          href="/categories"
          className="text-xs sm:text-sm font-semibold text-[#0aad0a] hover:text-[#088a08] flex items-center gap-1 group"
        >
          View All <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        spaceBetween={16}
        slidesPerView={2}
        breakpoints={{
          480: { slidesPerView: 3 },
          640: { slidesPerView: 4 },
          768: { slidesPerView: 5 },
          1024: { slidesPerView: 6 },
          1280: { slidesPerView: 7 },
        }}
        className="py-2"
      >
        {categories.map((cat) => (
          <SwiperSlide key={cat._id}>
            <Link
              href={`/categories/${cat._id}`}
              className="flex flex-col items-center p-3 rounded-2xl bg-white border border-gray-100 hover:border-emerald-300 hover:shadow-md transition-all group text-center"
            >
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden mb-3 bg-gray-50 group-hover:scale-105 transition-transform">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <h3 className="text-xs sm:text-sm font-semibold text-gray-800 group-hover:text-[#0aad0a] transition-colors line-clamp-1">
                {cat.name}
              </h3>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
