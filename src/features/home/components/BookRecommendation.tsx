"use client"


import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { Button } from "@/components/ui/button"
import type { RootState } from "@/store/store"
import { BookCard } from "./BookCard"

const ROW_SIZE = 5;
const ROW_COUNT = 2;
const PAGE_SIZE = ROW_SIZE * ROW_COUNT;
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

export function BookRecommendation() {
  const [books, setBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [visibleRows, setVisibleRows] = useState(2); // 2 rows (10 books) initially

  // Fetch books with filter (by is always 'popular')
  const fetchBooks = async (pageNum = 1, append = false) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.append("by", "popular");
      params.append("page", String(pageNum));
      params.append("limit", String(PAGE_SIZE));
      const res = await fetch(`${API_BASE_URL}/api/books/recommend?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch recommendations");
      const data = await res.json();
      const newBooks = data?.data?.books || [];
      setBooks((prev) => (append ? [...prev, ...newBooks] : newBooks));
      setHasMore((pageNum * PAGE_SIZE) < (data?.data?.pagination?.total || 0));
    } catch (err: any) {
      setError(err.message || "Failed to fetch recommendations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
    setVisibleRows(2);
    fetchBooks(1, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLoadMore = () => {
    // If all loaded books are already visible, fetch next page
    const totalVisibleBooks = (visibleRows + 2) * ROW_SIZE;
    if (books.length < totalVisibleBooks && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchBooks(nextPage, true).then(() => {
        setVisibleRows((r) => r + 2);
      });
    } else {
      setVisibleRows((r) => r + 2);
    }
  };

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Recommendation</h2>



      {loading && (
        <div className="grid grid-cols-5 gap-4">
          {Array.from({ length: PAGE_SIZE }).map((_, index) => (
            <div key={index} className="h-72 animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
      )}

      {error && (
        <div className="rounded-xl border bg-white p-4">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {!loading && !error && books.length === 0 && (
        <div className="rounded-xl border bg-white p-4 text-center">
          <p className="text-sm text-muted-foreground">No recommendations found.</p>
        </div>
      )}

      {!loading && !error && books.length > 0 && (
        <div className="space-y-4">
          {Array.from({ length: visibleRows }).map((_, rowIdx) => (
            <div key={rowIdx} className="grid grid-cols-5 gap-4">
              {books.slice(rowIdx * ROW_SIZE, (rowIdx + 1) * ROW_SIZE).map((book: any) => {
                // Map authorName for backward compatibility, prefer book.author.name if available
                const bookWithAuthorName = {
                  ...book,
                  authorName: book.author?.name || book.authorName || "",
                };
                return <BookCard key={book.id} book={bookWithAuthorName} />;
              })}
            </div>
          ))}
        </div>
      )}

      {(hasMore || visibleRows * ROW_SIZE < books.length) && !loading && !error && (
        <div className="flex justify-center mt-2">
          <Button variant="outline" onClick={handleLoadMore}>
            Load More
          </Button>
        </div>
      )}
    </section>
  );
}
