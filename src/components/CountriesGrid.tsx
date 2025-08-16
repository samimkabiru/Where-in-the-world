import useCountries from '@/hooks/useCountries';
import { Alert, Button, HStack, SimpleGrid } from '@chakra-ui/react';
import { useState } from 'react';
import CountryCard from './CountryCard';
import CountryCardContainer from './CountryCardContainer';
import CountryCardSkeleton from './CountryCardSkeleton';
import useCountryQueryStore from '@/store';
import { Link } from 'react-router';
import slugify from '@/services/slugify';

const CountriesGrid = () => {
  const selectedRegion = useCountryQueryStore(
    (s) => s.countryQuery.selectedRegion
  );
  const { data, error, isLoading } = useCountries();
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

  const countries = selectedRegion
    ? data?.filter((country) => country.region === selectedRegion)
    : data;

  const page = countries?.slice(start, limit);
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
                <Link to={`/countries/${slugify(country.name.official)}`}>
                  <CountryCard country={country} />
                </Link>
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
