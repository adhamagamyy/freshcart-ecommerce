'use client';

import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function Error({ error, reset }) {
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-20 h-20 rounded-3xl bg-red-50 text-red-500 flex items-center justify-center mb-6">
        <AlertTriangle className="w-10 h-10" />
      </div>
      <h2 className="text-2xl font-extrabold text-gray-900">Something went wrong</h2>
      <p className="text-sm text-gray-500 mt-2 max-w-md">
        {error?.message || 'An unexpected error occurred while loading this page.'}
      </p>
      <div className="flex items-center gap-3 mt-6">
        <button
          onClick={() => reset()}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0aad0a] hover:bg-[#088a08] text-white rounded-xl text-sm font-semibold cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Try Again
        </button>
        <Link
          href="/"
          className="px-5 py-2.5 border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl text-sm font-semibold"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
