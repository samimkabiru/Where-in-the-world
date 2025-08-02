import apiClient from '@/services/api-client';
import { List } from '@chakra-ui/react';
import { useQuery } from '@tanstack/react-query';

interface Country {
  name: {
    common: string;
    official: string;
  };
}

const CountriesGrid = () => {
  const { data } = useQuery({
    queryKey: ['countries'],
    queryFn: () => apiClient.get<Country[]>('/all').then((res) => res.data),
  });
  return (
    <List.Root>
      {data?.map(({ name }) => (
        <List.Item key={name.official}>{name.common}</List.Item>
      ))}
    </List.Root>
  );
};

export default CountriesGrid;
