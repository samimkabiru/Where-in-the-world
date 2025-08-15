import {
  Flex,
  Grid,
  GridItem,
  HStack,
  SimpleGrid,
  Stack,
} from '@chakra-ui/react';
import CountriesGrid from './components/CountriesGrid';
import NavBar from './components/NavBar';
import RegionSelector from './components/RegionSelector';
import SearchInput from './components/SearchInput';

const App = () => {
  return (
    <>
      <Grid
        templateAreas={`"nav" "main"`}
        templateRows="75px 1fr"
        fontWeight="initial"
        minH="100dvh"
      >
        <GridItem
          area="nav"
          shadow="0 10px 20px var(--shadow-color)"
          shadowColor="gray.muted"
          transform="translateZ(1px)"
          px="5"
          gridRow="auto"
        >
          <NavBar />
        </GridItem>
        <GridItem area="main" p="5" pt="0" bg="bg.subtle">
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
    </>
  );
};

export default App;
