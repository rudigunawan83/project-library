'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

type Author = { id: number; name: string };
type Book = {
  id: number;
  title: string;
  coverImage: string;
  author: Author;
  rating: number;
};

interface Props {
  categoryId: number;
  authorId: number;
}

const RelatedBooksSection: React.FC<Props> = ({ categoryId, authorId }) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || '';

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = `${apiBaseUrl}/api/books?categoryId=${categoryId}&authorId=${authorId}&minRating=4&page=1&limit=5`;
        const res = await fetch(url);
        if (!res.ok) {
          setError('Failed to fetch related books');
          setBooks([]);
          setLoading(false);
          return;
        }
        const data = await res.json();
        if (!data?.data?.books) {
          setError('No related books found');
          setBooks([]);
        } else {
          setBooks(data.data.books);
        }
      } catch (err) {
        setError('Error fetching related books');
        setBooks([]);
      }
      setLoading(false);
    };
    fetchBooks();
  }, [categoryId, authorId, apiBaseUrl]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500 py-4">{error}</div>;
  if (!books.length) return <div className="py-4">No related books found.</div>;

  return (
    <section className="w-[1200px] mx-auto mt-12">
      <h2 className="text-2xl font-semibold mb-4">Related Books</h2>
      <div className="flex gap-4">
        {books.map((book) => (
          <Link
            key={book.id}
            href={`/books/${book.id}`}
            className="bg-white rounded-xl shadow p-4 w-56 flex-shrink-0 hover:shadow-lg transition-shadow"
            prefetch={false}
          >
            <div className="h-60 w-full relative mb-3">
              <Image
                src={book.coverImage}
                alt={book.title}
                fill
                className="object-cover rounded-lg"
                sizes="224px"
                priority
              />
            </div>
            <div className="font-semibold text-base mb-1 truncate">
              {book.title}
            </div>
            <div className="text-gray-500 text-sm mb-2 truncate">
              {book.author?.name}
            </div>
            <div className="flex items-center gap-1 text-yellow-500 text-sm">
              <svg width="16" height="16" fill="currentColor" className="inline">
                <path d="M8 12.472l-4.472 2.35.854-4.98L.764 6.678l5.012-.728L8 1.25l2.224 4.7 5.012.728-3.618 3.164.854 4.98z"/>
              </svg>
              {book.rating?.toFixed(1)}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default RelatedBooksSection;
