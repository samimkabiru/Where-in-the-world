import type { Country } from '@/entities/Country';
import apiClient from '@/services/api-client';
import { useQuery } from '@tanstack/react-query';

const useCountries = () =>
  useQuery({
    queryKey: ['countries'],
    queryFn: () => apiClient.get<Country[]>('/all').then((res) => res.data),
    staleTime: 60 * 60 * 1_000_000, // 1hr
  });

export default useCountries;
