import { Box } from '@chakra-ui/react';
import { type ReactNode } from 'react';

const CountryCardContainer = ({ children }: { children: ReactNode }) => {
  return (
    <Box
      borderRadius="15px"
      overflow="hidden"
      shadow="0 10px 20px var(--shadow-color)"
      shadowColor="gray.muted"
    >
      {children}
    </Box>
  );
};

export default CountryCardContainer;
