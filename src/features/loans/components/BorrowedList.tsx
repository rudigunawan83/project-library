"use client";
import React, { useState } from 'react';
import { useMyLoans } from '../hooks/useMyLoans';
import { LoanCard } from './LoanCard';

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Returned', value: 'returned' },
  { label: 'Overdue', value: 'overdue' },
];

export const BorrowedList: React.FC = () => {
  const [status, setStatus] = useState<'all' | 'active' | 'returned' | 'overdue'>('all');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const limit = 10;

  const { data, isLoading, isError, isFetching } = useMyLoans({ status, q, page, limit });
  const loans = (data && (data as any).data?.loans) || [];
  const pagination = (data && (data as any).data?.pagination) || undefined;

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="flex gap-2 mb-6">
        {FILTERS.map(f => (
          <button
            key={f.value}
            className={`px-4 py-1 rounded-full border text-sm font-medium ${status === f.value ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
            onClick={() => { setStatus(f.value as any); setPage(1); }}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search book"
          className="w-full border rounded-lg px-4 py-2 text-sm"
          value={q}
          onChange={e => { setQ(e.target.value); setPage(1); }}
        />
      </div>
      {isLoading || isFetching ? (
        <div className="text-center py-10 text-gray-400">Loading...</div>
      ) : isError ? (
        <div className="text-center py-10 text-red-500">Failed to load data.</div>
      ) : loans.length === 0 ? (
        <div className="text-center py-10 text-gray-400">No borrowed books found.</div>
      ) : (
        <>
          {loans.map((loan: any) => (
            <LoanCard key={loan.id} loan={loan} />
          ))}
          {pagination && pagination.page < pagination.totalPages && (
            <div className="flex justify-center mt-6">
              <button
                className="px-6 py-2 rounded-full border bg-white text-blue-600 font-semibold hover:bg-blue-50"
                onClick={() => setPage(page + 1)}
              >
                Load More
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
