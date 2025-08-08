import { Box, Flex, Grid, GridItem } from '@chakra-ui/react';
import CountriesGrid from './components/CountriesGrid';
import NavBar from './components/NavBar';
import RegionSelector from './components/RegionSelector';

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
        <GridItem area="main" p="5" bg="bg.subtle">
          <Flex justify="space-between" align="center" pb="5">
            <Box></Box>
            <RegionSelector />
          </Flex>
          <CountriesGrid />
        </GridItem>
      </Grid>
    </>
  );
};

export default App;
