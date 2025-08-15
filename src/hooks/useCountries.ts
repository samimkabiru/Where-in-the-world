import type { Country } from '@/entities/Country';
import apiClient from '@/services/api-client';
import useCountryQueryStore from '@/store';
import { useQuery } from '@tanstack/react-query';

const useCountries = () => {
  const searchText = useCountryQueryStore((s) => s.countryQuery.searchText);
  const endpoint = searchText ? `/name/${searchText}` : '/all';
  return useQuery({
    queryKey: searchText ? ['countries', searchText] : ['countries'],
    queryFn: () => apiClient.get<Country[]>(endpoint).then((res) => res.data),
    staleTime: 60 * 60 * 1_000_000, // 1hr
  });
};

export default useCountries;
