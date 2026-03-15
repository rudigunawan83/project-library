"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

interface Props {
  bookId: number;
}

export default function BookActionButtons({ bookId }: Props) {
  const [selected, setSelected] = useState<"cart" | "borrow" | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const token = useSelector((state: RootState) => state.auth.token);

  return (
    <div className="flex gap-4 mt-6">
      <button
        className={`px-8 py-2 rounded-full border-2 text-base font-bold transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-200 ${
          selected === "cart"
            ? "bg-blue-600 text-white border-blue-600"
            : "bg-white text-black border-gray-300 hover:bg-gray-100"
        }`}
        onClick={async () => {
          setSelected("cart");
          setLoading(true);
          try {
            const res = await fetch(
              process.env.NEXT_PUBLIC_API_BASE_URL + "/api/cart/items",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ bookId }),
              }
            );
            if (!res.ok) throw new Error("Failed to add to cart");
            setTimeout(() => {
              router.push("/cart");
            }, 200);
          } catch (err) {
            alert("Gagal menambah ke cart");
          } finally {
            setLoading(false);
          }
        }}
        type="button"
        style={{ minWidth: 150 }}
        disabled={loading}
      >
        {loading ? "Adding..." : "Add to Cart"}
      </button>
      <button
        className={`px-8 py-2 rounded-full border-2 text-base font-bold transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-200 ${
          selected === "borrow"
            ? "bg-blue-700 text-white border-blue-700"
            : "bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
        }`}
        onClick={() => setSelected("borrow")}
        type="button"
        style={{ minWidth: 150 }}
      >
        Borrow Book
      </button>
    </div>
  );
}
