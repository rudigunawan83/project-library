import { useQuery } from '@tanstack/react-query';
import { getMyLoans, GetMyLoansParams } from '../api/getMyLoans';

export function useMyLoans(params: GetMyLoansParams) {
  return useQuery({
    queryKey: ['my-loans', params.status, params.page, params.limit],
    queryFn: () => getMyLoans(params),
    keepPreviousData: true,
  });
}
