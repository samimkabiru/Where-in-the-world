import { Grid, GridItem } from '@chakra-ui/react';
import CountriesGrid from './components/CountriesGrid';

const App = () => {
  return (
    <Grid templateAreas={`"nav" "main"`} height="100vh">
      <GridItem area="nav"></GridItem>
      <GridItem area="main">
        <CountriesGrid />
      </GridItem>
    </Grid>
  );
};

export default App;
