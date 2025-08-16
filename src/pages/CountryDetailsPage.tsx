import useBorders from '@/hooks/useBorders';
import useCountry from '@/hooks/useCountry';
import {
  Badge,
  Box,
  Grid,
  GridItem,
  Heading,
  HStack,
  Image,
  List,
  SimpleGrid,
  Text,
} from '@chakra-ui/react';
import { useParams } from 'react-router';

const CountryDetailsPage = () => {
  const { slug } = useParams();
  const { data } = useCountry(slug!);

  const country = data?.[0];
  const nativeName = country?.name?.nativeName;
  const currencies = country?.currencies;
  const languages = country?.languages;
  const { data: borderCountries } = useBorders(country?.borders!);

  if (nativeName && currencies && languages) {
    const countryMainData = [
      {
        name: 'Native Name',
        value: Object.values(nativeName)[0].common,
      },
      { name: 'Population', value: country.population.toLocaleString() },
      { name: 'Region', value: country.region },
      { name: 'Capital', value: country.capital[0] },
    ];

    const countryExtraData = [
      { name: 'Top Level Domain', value: country.tld[0] },
      { name: 'Currencies', value: Object.values(currencies)[0].name },
      { name: 'Languages', value: Object.values(languages).join(', ') },
    ];

    return (
      <SimpleGrid columns={{ base: 1, md: 2 }} h="full" alignItems="center">
        <Image
          src={data?.[0].flags.svg}
          alt={country?.name.official}
          h={{ xl: '50%' }}
          w={{ xl: '75%' }}
          justifySelf="center"
        />
        <Box p={5}>
          <Heading as="h2" mb={3} fontSize="2xl">
            {country?.name.official}
          </Heading>
          <Grid
            templateAreas={{
              base: `"first" "second" "third"`,
              md: `"first second" "third third"`,
            }}
            gap={5}
          >
            <GridItem area="first">
              <List.Root variant="plain">
                {countryMainData.map((country, index) => (
                  <List.Item key={index}>
                    <HStack>
                      <Heading as="h3" fontSize="sm" fontWeight="500">
                        {country.name}:
                      </Heading>
                      <Text fontSize="sm" fontWeight="300">
                        {country.value}
                      </Text>
                    </HStack>
                  </List.Item>
                ))}
              </List.Root>
            </GridItem>
            <GridItem area="second">
              <List.Root variant="plain">
                {countryExtraData.map((country, index) => (
                  <List.Item key={index}>
                    <HStack>
                      <Heading as="h3" fontSize="sm" fontWeight="500">
                        {country.name}:
                      </Heading>
                      <Text fontSize="sm" fontWeight="300">
                        {country.value}
                      </Text>
                    </HStack>
                  </List.Item>
                ))}
              </List.Root>
            </GridItem>
            <GridItem area="third">
              <Heading as="h3" fontSize="sm" fontWeight="500">
                Border Countries:{' '}
                {borderCountries?.map((country) => (
                  <Badge mx={3} variant="surface">
                    {country.name.common}
                  </Badge>
                ))}
              </Heading>
            </GridItem>
          </Grid>
        </Box>
      </SimpleGrid>
    );
  }
};

export default CountryDetailsPage;
