"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { Navbar } from "@/components/layout/Navbar";
import { AppFooter } from "@/components/layout/Footer";

export default function CartPage() {
  const router = useRouter();
  const token = useSelector((state: RootState) => state.auth.token);
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<number[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  useEffect(() => {
    const fetchCart = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          process.env.NEXT_PUBLIC_API_BASE_URL + "/api/cart",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
          }
        );
        if (!res.ok) throw new Error("Failed to fetch cart");
        const json = await res.json();
        setCart(json.data);
        setSelected(json.data.items.map((item: any) => item.id));
      } catch (err: any) {
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchCart();
  }, [token]);

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    if (checked && cart?.items) {
      setSelected(cart.items.map((item: any) => item.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectedCount = selected.length;

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex flex-col bg-white">
        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-lg font-semibold">Loading cart...</div>
          </div>
        ) : error ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-lg font-semibold text-red-500">{error}</div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center">
            <div className="w-full max-w-4xl mt-10">
              <h1 className="text-3xl font-bold mb-6">My Cart</h1>
              <div className="flex gap-8">
                <div className="flex-1">
                  <div className="mb-4 flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectAll}
                      onChange={handleSelectAll}
                      className="size-5 accent-blue-600"
                    />
                    <span className="text-base font-medium">Select All</span>
                  </div>
                  <div className="flex flex-col gap-6">
                    {cart?.items?.length === 0 && (
                      <div className="text-gray-500">Cart is empty.</div>
                    )}
                    {cart?.items?.map((item: any) => (
                      <div key={item.id} className="flex items-center gap-4 border-b pb-6">
                        <input
                          type="checkbox"
                          checked={selected.includes(item.id)}
                          onChange={() => handleSelect(item.id)}
                          className="size-5 accent-blue-600"
                        />
                        <Image
                          src={item.book.coverImage}
                          alt={item.book.title}
                          width={80}
                          height={110}
                          className="rounded-lg border"
                        />
                        <div>
                          <span className="inline-block bg-gray-100 text-xs px-3 py-1 rounded mb-2 font-medium text-gray-700">
                            {item.book.category?.name}
                          </span>
                          <div className="font-semibold text-lg">{item.book.title}</div>
                          <div className="text-gray-500 text-sm">{item.book.author?.name}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="w-80">
                  <div className="bg-white rounded-xl shadow p-6">
                    <div className="font-semibold text-lg mb-2">Loan Summary</div>
                    <div className="flex justify-between text-sm mb-4">
                      <span>Total Book</span>
                      <span className="font-bold">{selectedCount} items</span>
                    </div>
                    <button
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full py-2 mt-2 transition"
                      onClick={() => router.push("/checkout")}
                    >
                      Borrow Book
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <AppFooter />
    </>
  );
}
