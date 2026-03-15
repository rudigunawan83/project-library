"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { AppFooter } from "@/components/layout/Footer";

export default function CheckoutSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnDate = searchParams.get("returnDate") || "[Return Date]";

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <div className="flex flex-col items-center">
          <div className="relative mb-8">
            <span className="absolute inset-0 rounded-full border-4 border-blue-100 animate-pulse" style={{ width: 120, height: 120 }} />
            <div className="bg-blue-600 rounded-full p-6 z-10 relative" style={{ width: 120, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="48" height="48" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#2563eb"/><path d="M7 13l3 3 7-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-2 text-center">Borrowing Successful!</h2>
          <div className="mb-6 text-center text-gray-700">
            Your book has been successfully borrowed. Please return it by <span className="text-rose-600 font-semibold">{returnDate}</span>
          </div>
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full px-8 py-2 transition"
            onClick={() => router.push("/profile/borrowed-list")}
          >
            See Borrowed List
          </button>
        </div>
      </div>
      <AppFooter />
    </>
  );
}
