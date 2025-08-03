import { Grid, GridItem } from '@chakra-ui/react';
import CountriesGrid from './components/CountriesGrid';

const App = () => {
  return (
    <Grid templateAreas={`"nav" "main"`}>
      <GridItem area="nav"></GridItem>
      <GridItem area="main" p="5">
        <CountriesGrid />
      </GridItem>
    </Grid>
  );
};

export default App;
