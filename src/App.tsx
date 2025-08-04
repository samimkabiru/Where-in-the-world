import { Grid, GridItem } from '@chakra-ui/react';
import CountriesGrid from './components/CountriesGrid';
import NavBar from './components/NavBar';

const App = () => {
  return (
    <Grid templateAreas={`"nav" "main"`} fontWeight="initial">
      <GridItem
        area="nav"
        shadow="0 10px 20px var(--shadow-color)"
        shadowColor="gray.muted"
        transform="translateZ(1px)"
        px="5"
      >
        <NavBar />
      </GridItem>
      <GridItem area="main" p="5" bg="bg.subtle">
        <CountriesGrid />
      </GridItem>
    </Grid>
  );
};

export default App;
