import React from "react";
import { notFound } from "next/navigation";
import BookDetailClient from "./BookDetailClient";

// TODO: Ganti baseURL sesuai env
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://library-backend-production-b9cf.up.railway.app";

async function getBookDetail(id: string) {
  const res = await fetch(`${API_BASE_URL}/api/books/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  const json = await res.json();
  return json.data;
}

// Use the recommended async params signature for Next.js 14+
export default async function BookDetailPage({ params }: { params: { id: string } }) {
  const id = params?.id;
  if (!id) return notFound();
  const book = await getBookDetail(id);
  if (!book) return notFound();

  // Layout & komponen detail sesuai desain
  return <BookDetailClient book={book} />;
}
