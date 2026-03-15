import React from 'react';
import Image from 'next/image';
import dayjs from 'dayjs';

interface LoanCardProps {
  loan: any;
  onGiveReview?: () => void;
}

const statusColor: Record<string, string> = {
  Active: 'bg-green-100 text-green-700',
  Returned: 'bg-gray-100 text-gray-700',
  Overdue: 'bg-red-100 text-red-700',
};

export const LoanCard: React.FC<LoanCardProps> = ({ loan, onGiveReview }) => {
  const { book, displayStatus, dueAt, durationDays, status } = loan;
  return (
    <div className="rounded-xl border bg-white p-4 flex flex-col md:flex-row gap-4 shadow-sm mb-4">
      <div className="w-24 h-32 relative flex-shrink-0">
        <Image
          src={book.coverImage}
          alt={book.title}
          fill
          className="object-cover rounded-lg"
        />
      </div>
      <div className="flex-1 flex flex-col justify-between">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 rounded text-xs font-semibold ${statusColor[displayStatus] || 'bg-gray-100 text-gray-700'}`}>{displayStatus}</span>
            <span className="text-xs text-gray-400">Status</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">Due Date</span>
            <span className="text-pink-500 font-semibold text-sm">{dayjs(dueAt).format('D MMMM YYYY')}</span>
          </div>
        </div>
        <div className="mt-2">
          <div className="text-xs mb-1 text-gray-500">Category</div>
          <div className="font-semibold text-base">{book.title}</div>
          <div className="text-xs text-gray-500">{book.author?.name}</div>
          <div className="text-xs text-gray-400 mt-1">{dayjs(loan.borrowedAt).format('D MMM YYYY')} • Duration {loan.durationDays} Days</div>
        </div>
      </div>
      <div className="flex flex-col justify-between items-end min-w-[120px]">
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold"
          onClick={onGiveReview}
        >
          Give Review
        </button>
      </div>
    </div>
  );
};
