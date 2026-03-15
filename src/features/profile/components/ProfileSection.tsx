"use client";
import React from 'react';
import { useProfile } from '../hooks/useProfile';
import { ProfileCard } from './ProfileCard';


export const ProfileSection: React.FC = () => {
  const { data, isLoading, isError } = useProfile();
  const profile = data?.data?.profile;

  // Ambil endpoint terakhir yang di-get (untuk debug visual)
  let lastEndpoint = '';
  if (typeof window !== 'undefined' && (window as any).__lastProfileApiEndpoint) {
    lastEndpoint = (window as any).__lastProfileApiEndpoint;
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-6">Profile</h2>
      {isLoading ? (
        <div className="text-center py-10 text-gray-400">Loading...</div>
      ) : isError ? (
        <div className="text-center py-10 text-red-500">Failed to load profile.</div>
      ) : profile ? (
        <ProfileCard
          name={profile.name}
          email={profile.email}
          phone={profile.phone}
          profilePhoto={profile.profilePhoto}
        />
      ) : null}
      {/* DEBUG: tampilkan endpoint API yang di-get */}
      {lastEndpoint && (
        <div className="mt-8 text-xs text-gray-500 border-t pt-4">
          <span className="font-semibold">GET </span>
          <span className="break-all">{lastEndpoint}</span>
        </div>
      )}
    </div>
  );
};
