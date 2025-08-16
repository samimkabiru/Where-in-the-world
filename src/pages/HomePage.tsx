import CountriesGrid from '@/components/CountriesGrid';
import RegionSelector from '@/components/RegionSelector';
import SearchInput from '@/components/SearchInput';
import { Grid, GridItem, Stack } from '@chakra-ui/react';

const HomePage = () => {
  return (
    <Grid
      templateAreas={`"main"`}
      templateRows="1fr"
      fontWeight="initial"
      minH="100dvh"
    >
      <GridItem area="main">
        <Stack
          flexDirection={{ base: 'column', lg: 'row' }}
          py="10"
          columns={2}
          alignItems={{ base: 'start', lg: 'center' }}
          justifyContent="space-between"
        >
          <SearchInput />
          <RegionSelector />
        </Stack>
        <CountriesGrid />
      </GridItem>
    </Grid>
  );
};

export default HomePage;
