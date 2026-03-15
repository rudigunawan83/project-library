import React from 'react';
import Image from 'next/image';

interface ProfileCardProps {
  name: string;
  email: string;
  phone: string;
  profilePhoto: string;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ name, email, phone, profilePhoto }) => {
  return (
    <div className="bg-white rounded-xl shadow p-8 flex flex-col items-center max-w-md mx-auto">
      <div className="w-24 h-24 mb-4 relative">
        <Image
          src={profilePhoto}
          alt={name}
          fill
          className="object-cover rounded-full border"
        />
      </div>
      <div className="w-full flex flex-col gap-2 text-base mb-2">
        <div className="flex justify-between">
          <span className="text-gray-500">Name</span>
          <span className="font-semibold">{name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Email</span>
          <span className="font-semibold">{email}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Nomor Handphone</span>
          <span className="font-semibold">{phone}</span>
        </div>
      </div>
      <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full py-2 transition">Update Profile</button>
    </div>
  );
};
