import React from 'react';
import { BorrowedList } from '@/features/loans/components/BorrowedList';
import { Navbar } from '@/components/layout/Navbar';
import { AppFooter } from '@/components/layout/Footer';

export default function BorrowedListPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFF]">
      <Navbar />
      <main className="flex-1 pt-8 pb-16">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-2xl font-bold mb-6">Borrowed List</h1>
          <BorrowedList />
        </div>
      </main>
      <AppFooter />
    </div>
  );
}
