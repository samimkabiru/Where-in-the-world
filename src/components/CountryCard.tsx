import type { Country } from '@/entities/Country';
import { Box, Card, Heading, HStack, Image, Text } from '@chakra-ui/react';

const CountryCard = ({ country }: { country: Country }) => {
  const countryData = [
    { name: 'Population', value: country.population.toLocaleString() },
    { name: 'Region', value: country.region },
    { name: 'Capital', value: country.capital[0] },
  ];

  return (
    <Card.Root height="full">
      <Box height="200px" overflow="hidden">
        <Image src={country.flags.svg} h="full" w="full" loading="lazy" />
      </Box>
      <Card.Body>
        <Card.Title fontSize="xl" marginBottom="4">
          {country.name.official}
        </Card.Title>
        {countryData.map((data) => (
          <HStack key={data.name}>
            <Heading as="h3" size="sm">
              {data.name}:
            </Heading>
            <Text fontSize="md">{data.value}</Text>
          </HStack>
        ))}
      </Card.Body>
    </Card.Root>
  );
};

export default CountryCard;
