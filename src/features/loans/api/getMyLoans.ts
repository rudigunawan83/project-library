import { axiosInstance } from '../../../../lib/axios';

export interface GetMyLoansParams {
  status?: 'all' | 'active' | 'returned' | 'overdue';
  page?: number;
  limit?: number;
}

export async function getMyLoans(params: GetMyLoansParams) {
  const { status = 'all', page = 1, limit = 10 } = params;
  const response = await axiosInstance.get('/api/loans/my', {
    params: { status, page, limit },
  });
  return response.data;
}
