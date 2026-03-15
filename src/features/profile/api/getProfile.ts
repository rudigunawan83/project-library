import { axiosInstance } from '../../../../lib/axios';

export interface ProfileResponse {
  success: boolean;
  message: string;
  data: {
    profile: {
      id: number;
      name: string;
      email: string;
      phone: string;
      profilePhoto: string;
      role: string;
      createdAt: string;
    };
    loanStats: {
      borrowed: number;
      late: number;
      returned: number;
      total: number;
    };
    reviewsCount: number;
  };
}

export async function getProfile() {
  // Kembalikan endpoint yang di-get untuk debugging visual
  const endpoint = (axiosInstance.defaults.baseURL || '') + '/api/me';
  // @ts-ignore
  if (typeof window !== 'undefined') window.__lastProfileApiEndpoint = endpoint;
  const response = await axiosInstance.get<ProfileResponse>('/api/me');
  return response.data;
}
