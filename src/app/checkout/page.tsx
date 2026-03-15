"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { AppFooter } from "@/components/layout/Footer";

const DURATION_OPTIONS = [
  { label: "3 Days", value: 3 },
  { label: "5 Days", value: 5 },
  { label: "10 Days", value: 10 },
];

export default function CheckoutPage() {
  const token = useSelector((state: RootState) => state.auth.token);
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [borrowDate, setBorrowDate] = useState<string>("");
  const [duration, setDuration] = useState<number>(3);
  const [agreeReturn, setAgreeReturn] = useState(false);
  const [agreePolicy, setAgreePolicy] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCheckout = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          process.env.NEXT_PUBLIC_API_BASE_URL + "/api/cart/checkout",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
          }
        );
        if (!res.ok) throw new Error("Failed to fetch checkout data");
        const json = await res.json();
        setData(json.data);
        setBorrowDate(new Date().toISOString().slice(0, 10));
      } catch (err: any) {
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchCheckout();
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!agreeReturn || !agreePolicy) {
      setFormError("You must check both agreement checkboxes.");
      return;
    }
    setSubmitting(true);
    try {
      // Ambil semua item id
      const itemIds = data.items.map((item: any) => item.id);
      const res = await fetch(
        process.env.NEXT_PUBLIC_API_BASE_URL + "/api/loans/from-cart",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            itemIds,
            days: duration,
            borrowDate,
          }),
        }
      );
      if (!res.ok) throw new Error("Failed to borrow books");
      // Simpan return date ke query string untuk halaman success
      router.push(`/checkout/success?returnDate=${encodeURIComponent(returnDateStr)}`);
    } catch (err: any) {
      setFormError(err.message || "Failed to borrow books");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
  if (!data) return null;

  // Hitung tanggal kembali
  const borrowDateObj = borrowDate ? new Date(borrowDate) : new Date();
  const returnDateObj = new Date(borrowDateObj);
  returnDateObj.setDate(borrowDateObj.getDate() + duration);
  const returnDateStr = returnDateObj.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex flex-col bg-white">
        <div className="flex-1 flex flex-col items-center">
          <div className="w-full max-w-6xl mt-10 flex gap-8">
            {/* Left: User Info & Book List */}
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-8">Checkout</h1>
              <div className="mb-8">
                <div className="font-semibold text-lg mb-2">User Information</div>
                <div className="mb-1">Name <span className="float-right font-medium">{data.user.name}</span></div>
                <div className="mb-1">Email <span className="float-right font-medium">{data.user.email}</span></div>
                <div className="mb-1">Nomor Handphone <span className="float-right font-medium">{data.user.nomorHandphone}</span></div>
              </div>
              <hr className="mb-4" />
              <div className="font-semibold text-lg mb-2">Book List</div>
              {data.items.map((item: any) => (
                <div key={item.id} className="flex items-center gap-4 mb-4">
                  <Image src={item.book.coverImage} alt={item.book.title} width={60} height={80} className="rounded border" />
                  <div>
                    <span className="inline-block bg-gray-100 text-xs px-3 py-1 rounded mb-2 font-medium text-gray-700">{item.book.category?.name}</span>
                    <div className="font-semibold text-base">{item.book.title}</div>
                    <div className="text-gray-500 text-sm">{item.book.author?.name}</div>
                  </div>
                </div>
              ))}
            </div>
            {/* Right: Borrow Form */}
            <form className="w-full max-w-md bg-white rounded-2xl shadow p-8" onSubmit={handleSubmit}>
              <div className="font-bold text-xl mb-6">Complete Your Borrow Request</div>
              {formError && (
                <div className="mb-4 text-red-600 text-sm font-medium">{formError}</div>
              )}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Borrow Date</label>
                <input
                  type="date"
                  className="w-full border rounded px-3 py-2"
                  value={borrowDate}
                  onChange={e => setBorrowDate(e.target.value)}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Borrow Duration</label>
                {DURATION_OPTIONS.map(opt => (
                  <div key={opt.value} className="flex items-center mb-1">
                    <input
                      type="radio"
                      name="duration"
                      value={opt.value}
                      checked={duration === opt.value}
                      onChange={() => setDuration(opt.value)}
                      className="mr-2"
                    />
                    <span>{opt.label}</span>
                  </div>
                ))}
              </div>
              <div className="mb-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={agreeReturn} onChange={e => setAgreeReturn(e.target.checked)} />
                  I agree to return the book(s) before the due date.
                </label>
              </div>
              <div className="mb-6">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={agreePolicy} onChange={e => setAgreePolicy(e.target.checked)} />
                  I accept the library borrowing policy.
                </label>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full py-2 mt-2 transition"
                disabled={submitting}
              >
                {submitting ? "Processing..." : success ? "Success!" : "Confirm & Borrow"}
              </button>
            </form>
          </div>
        </div>
      </div>
      <AppFooter />
    </>
  );
}
