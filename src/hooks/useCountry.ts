import type { CountryDetails } from '@/entities/CountryDetails';
import apiClient from '@/services/api-client';
import deslugify from '@/services/deslugify';
import { useQuery } from '@tanstack/react-query';

const useCountry = (slug: string) =>
  useQuery({
    queryKey: ['countries', slug],
    queryFn: () =>
      apiClient
        .get<CountryDetails[]>(`/name/${deslugify(slug)}`)
        .then((res) => res.data),
  });

export default useCountry;
