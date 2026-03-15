"use client";
"use client";
import React from 'react';
import { ProfileSection } from '@/features/profile/components/ProfileSection';
import { Navbar } from '@/components/layout/Navbar';
import { AppFooter } from '@/components/layout/Footer';
import { useRouter, usePathname } from 'next/navigation';

export default function ProfilePage() {
  const router = useRouter();
  const pathname = usePathname();
  const tabs = [
    { label: 'Profile', path: '/profile' },
    { label: 'Borrowed List', path: '/profile/borrowed-list' },
    { label: 'Reviews', path: '/profile/reviews' },
  ];
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFF]">
      <Navbar />
      <main className="flex-1 pt-8 pb-24">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-col items-center">
            <div className="flex gap-2 mb-10 bg-gray-100 rounded-full p-1 mt-6">
              {tabs.map(tab => (
                <button
                  key={tab.path}
                  className={`px-6 py-2 rounded-full font-semibold transition-all ${pathname === tab.path ? 'bg-white text-blue-600 shadow' : 'text-gray-500'}`}
                  onClick={() => router.push(tab.path)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <ProfileSection />
          </div>
        </div>
      </main>
      <AppFooter />
    </div>
  );
}
