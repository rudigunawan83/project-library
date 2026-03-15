"use client";
import React, { useEffect, useState } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://library-backend-production-b9cf.up.railway.app";

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  }) + ", " + date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

function ReviewStars({ star }: { star: number }) {
  return (
    <div className="flex items-center mb-2">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="20" height="20" fill={i < star ? '#FFC107' : '#E0E0E0'} viewBox="0 0 20 20" className="mr-1">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.045 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"/>
        </svg>
      ))}
    </div>
  );
}

export default function BookReviewSection({ bookId }: { bookId: number }) {
  const [reviews, setReviews] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [avg, setAvg] = useState(0);
  const [loading, setLoading] = useState(false);

  const limit = 6;

  useEffect(() => {
    setLoading(true);
    fetch(`${API_BASE_URL}/api/reviews/book/${bookId}?page=${page}&limit=${limit}`)
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          if (page === 1) {
            setReviews(json.data.reviews);
          } else {
            setReviews(prev => [...prev, ...json.data.reviews]);
          }
          setTotal(json.data.pagination.total);
          // Calculate average rating
          const all = page === 1 ? json.data.reviews : [...reviews, ...json.data.reviews];
          if (all.length > 0) {
            setAvg(
              all.reduce((sum: number, r: any) => sum + r.star, 0) / all.length
            );
          }
        }
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line
  }, [page, bookId]);

  return (
    <section
      className="mx-auto px-4 mt-0 mb-16"
      style={{ width: 1200, height: 822, opacity: 1, gap: 18, transform: 'rotate(0deg)' }}
    >
      <h2 className="text-2xl font-bold mb-2">Review</h2>
      <div className="flex items-center mb-6">
        <svg width="24" height="24" fill="#FFC107" viewBox="0 0 20 20" className="mr-2"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.045 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"/></svg>
        <span className="font-bold text-lg">{avg.toFixed(1)} <span className="font-normal text-base text-gray-700">({total} Ulasan)</span></span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 18 }}>
        {reviews.slice(0, page * limit).map((review, idx) => (
          <div key={review.id || idx} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex gap-4 items-start">
            <img src="/author.png" alt="avatar" className="w-12 h-12 rounded-full object-cover" />
            <div className="flex-1">
              <div className="font-bold text-base">{review.user?.name || "Anonymous"}</div>
              <div className="text-xs text-gray-500 mb-1">{formatDate(review.createdAt)}</div>
              <ReviewStars star={review.star} />
              <div className="text-gray-700 text-sm leading-relaxed">{review.comment}</div>
            </div>
          </div>
        ))}
      </div>
      {reviews.length < total && (
        <div className="flex justify-center mt-8">
          <button
            className="px-8 py-2 rounded-full border-2 border-gray-300 bg-white text-black font-semibold hover:bg-gray-100 transition-colors"
            onClick={() => setPage(p => p + 1)}
            disabled={loading}
          >
            {loading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </section>
  );
}
