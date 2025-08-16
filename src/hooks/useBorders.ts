import type { Country } from '@/entities/Country';
import apiClient from '@/services/api-client';
import { useQuery } from '@tanstack/react-query';

const useBorders = (borders: string[]) =>
  useQuery({
    queryKey: ['borders'],
    queryFn: () =>
      apiClient
        .get<Country[]>(`/alpha`, { params: { codes: borders.join(',') } })
        .then((res) => res.data),
  });

export default useBorders;
