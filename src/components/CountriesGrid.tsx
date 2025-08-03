import type { Country } from '@/entities/Country';
import apiClient from '@/services/api-client';
import { Alert, Button, HStack, SimpleGrid } from '@chakra-ui/react';
import { useQuery } from '@tanstack/react-query';
import CountryCard from './CountryCard';
import CountryCardContainer from './CountryCardContainer';
import CountryCardSkeleton from './CountryCardSkeleton';
import { useState } from 'react';

const CountriesGrid = () => {
  const { data, error, isLoading } = useQuery({
    queryKey: ['countries'],
    queryFn: () => apiClient.get<Country[]>('/all').then((res) => res.data),
    staleTime: 60 * 60 * 1_000_000, // 1hr
  });
  const [pageNumber, setPageNumber] = useState(1);
  const pageSize = 8;
  const [dataLength, setDataLength] = useState(pageSize);
  const skeletons = [1, 2, 3, 4, 5, 6, 7, 8];
  const start = (pageNumber - 1) * pageSize;
  const limit = pageSize * pageNumber;

  if (error)
    return (
      <Alert.Root status="error">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Oops</Alert.Title>
          <Alert.Description>{error?.message}</Alert.Description>
        </Alert.Content>
      </Alert.Root>
    );

  const page = data?.slice(start, limit);
  if (data)
    return (
      <>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3, xl: 4 }} gap={10}>
          {isLoading &&
            skeletons.map((skeleton) => (
              <CountryCardContainer key={skeleton}>
                <CountryCardSkeleton />
              </CountryCardContainer>
            ))}
          {!isLoading &&
            page?.map((country) => (
              <CountryCardContainer key={country.name.official}>
                <CountryCard country={country} />
              </CountryCardContainer>
            ))}
        </SimpleGrid>
        <HStack p="5" justify="center">
          <Button
            disabled={dataLength === pageSize || isLoading}
            onClick={() => {
              setPageNumber(pageNumber - 1);
              setDataLength(dataLength - pageSize);
            }}
          >
            Previous
          </Button>
          <Button
            disabled={dataLength >= data.length || isLoading}
            onClick={() => {
              setPageNumber(pageNumber + 1);
              setDataLength(dataLength + pageSize);
            }}
          >
            Next
          </Button>
        </HStack>
      </>
    );
};

export default CountriesGrid;
