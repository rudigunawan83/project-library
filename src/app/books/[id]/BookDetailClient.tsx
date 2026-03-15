"use client";
import React from "react";
import BookActionButtons from "./BookActionButtons";
import BookReviewSection from "./BookReviewSection";
import RelatedBooksSection from "./RelatedBooksSection";
import { AppFooter } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function BookDetailClient({ book }: { book: any }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <div
          className="mx-auto px-4 py-10"
          style={{ width: 1200, height: 550, opacity: 1, gap: 24, transform: 'rotate(0deg)' }}
        >
          <div className="flex flex-col md:flex-row" style={{ gap: 24, height: '100%' }}>
            <div
              className="flex items-center justify-center rounded shadow"
              style={{
                width: 337,
                height: 498,
                background: '#E9EAEB',
                opacity: 1,
                gap: 8,
                padding: 8
              }}
            >
              <img
                src={book.coverImage}
                alt={book.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  borderRadius: 'inherit',
                  background: 'transparent',
                  display: 'block'
                }}
              />
            </div>
            <div className="flex-1 flex flex-col justify-start">
              {/* Category badge */}
              <span className="inline-block bg-gray-100 text-xs px-3 py-1 rounded mb-2 w-fit font-medium text-gray-700">
                {book.category?.name}
              </span>
              {/* Book title */}
              <h1 className="text-3xl font-bold text-gray-900 mb-1 leading-snug">
                {book.title}
              </h1>
              {/* Author */}
              <div className="text-base text-gray-500 mb-4 font-medium">{book.author?.name}</div>
              {/* Rating, Page, Review Section */}
              <div className="flex items-center gap-6 mb-2">
                <span className="flex items-center text-base font-medium text-gray-900">
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" className="text-yellow-400 mr-1"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.045 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"/></svg>
                  {book.rating}
                </span>
              </div>
              <div className="flex divide-x divide-gray-200 mb-4 justify-start" style={{ gap: 0 }}>
                <div
                  className="flex flex-col items-center justify-center text-center"
                  style={{ width: 102, height: 66, opacity: 1 }}
                >
                  <div className="text-xl font-bold">{book.totalCopies}</div>
                  <div className="text-xs text-gray-500 mt-1">Page</div>
                </div>
                <div
                  className="flex flex-col items-center justify-center text-center"
                  style={{ width: 102, height: 66, opacity: 1 }}
                >
                  <div className="text-xl font-bold">{book.reviewCount}</div>
                  <div className="text-xs text-gray-500 mt-1">Rating</div>
                </div>
                <div
                  className="flex flex-col items-center justify-center text-center"
                  style={{ width: 102, height: 66, opacity: 1 }}
                >
                  <div className="text-xl font-bold">{book.borrowCount}</div>
                  <div className="text-xs text-gray-500 mt-1">Reviews</div>
                </div>
              </div>
              <hr className="mb-4" />
              <div className="mb-2">
                <span className="block text-lg font-semibold mb-1">Description</span>
                <p className="text-gray-700 mb-6 leading-relaxed">{book.description}</p>
              </div>
              {/* Action buttons with highlight state */}
              <BookActionButtons bookId={book.id} />
            </div>
          </div>
          {/* TODO: Review Section, Related Books, Breadcrumb, dsb */}
        </div>
      </main>
      <hr className="border-t border-gray-200 mt-4 mb-6" />
      {/* Review Section */}
      <BookReviewSection bookId={book.id} />
      {/* Related Books Section */}
      <RelatedBooksSection categoryId={book.category?.id} authorId={book.authorId} />
      <AppFooter />
    </>
  );
}
