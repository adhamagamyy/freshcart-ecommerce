'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import axiosInstance from '@/lib/axiosInstance';
import { ENDPOINTS } from '@/lib/endpoints';
import { useAuth } from '@/context/AuthContext';
import { Star, MessageSquare, Pencil, Trash2, Check, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductReviews({ productId, initialReviews = [] }) {
  const { isAuthenticated, userId } = useAuth();
  const [reviews, setReviews] = useState(initialReviews);
  const [newReview, setNewReview] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editRating, setEditRating] = useState(5);

  const fetchReviews = useCallback(async () => {
    try {
      const res = await axiosInstance.get(ENDPOINTS.PRODUCT_REVIEWS(productId));
      setReviews(res.data?.data || []);
    } catch {
      // keep existing
    }
  }, [productId]);

  useEffect(() => {
    setReviews(initialReviews);
  }, [initialReviews]);

  const handleCreateReview = async (e) => {
    e.preventDefault();
    if (!newReview.trim()) {
      toast.error('Please write your review comment.');
      return;
    }
    setSubmitting(true);
    try {
      await axiosInstance.post(ENDPOINTS.PRODUCT_REVIEWS(productId), {
        review: newReview.trim(),
        rating: Number(newRating),
      });
      toast.success('Review submitted!');
      setNewReview('');
      setNewRating(5);
      await fetchReviews();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit review.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartEdit = (rev) => {
    setEditingId(rev._id);
    setEditText(rev.review);
    setEditRating(rev.rating);
  };

  const handleUpdateReview = async (reviewId) => {
    if (!editText.trim()) return;
    try {
      await axiosInstance.put(ENDPOINTS.REVIEW_BY_ID(reviewId), {
        review: editText.trim(),
        rating: Number(editRating),
      });
      toast.success('Review updated!');
      setEditingId(null);
      await fetchReviews();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update review.');
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await axiosInstance.delete(ENDPOINTS.REVIEW_BY_ID(reviewId));
      toast.success('Review deleted.');
      setReviews((prev) => prev.filter((r) => r._id !== reviewId));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete review.');
    }
  };

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xs mt-10">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#0aad0a]" />
            Customer Reviews ({reviews.length})
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Honest feedback from FreshCart shoppers
          </p>
        </div>
      </div>

      {/* Add Review Form */}
      {isAuthenticated ? (
        <form
          onSubmit={handleCreateReview}
          className="mb-8 p-5 rounded-2xl bg-gray-50 border border-gray-100 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-bold text-sm text-gray-900">Write a Review</h3>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setNewRating(star)}
                  className="p-0.5 cursor-pointer"
                  aria-label={`Rate ${star} stars`}
                >
                  <Star
                    className={`w-5 h-5 transition-colors ${
                      star <= newRating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-gray-300 hover:text-amber-300'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-xs font-semibold text-gray-600">{newRating}/5</span>
            </div>
          </div>

          <textarea
            rows={3}
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
            placeholder="Share your thoughts about this product..."
            className="w-full p-3 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:border-[#0aad0a] focus:ring-2 focus:ring-emerald-100"
          />

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 bg-[#0aad0a] hover:bg-[#088a08] text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </form>
      ) : (
        <div className="mb-8 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-gray-700">Sign in to share your review for this product.</p>
          <Link
            href="/login"
            className="px-4 py-2 bg-[#0aad0a] hover:bg-[#088a08] text-white text-xs font-semibold rounded-xl w-fit"
          >
            Sign In
          </Link>
        </div>
      )}

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <div className="text-center py-8 text-sm text-gray-500">
          No reviews yet. Be the first to review this product!
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((rev) => {
            const ownerId = typeof rev.user === 'string' ? rev.user : rev.user?._id;
            const isOwner = userId && ownerId && userId === ownerId;
            const isEditing = editingId === rev._id;

            return (
              <div
                key={rev._id}
                className="p-4 rounded-2xl border border-gray-100 bg-gray-50/40"
              >
                {isEditing ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setEditRating(star)}
                          className="cursor-pointer"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              star <= editRating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <textarea
                      rows={2}
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:border-[#0aad0a]"
                    />
                    <div className="flex items-center gap-2 justify-end">
                      <button
                        onClick={() => setEditingId(null)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-gray-600 border border-gray-200 rounded-lg cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" /> Cancel
                      </button>
                      <button
                        onClick={() => handleUpdateReview(rev._id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-[#0aad0a] rounded-lg cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" /> Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-sm text-gray-900">
                            {rev.user?.name || 'Customer'}
                          </span>
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3.5 h-3.5 ${
                                  i < (rev.rating || 5)
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-gray-200'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-[11px] text-gray-400 mt-0.5">
                          {rev.createdAt
                            ? new Date(rev.createdAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })
                            : ''}
                        </p>
                      </div>

                      {isOwner && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleStartEdit(rev)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-[#0aad0a] hover:bg-emerald-50 cursor-pointer"
                            title="Edit review"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteReview(rev._id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 cursor-pointer"
                            title="Delete review"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-700 mt-2 leading-relaxed">{rev.review}</p>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
