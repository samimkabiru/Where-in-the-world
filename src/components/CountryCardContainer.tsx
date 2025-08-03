import { Box } from '@chakra-ui/react';
import { type ReactNode } from 'react';

const CountryCardContainer = ({ children }: { children: ReactNode }) => {
  return (
    <Box borderRadius="15px" overflow="hidden">
      {children}
    </Box>
  );
};

export default CountryCardContainer;
